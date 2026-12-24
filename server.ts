import express from 'express';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import {
  BRAND,
  FAQS,
  INDUSTRIES,
  PROCESS_PHASES,
  SERVICES,
} from './src/data/siteData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
function resolvePort(): number {
  const portFlagIdx = process.argv.indexOf('--port');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  const envPort = Number(process.env.PORT);
  if (Number.isFinite(envPort) && envPort > 0) return envPort;
  return 3000;
}

const PORT = resolvePort();
const isProduction = process.env.NODE_ENV === 'production';

// Simple in-memory per-IP sliding window rate limiter for contact submissions
const submissionLog = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (submissionLog.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    submissionLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  submissionLog.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Versioned media & video streaming with strict MIME types and HTTP 206 byte-range support
  const MEDIA_MIME_TYPES: Record<string, string> = {
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
  };

  app.use('/assets/aistudio/:filename', (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    const safeName = path.basename(req.params.filename || '');
    const ext = path.extname(safeName).toLowerCase();
    const mimeType = MEDIA_MIME_TYPES[ext];
    if (!safeName || !mimeType) {
      next();
      return;
    }

    const mediaRoots = isProduction
      ? [
          path.resolve(__dirname, 'dist', 'assets', 'aistudio'),
          path.resolve(__dirname, 'public', 'assets', 'aistudio'),
        ]
      : [path.resolve(__dirname, 'public', 'assets', 'aistudio')];

    let resolvedFile: string | null = null;
    for (const root of mediaRoots) {
      const candidate = path.resolve(root, safeName);
      if (candidate.startsWith(`${root}${path.sep}`) && fs.existsSync(candidate)) {
        resolvedFile = candidate;
        break;
      }
    }

    if (!resolvedFile) {
      next();
      return;
    }

    const stat = fs.statSync(resolvedFile);
    const totalSize = stat.size;
    const isVersioned = /-v\d+\./i.test(safeName) || /_\d{6,}\./.test(safeName);
    const cacheControl = isVersioned
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=86400';

    res.setHeader('Content-Type', mimeType);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', cacheControl);
    res.setHeader('Last-Modified', stat.mtime.toUTCString());

    const rangeHeader = req.headers.range;
    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
      if (!match || (!match[1] && !match[2])) {
        res.status(416).setHeader('Content-Range', `bytes */${totalSize}`).end();
        return;
      }

      let start: number;
      let end: number;
      if (!match[1] && match[2]) {
        // Suffix byte range: last N bytes
        const suffixLength = Number.parseInt(match[2], 10);
        start = Math.max(0, totalSize - suffixLength);
        end = totalSize - 1;
      } else {
        start = Number.parseInt(match[1], 10);
        end = match[2] ? Number.parseInt(match[2], 10) : totalSize - 1;
      }

      if (
        !Number.isFinite(start) ||
        !Number.isFinite(end) ||
        start < 0 ||
        end < start ||
        start >= totalSize
      ) {
        res.status(416).setHeader('Content-Range', `bytes */${totalSize}`).end();
        return;
      }

      const clampedEnd = Math.min(end, totalSize - 1);
      const chunkSize = clampedEnd - start + 1;

      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${clampedEnd}/${totalSize}`);
      res.setHeader('Content-Length', String(chunkSize));

      if (req.method === 'HEAD') {
        res.end();
        return;
      }

      const stream = fs.createReadStream(resolvedFile, { start, end: clampedEnd });
      stream.on('error', () => {
        if (!res.headersSent) res.status(500).end();
      });
      stream.pipe(res);
      return;
    }

    res.status(200);
    res.setHeader('Content-Length', String(totalSize));

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(resolvedFile);
    stream.on('error', () => {
      if (!res.headersSent) res.status(500).end();
    });
    stream.pipe(res);
  });

  // Technical SEO: XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const routes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/about', priority: '0.8', changefreq: 'monthly' },
      { path: '/services', priority: '0.9', changefreq: 'monthly' },
      { path: '/industries', priority: '0.85', changefreq: 'monthly' },
      { path: '/work', priority: '0.85', changefreq: 'monthly' },
      { path: '/book-a-call', priority: '0.9', changefreq: 'monthly' },
      { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes.map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
      ),
      '</urlset>',
    ].join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // Agentic Resource Discovery (ARD v0.91) Manifest
  app.get('/.well-known/ard.json', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const manifest = {
      specVersion: '0.91',
      host: {
        displayName: BRAND.fullTitle,
        identifier: 'brightpeak.co.in',
      },
      entries: [
        {
          identifier: 'urn:air:brightpeak.co.in:docs:llms-index',
          displayName: 'BrightPeak AI Knowledge Index',
          type: 'text/markdown',
          url: `${baseUrl}/llms.txt`,
          representativeQueries: [
            'What web development and SEO services does BrightPeak offer?',
            'How does BrightPeak build websites and growth systems for businesses?',
            'How can I contact BrightPeak or book a strategy call?',
          ],
        },
        {
          identifier: 'urn:air:brightpeak.co.in:docs:services-catalog',
          displayName: 'BrightPeak Services & Deliverables Reference',
          type: 'text/html',
          url: `${baseUrl}/services`,
          representativeQueries: [
            'List BrightPeak website design, SEO, Google & Meta ads, and hosting services',
            'Does BrightPeak provide 100% client ownership of domains, code, and ad accounts?',
            'What industries does BrightPeak serve?',
          ],
        },
      ],
    };
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.send(JSON.stringify(manifest, null, 2));
  });

  // Technical SEO & GEO: Robots.txt welcoming Search & Generative AI Crawlers
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      '',
      '# Generative Engine & Answer Engine Crawlers (GEO / AEO)',
      'User-agent: GPTBot',
      'Allow: /',
      '',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      '',
      'User-agent: ChatGPT-User',
      'Allow: /',
      '',
      'User-agent: ClaudeBot',
      'Allow: /',
      '',
      'User-agent: PerplexityBot',
      'Allow: /',
      '',
      'User-agent: Google-Extended',
      'Allow: /',
      '',
      'User-agent: Applebot-Extended',
      'Allow: /',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
      `Agentmap: ${baseUrl}/.well-known/ard.json`,
      `# LLMs.txt AI Index: ${baseUrl}/llms.txt`,
      `# Full AI Reference: ${baseUrl}/llms-full.txt`,
    ].join('\n');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(body);
  });

  // GEO (Generative Engine Optimization): Concise llms.txt index
  app.get('/llms.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const lines = [
      `# ${BRAND.fullTitle}`,
      '',
      `> ${BRAND.tagline} Fast conversion-focused websites, technical and local SEO, Google and Meta Ads, and complete domain, hosting, and ongoing digital support with 100% client ownership.`,
      '',
      '## Primary Pages',
      `- [Home](${baseUrl}/): Overview of BrightPeak services, delivery workflow, and industries served.`,
      `- [Services](${baseUrl}/services): Detailed scope across 8 core services—Website Design & Development, Website Redesign, E-Commerce Solutions, Website Maintenance, SEO, Google Ads & Meta Ads, Domain, Hosting & Ongoing Digital Support, and WhatsApp Business & Lead Routing Setup.`,
      `- [Industries](${baseUrl}/industries): Tailored websites, local SEO, and ad strategies across 14 core industries.`,
      `- [About](${baseUrl}/about): Our 5-step workflow, operating principles, and full client ownership approach.`,
      `- [Capability Previews](${baseUrl}/work): Transparent architectural blueprints across websites, SEO, paid ads, and hosting.`,
      `- [Book a Strategy Call](${baseUrl}/book-a-call): Direct strategy call booking and 20-second WhatsApp conversation.`,
      `- [Privacy & Cookie Policy](${baseUrl}/privacy): Consent preferences and data practices.`,
      '',
      '## Core Services',
      ...SERVICES.map((s) => `- **${s.title}**: ${s.summary}`),
      '',
      '## 5-Step Web Development Process',
      ...PROCESS_PHASES.map((p) => `- **${p.step}. ${p.title}**: ${p.summary}`),
      '',
      '## Industries Served',
      ...INDUSTRIES.map((i) => `- **${i.name}**: ${i.headline}`),
      '',
      '## Extended Machine-Readable Reference',
      `- [Full Knowledge Base (llms-full.txt)](${baseUrl}/llms-full.txt)`,
      `- [XML Sitemap](${baseUrl}/sitemap.xml)`,
      `- Contact Email: ${BRAND.email}`,
    ];
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(lines.join('\n'));
  });

  // GEO (Generative Engine Optimization): Full structured knowledge base
  app.get('/llms-full.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const lines = [
      `# ${BRAND.fullTitle} — Full Reference`,
      `Canonical URL: ${baseUrl}/`,
      `Tagline: ${BRAND.tagline}`,
      `Direct Email: ${BRAND.email}`,
      '',
      '## Positioning & Philosophy',
      'Businesses need websites that load fast on mobile, show up on Google, and make it easy for customers to enquire. BrightPeak unites Website Design & Development, Search Engine Optimization (SEO), Google Ads & Meta Ads, and Domain, Hosting & Digital Support with 100% client ownership.',
      '',
      '## Detailed Services & Deliverables',
      ...SERVICES.flatMap((s) => [
        `### ${s.index} ${s.title} (${s.engagementFormat})`,
        s.description,
        'Deliverables:',
        ...s.deliverables.map((d) => `- ${d}`),
        '',
      ]),
      '## 5-Step Web Development Process',
      ...PROCESS_PHASES.flatMap((p) => [
        `### Step ${p.step}: ${p.title}`,
        p.summary,
        `Key Outputs: ${p.outputs.join(', ')}`,
        '',
      ]),
      '## Frequently Asked Questions (AEO Direct Answers)',
      ...FAQS.flatMap((f) => [`**Q: ${f.question}**`, `A: ${f.answer}`, '']),
    ];
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(lines.join('\n'));
  });

  // Validated Contact Form Submission API
  app.post('/api/contact', (req, res) => {
    const clientIp =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries sent recently. Please try again in a few minutes or reach us via WhatsApp.',
      });
      return;
    }

    const mode = sanitizeText(req.body?.mode, 40);

    // Quick 3-step WhatsApp quiz submission
    if (mode === 'quick-whatsapp') {
      const service = sanitizeText(req.body?.service, 100);
      const timeline = sanitizeText(req.body?.timeline, 80);
      const whatsappNumber = sanitizeText(req.body?.whatsappNumber, 40);
      const pagePath = sanitizeText(req.body?.pagePath, 100);
      const digits = whatsappNumber.replace(/[^\d]/g, '');

      if (digits.length < 7 || digits.length > 15) {
        res.status(400).json({
          ok: false,
          error: 'Please enter a valid WhatsApp number (7 to 15 digits).',
        });
        return;
      }

      const referenceId = `BP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      res.status(200).json({
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          mode: 'quick-whatsapp',
          service: service || 'Website Design & Development',
          timeline: timeline || 'Start Immediately',
          whatsappNumber,
          pagePath: pagePath || '/',
        },
      });
      return;
    }

    // Compact footer email / free website audit signup
    if (mode === 'audit-signup') {
      const email = sanitizeText(req.body?.email, 160);
      const pagePath = sanitizeText(req.body?.pagePath, 100);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        res.status(400).json({
          ok: false,
          error: 'Please enter a valid email address.',
        });
        return;
      }

      const referenceId = `BP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      res.status(200).json({
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          mode: 'audit-signup',
          email,
          pagePath: pagePath || '/',
        },
      });
      return;
    }

    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160);
    const company = sanitizeText(req.body?.company, 120);
    const service = sanitizeText(req.body?.service, 100);
    const timeline = sanitizeText(req.body?.timeline, 80);
    const message = sanitizeText(req.body?.message, 2500);

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) {
      fieldErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      fieldErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (message.length < 12) {
      fieldErrors.message = 'Please share a brief overview of your project (at least 12 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `BP-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    res.status(200).json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        name,
        email,
        company: company || null,
        service: service || 'Website Design & Development',
        timeline: timeline || 'Flexible',
      },
    });
  });

  const httpServer = http.createServer(app);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR !== 'false' && process.env.ENABLE_HMR !== 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: hmrDisabled ? false : { server: httpServer },
        hmr: hmrDisabled ? false : true,
        watch: hmrDisabled ? null : {},
      },
      appType: 'spa',
    });
    if (hmrDisabled) {
      app.get('/@vite/client', (_req, res) => {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.send(`
const sheetsMap = new Map();

export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
  } else {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}

export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}

export function injectQuery(url) {
  return url;
}

export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}

export class ErrorOverlay extends HTMLElement {
  close() {}
}
`);
      });
    }
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      const indexPath = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build artifacts not found.');
      }
    });
  }

  httpServer.on('error', (err) => {
    console.error('BrightPeak HTTP server error:', err);
    process.exit(1);
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`BrightPeak server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start BrightPeak server:', err);
  process.exit(1);
});
