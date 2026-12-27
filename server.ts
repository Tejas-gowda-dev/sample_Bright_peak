import express from 'express';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import {
  BRAND,
  FAQS,
  INDUSTRIES,
  PROCESS_PHASES,
  SERVICES,
  SERVICE_ROUTES,
  SITE_ORIGIN,
  getServiceRoute,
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

const DATA_DIR = path.resolve(__dirname, 'data');
const LEADS_FILE = path.resolve(DATA_DIR, 'leads.jsonl');

const CANONICAL_ROUTES = new Set<string>([
  '/',
  '/about',
  '/services',
  ...SERVICE_ROUTES,
  '/industries',
  '/work',
  '/book-a-call',
  '/privacy',
  '/terms',
]);

function normalizeRoutePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '') || '/';
}

// Simple in-memory per-IP sliding window rate limiter for contact submissions
const submissionLog = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  // Prune stale keys periodically so memory stays bounded
  if (submissionLog.size > 500) {
    for (const [key, list] of submissionLog.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        submissionLog.delete(key);
      } else {
        submissionLog.set(key, fresh);
      }
    }
  }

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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createReferenceId(): string {
  const timePart = Date.now().toString(36).toUpperCase().slice(-4);
  const randPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `BP-${timePart}${randPart}`;
}

interface LeadRecord {
  referenceId: string;
  receivedAt: string;
  mode: 'quick-whatsapp' | 'audit-signup' | 'contact';
  name?: string;
  email?: string;
  company?: string | null;
  whatsappNumber?: string;
  service?: string;
  timeline?: string;
  message?: string;
  pagePath: string;
}

