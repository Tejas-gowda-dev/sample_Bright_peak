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
  INSIGHTS,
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

  // Technical SEO: XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const routes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/about', priority: '0.8', changefreq: 'monthly' },
      { path: '/services', priority: '0.9', changefreq: 'monthly' },
      { path: '/insights', priority: '0.85', changefreq: 'weekly' },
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
            'List BrightPeak web design, SEO, and Google Ads services',
            'Does BrightPeak build bilingual English and Kannada websites?',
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
      `> ${BRAND.tagline} Problem-first web development, connected digital systems, branding, RevOps, and practical AI automation built to move startups and established businesses forward.`,
      '',
      '## Primary Pages',
      `- [Home](${baseUrl}/): Overview of BrightPeak positioning, 3D web engineering showcase, services, process, and industries.`,
      `- [Services](${baseUrl}/services): Detailed scope across 6 core capabilities—custom tailored, never cookie-cutter packages.`,
      `- [About](${baseUrl}/about): Problem-first philosophy, operating principles, and open technology stack.`,
      `- [Resources & Insights](${baseUrl}/insights): Practical playbooks on websites as sales assets, SEO/AEO/GEO, and RevOps automation.`,
      `- [Capability Previews](${baseUrl}/work): Transparent architectural blueprints across web, 3D, commerce, and systems.`,
      `- [Quick WhatsApp Inquiry](${baseUrl}/#quick-inquiry): Fast 3-step inquiry flow available on every page, sending answers straight to WhatsApp.`,
      `- [Privacy & Cookie Policy](${baseUrl}/privacy): Consent preferences and data practices.`,
      '',
      '## Core Services',
      ...SERVICES.map((s) => `- **${s.title}**: ${s.summary}`),
      '',
      '## 4-Step Methodology',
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
      'Businesses rarely stall from a lack of services; they stall because disconnected websites, unclear positioning, and broken operational systems hold them back. BrightPeak works problem-first rather than selling rigid cookie-cutter packages, uniting web engineering, branding, search visibility (SEO, AEO, GEO), RevOps, and workflow automation into one accountable system.',
      '',
      '## Detailed Services & Deliverables',
      ...SERVICES.flatMap((s) => [
        `### ${s.index} ${s.title} (${s.engagementFormat})`,
        s.description,
        'Deliverables:',
        ...s.deliverables.map((d) => `- ${d}`),
        '',
      ]),
      '## Process: Understand -> Identify -> Build -> Improve',
      ...PROCESS_PHASES.flatMap((p) => [
        `### Step ${p.step}: ${p.title}`,
        p.summary,
        `Key Outputs: ${p.outputs.join(', ')}`,
        '',
      ]),
      '## Frequently Asked Questions (AEO Direct Answers)',
      ...FAQS.flatMap((f) => [`**Q: ${f.question}**`, `A: ${f.answer}`, '']),
      '## Insights & Playbooks',
      ...INSIGHTS.flatMap((a) => [
        `### ${a.title} (${a.category} · ${a.readTime})`,
        a.excerpt,
        ...a.keyTakeaways.map((k) => `- ${k}`),
        '',
      ]),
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
          service: service || 'Web Design & Web Development',
          timeline: timeline || 'Start Immediately',
          whatsappNumber,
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
        service: service || 'Web Design & Web Development',
        timeline: timeline || 'Flexible',
      },
    });
  });

  const httpServer = http.createServer(app);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: hmrDisabled ? false : { server: httpServer },
        watch: hmrDisabled ? null : {},
      },
      appType: 'spa',
    });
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