function saveLeadRecord(record: LeadRecord): void {
  if (!LEADS_FILE.startsWith(`${DATA_DIR}${path.sep}`)) {
    throw new Error('Unsafe leads storage path');
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const line = `${JSON.stringify(record)}\n`;
  fs.appendFileSync(LEADS_FILE, line, { encoding: 'utf8', mode: 0o600 });
}

async function sendLeadEmail(record: LeadRecord): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !toEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(toEmail)) {
    return false;
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'BrightPeak <onboarding@resend.dev>';

  const modeLabel =
    record.mode === 'quick-whatsapp'
      ? 'Quick WhatsApp Enquiry'
      : record.mode === 'audit-signup'
        ? 'Free Website Audit Request'
        : 'Strategy Call / Contact Enquiry';

  const rows: Array<[string, string]> = [
    ['Reference', record.referenceId],
    ['Type', modeLabel],
    ['Received', record.receivedAt],
    ['Page', record.pagePath],
  ];
  if (record.name) rows.push(['Name', record.name]);
  if (record.email) rows.push(['Email', record.email]);
  if (record.company) rows.push(['Company', record.company]);
  if (record.whatsappNumber) rows.push(['WhatsApp', record.whatsappNumber]);
  if (record.service) rows.push(['Service', record.service]);
  if (record.timeline) rows.push(['Timeline', record.timeline]);
  if (record.message) rows.push(['Message', record.message]);

  const html = [
    `<h2 style="font-family:Arial,sans-serif;color:#081A33;">New BrightPeak Lead (${escapeHtml(record.referenceId)})</h2>`,
    '<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;color:#334155;">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;font-weight:bold;color:#081A33;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;">${escapeHtml(value)}</td></tr>`
    ),
    '</table>',
  ].join('');

  const text = rows.map(([label, value]) => `${label}: ${value}`).join('\n');

  const payload: Record<string, unknown> = {
    from: fromEmail,
    to: [toEmail],
    subject: `[BrightPeak] ${modeLabel} (${record.referenceId})`,
    html,
    text,
  };

  if (record.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(record.email)) {
    payload.reply_to = record.email;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.warn(`BrightPeak lead email notification returned HTTP ${response.status}.`);
      return false;
    }
    return true;
  } catch {
    console.warn('BrightPeak lead email notification could not be sent.');
    return false;
  }
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Enforce single-hop 301 canonical host/protocol redirect for live brightpeak.co.in traffic
  app.use((req, res, next) => {
    const forwardedHost = (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim();
    const rawHost = (forwardedHost || req.get('host') || '').toLowerCase();
    const hostNoPort = rawHost.split(':')[0];
    const forwardedProto = (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim().toLowerCase();
    const proto = forwardedProto || req.protocol;

    if (hostNoPort === 'www.brightpeak.co.in') {
      res.redirect(301, `${SITE_ORIGIN}${req.originalUrl}`);
      return;
    }
    if (hostNoPort === 'brightpeak.co.in' && proto === 'http') {
      res.redirect(301, `${SITE_ORIGIN}${req.originalUrl}`);
      return;
    }
    next();
  });

  // Canonical 301 redirects for legacy routes
  app.get('/contact', (_req, res) => {
    res.redirect(301, '/book-a-call');
  });

  app.get('/services', (req, res, next) => {
    const rawService = req.query.service;
    if (typeof rawService === 'string' && rawService.trim().length > 0) {
      const target = getServiceRoute(rawService);
      if (target !== '/services') {
        res.redirect(301, target);
        return;
      }
      res.redirect(301, '/services');
      return;
    }
    next();
  });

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

  // Technical SEO: XML Sitemap (live canonical routes only)
  app.get('/sitemap.xml', (_req, res) => {
    const today = new Date().toISOString().split('T')[0];
    const routes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/services', priority: '0.9', changefreq: 'monthly' },
      ...SERVICE_ROUTES.map((routePath) => ({
        path: routePath,
        priority: '0.85',
        changefreq: 'monthly',
      })),
      { path: '/industries', priority: '0.85', changefreq: 'monthly' },
      { path: '/work', priority: '0.8', changefreq: 'monthly' },
      { path: '/about', priority: '0.8', changefreq: 'monthly' },
      { path: '/book-a-call', priority: '0.9', changefreq: 'monthly' },
      { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
      { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes.map(
        (route) =>
          `  <url>\n    <loc>${SITE_ORIGIN}${route.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
      ),
      '</urlset>',
    ].join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  });

  // Agentic Resource Discovery (ARD v0.91) Manifest
  app.get('/.well-known/ard.json', (_req, res) => {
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
          url: `${SITE_ORIGIN}/llms.txt`,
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
          url: `${SITE_ORIGIN}/services`,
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

  // Technical SEO & GEO: plain-text robots.txt
  app.get('/robots.txt', (_req, res) => {
    const body = [
      'User-agent: *',
      'Allow: /',
      '',
      'Sitemap: https://brightpeak.co.in/sitemap.xml',
      '',
      '# Generative Engine & Answer Engine Crawlers',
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
      `Agentmap: ${SITE_ORIGIN}/.well-known/ard.json`,
      `# LLMs.txt AI Index: ${SITE_ORIGIN}/llms.txt`,
      `# Full AI Reference: ${SITE_ORIGIN}/llms-full.txt`,
    ].join('\n');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(body);
  });

  // GEO: Concise llms.txt index listing all live canonical pages
  app.get('/llms.txt', (_req, res) => {
    const lines = [
      `# ${BRAND.fullTitle}`,
      '',
      `> ${BRAND.tagline} Fast conversion-focused websites, technical and local SEO, Google and Meta Ads, and complete domain, hosting, and ongoing digital support with 100% client ownership.`,
      '',
      '## Primary Pages',
      `- [Home](${SITE_ORIGIN}/): Overview of BrightPeak services, delivery workflow, and industries served.`,
      `- [Services](${SITE_ORIGIN}/services): Detailed scope across all 8 core services.`,
      `- [Industries](${SITE_ORIGIN}/industries): Tailored websites, local SEO, and ad strategies across 14 core industries.`,
      `- [Capability Previews](${SITE_ORIGIN}/work): Transparent architectural blueprints across websites, SEO, paid ads, and hosting.`,
      `- [About](${SITE_ORIGIN}/about): Our 5-step workflow, operating principles, and full client ownership approach.`,
      `- [Book a Strategy Call](${SITE_ORIGIN}/book-a-call): Direct strategy call booking and quick WhatsApp enquiry.`,
      `- [Privacy & Cookie Policy](${SITE_ORIGIN}/privacy): Consent preferences and data practices.`,
      `- [Terms of Service](${SITE_ORIGIN}/terms): Terms of Service placeholder for BrightPeak engagements.`,
      '',
      '## Core Services',
      ...SERVICES.map((s) => `- [${s.title}](${SITE_ORIGIN}${getServiceRoute(s.id)}): ${s.summary}`),
      '',
      '## 5-Step Web Development Process',
      ...PROCESS_PHASES.map((p) => `- **${p.title}**: ${p.summary}`),
      '',
      '## Industries Served',
      ...INDUSTRIES.map((i) => `- **${i.name}**: ${i.headline}`),
      '',
      '## Extended Machine-Readable Reference',
      `- [Full Knowledge Base (llms-full.txt)](${SITE_ORIGIN}/llms-full.txt)`,
      `- [XML Sitemap](${SITE_ORIGIN}/sitemap.xml)`,
      `- Contact Email: ${BRAND.email}`,
    ];
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(lines.join('\n'));
  });

  // GEO: Full structured knowledge base
  app.get('/llms-full.txt', (_req, res) => {
    const lines = [
      `# ${BRAND.fullTitle} — Full Reference`,
      `Canonical URL: ${SITE_ORIGIN}/`,
      `Tagline: ${BRAND.tagline}`,
      `Direct Email: ${BRAND.email}`,
      '',
      '## Positioning & Philosophy',
      'Businesses need websites that load fast on mobile, show up on Google, and make it easy for customers to enquire. BrightPeak unites Website Design & Development, Search Engine Optimization (SEO), Google Ads & Meta Ads, and Domain, Hosting & Digital Support with 100% client ownership.',
      '',
      '## Detailed Services & Deliverables',
      ...SERVICES.flatMap((s) => [
        `### ${s.title} (${s.engagementFormat})`,
        `URL: ${SITE_ORIGIN}${getServiceRoute(s.id)}`,
        s.description,
        'Deliverables:',
        ...s.deliverables.map((d) => `- ${d}`),
        '',
      ]),
      '## 5-Step Web Development Process',
      ...PROCESS_PHASES.flatMap((p) => [
        `### ${p.title}`,
        p.summary,
        `Key Outputs: ${p.outputs.join(', ')}`,
        '',
      ]),
      '## Frequently Asked Questions',
      ...FAQS.flatMap((f) => [`**Q: ${f.question}**`, `A: ${f.answer}`, '']),
    ];
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(lines.join('\n'));
  });

  // Validated Contact Form Submission API with persistent JSONL storage and optional Resend email
  app.post('/api/contact', async (req, res) => {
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
    const referenceId = createReferenceId();
    const receivedAt = new Date().toISOString();

    // Quick 3-step WhatsApp quiz submission
    if (mode === 'quick-whatsapp') {
      const service = sanitizeText(req.body?.service, 100) || 'Website Design & Development';
      const timeline = sanitizeText(req.body?.timeline, 80) || 'Start Immediately';
      const whatsappNumber = sanitizeText(req.body?.whatsappNumber, 40);
      const pagePath = sanitizeText(req.body?.pagePath, 120) || '/';
      const digits = whatsappNumber.replace(/[^\d]/g, '');

      if (digits.length < 7 || digits.length > 15) {
        res.status(400).json({
          ok: false,
          error: 'Please enter a valid WhatsApp number (7 to 15 digits).',
        });
        return;
      }

      const record: LeadRecord = {
        referenceId,
        receivedAt,
        mode: 'quick-whatsapp',
        service,
        timeline,
        whatsappNumber,
        pagePath,
      };

      try {
        saveLeadRecord(record);
      } catch {
        console.error('Failed to persist quick-whatsapp lead.');
        res.status(500).json({
          ok: false,
          error: 'We could not save your enquiry right now. Please continue directly on WhatsApp.',
        });
        return;
      }

      const emailSent = await sendLeadEmail(record);

      res.status(200).json({
        ok: true,
        referenceId,
        receivedAt,
        saved: true,
        emailSent,
        summary: {
          mode: 'quick-whatsapp',
          service,
          timeline,
          whatsappNumber,
          pagePath,
        },
      });
      return;
    }

    // Compact footer email / free website audit signup
    if (mode === 'audit-signup') {
      const email = sanitizeText(req.body?.email, 160);
      const pagePath = sanitizeText(req.body?.pagePath, 120) || '/';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        res.status(400).json({
          ok: false,
          error: 'Please enter a valid email address.',
        });
        return;
      }

      const record: LeadRecord = {
        referenceId,
        receivedAt,
        mode: 'audit-signup',
        email,
        pagePath,
      };

      try {
        saveLeadRecord(record);
      } catch {
        console.error('Failed to persist audit-signup lead.');
        res.status(500).json({
          ok: false,
          error: 'We could not save your request right now. Please message us directly on WhatsApp.',
        });
        return;
      }

      const emailSent = await sendLeadEmail(record);

      res.status(200).json({
        ok: true,
        referenceId,
        receivedAt,
        saved: true,
        emailSent,
        summary: {
          mode: 'audit-signup',
          email,
          pagePath,
        },
      });
      return;
    }

    // Full contact / strategy call form
    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160);
    const company = sanitizeText(req.body?.company, 120);
    const service = sanitizeText(req.body?.service, 100) || 'Website Design & Development';
    const timeline = sanitizeText(req.body?.timeline, 80) || 'Flexible';
    const message = sanitizeText(req.body?.message, 2500);
    const pagePath = sanitizeText(req.body?.pagePath, 120) || '/book-a-call';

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

    const record: LeadRecord = {
      referenceId,
      receivedAt,
      mode: 'contact',
      name,
      email,
      company: company || null,
      service,
      timeline,
      message,
      pagePath,
    };

    try {
      saveLeadRecord(record);
    } catch {
      console.error('Failed to persist contact lead.');
      res.status(500).json({
        ok: false,
        error: 'We could not save your enquiry right now. Please message us directly on WhatsApp.',
      });
      return;
    }

    const emailSent = await sendLeadEmail(record);

    res.status(200).json({
      ok: true,
      referenceId,
      receivedAt,
      saved: true,
      emailSent,
      summary: {
        name,
        email,
        company: company || null,
        service,
        timeline,
      },
    });
  });

  // Unknown API endpoints return JSON 404
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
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

    // Serve real HTTP 404 status for unknown HTML page paths in development
    app.use(async (req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      const pathname = normalizeRoutePath(req.path || '/');
      if (
        pathname.startsWith('/api/') ||
        pathname.startsWith('/@') ||
        pathname.startsWith('/src/') ||
        pathname.startsWith('/node_modules/') ||
        pathname.startsWith('/assets/') ||
        pathname.startsWith('/.well-known/') ||
        path.extname(pathname) !== ''
      ) {
        next();
        return;
      }

      if (!CANONICAL_ROUTES.has(pathname) && req.headers.accept?.includes('text/html')) {
        try {
          const indexPath = path.resolve(__dirname, 'index.html');
          const template = fs.readFileSync(indexPath, 'utf8');
          const html = await vite.transformIndexHtml(req.originalUrl, template);
          res
            .status(404)
            .setHeader('Content-Type', 'text/html; charset=utf-8')
            .end(req.method === 'HEAD' ? undefined : html);
          return;
        } catch {
          res.status(404).send('Page not found.');
          return;
        }
      }

      next();
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      const normalized = normalizeRoutePath(req.path || '/');
      if (CANONICAL_ROUTES.has(normalized)) {
        const relFile = normalized === '/' ? 'index.html' : path.join(normalized.slice(1), 'index.html');
        const targetFile = path.resolve(distDir, relFile);
        if (targetFile.startsWith(`${distDir}${path.sep}`) && fs.existsSync(targetFile)) {
          res.status(200).sendFile(targetFile);
          return;
        }
      }

      const notFoundPath = path.resolve(distDir, '404.html');
      if (notFoundPath.startsWith(`${distDir}${path.sep}`) && fs.existsSync(notFoundPath)) {
        res.status(404).sendFile(notFoundPath);
        return;
      }
      res.status(404).send('Page not found.');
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
