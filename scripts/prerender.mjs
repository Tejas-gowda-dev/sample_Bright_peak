import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SITE_ORIGIN = 'https://brightpeak.co.in';
const OG_IMAGE_PATH = '/assets/aistudio/image-MAHe8N02yuU_12c9111e.png';
const OG_IMAGE_URL = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;

const ROUTES = [
  {
    route: '/',
    file: 'index.html',
    title: 'BrightPeak – Web Development & Digital Growth Agency',
    description:
      'BrightPeak builds fast mobile-first websites, technical and local SEO, Google and Meta ad campaigns, and reliable domain, hosting, and ongoing digital support.',
    breadcrumbLabel: 'Home',
    h1: 'We build websites. You grow your business',
    intro:
      'Professional websites that build trust, attract customers and generate enquiries across Bengaluru and Karnataka.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    links: [
      { label: 'Explore Services', href: '/services' },
      { label: 'Industries We Serve', href: '/industries' },
      { label: 'Capability Previews', href: '/work' },
      { label: 'About BrightPeak', href: '/about' },
      { label: 'Book a Call', href: '/book-a-call' },
    ],
  },
  {
    route: '/about',
    file: 'about/index.html',
    title: 'About BrightPeak – Web Design & Digital Growth Partner',
    description:
      'Learn how BrightPeak works with businesses in plain language to build fast websites, improve Google rankings, manage paid ads, and provide ongoing support.',
    breadcrumbLabel: 'About',
    h1: 'About BrightPeak',
    intro:
      'We build fast, trustworthy websites, improve Google rankings, manage focused ad campaigns, and provide ongoing digital support with 100% client ownership.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services',
    file: 'services/index.html',
    title: 'Services – Websites, SEO, Ads & Support | BrightPeak',
    description:
      'Explore all 8 BrightPeak services: Website Design, Redesign, E-Commerce, Maintenance, SEO, Google & Meta Ads, Domain & Hosting, and WhatsApp Lead Routing.',
    breadcrumbLabel: 'Services',
    h1: 'Our Services',
    intro:
      'End-to-end digital execution under one roof—custom websites, redesigns, online stores, maintenance, SEO, Google and Meta Ads, hosting, and WhatsApp lead routing.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    links: [
      { label: 'Website Design & Development', href: '/services/web-design-development' },
      { label: 'Website Redesign', href: '/services/website-redesign' },
      { label: 'E-Commerce Solutions', href: '/services/ecommerce-solutions' },
      { label: 'Website Maintenance', href: '/services/website-maintenance' },
      { label: 'Search Engine Optimization (SEO)', href: '/services/seo' },
      { label: 'Google Ads & Meta Ads', href: '/services/google-meta-ads' },
      { label: 'Domain, Hosting & Digital Support', href: '/services/domain-hosting-support' },
      { label: 'WhatsApp Business & Lead Routing Setup', href: '/services/whatsapp-lead-routing' },
    ],
  },
  {
    route: '/services/web-design-development',
    file: 'services/web-design-development/index.html',
    title: 'Website Design & Development | BrightPeak',
    description:
      'Custom mobile-first website design and development in Bengaluru and Karnataka. Fast load speeds, clear inquiry paths, SSL security, and 100% client ownership.',
    breadcrumbLabel: 'Website Design & Development',
    h1: 'Website Design & Development',
    intro:
      'Custom mobile-first websites designed from scratch with crisp UI/UX, fast loading, WhatsApp lead capture, and 100% client ownership.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/website-redesign',
    file: 'services/website-redesign/index.html',
    title: 'Website Redesign Services | BrightPeak',
    description:
      'Modernize a slow or outdated website with mobile-first UX, faster speed, sharper copy, and 301 redirect protection to preserve your Google rankings.',
    breadcrumbLabel: 'Website Redesign',
    h1: 'Website Redesign',
    intro:
      'Visual modernization, mobile UX improvements, speed tuning, and safe URL redirects that preserve your existing search equity.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/ecommerce-solutions',
    file: 'services/ecommerce-solutions/index.html',
    title: 'E-Commerce Website Solutions | BrightPeak',
    description:
      'Fast online stores with smooth product browsing, UPI and card checkout, inventory control, WhatsApp order alerts, and product-level SEO.',
    breadcrumbLabel: 'E-Commerce Solutions',
    h1: 'E-Commerce Solutions',
    intro:
      'High-speed online stores with mobile-friendly product pages, secure UPI and card checkout, inventory management, and product-level SEO.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/website-maintenance',
    file: 'services/website-maintenance/index.html',
    title: 'Website Maintenance & Care | BrightPeak',
    description:
      'Proactive website updates, automated backups, uptime monitoring, security patches, and fast content edits via WhatsApp to keep your site reliable.',
    breadcrumbLabel: 'Website Maintenance',
    h1: 'Website Maintenance',
    intro:
      'Routine security patches, automated backups, uptime monitoring, broken-link fixes, and quick content updates handled proactively.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/seo',
    file: 'services/seo/index.html',
    title: 'Search Engine Optimization (SEO) | BrightPeak',
    description:
      'Technical SEO, on-page keyword optimization, Google Business Profile tuning, and Local Map Pack visibility built for steady organic inquiries.',
    breadcrumbLabel: 'Search Engine Optimization (SEO)',
    h1: 'Search Engine Optimization (SEO)',
    intro:
      'Technical SEO, on-page keyword strategy, Google Business Profile tuning, and Local Map Pack visibility for high-intent local searches.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/google-meta-ads',
    file: 'services/google-meta-ads/index.html',
    title: 'Google Ads & Meta Ads Management | BrightPeak',
    description:
      'Targeted Google Search, Instagram, and Facebook ad campaigns with conversion tracking inside 100% client-owned ad accounts.',
    breadcrumbLabel: 'Google Ads & Meta Ads',
    h1: 'Google Ads & Meta Ads (Performance Marketing)',
    intro:
      'Focused Google Search and Instagram/Facebook ad campaigns with full call, form, and WhatsApp conversion tracking in your own ad accounts.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/domain-hosting-support',
    file: 'services/domain-hosting-support/index.html',
    title: 'Domain, Hosting & Digital Support | BrightPeak',
    description:
      'Domain setup, DNS configuration, fast SSL cloud hosting, custom business email, and dependable ongoing technical support in your name.',
    breadcrumbLabel: 'Domain, Hosting & Support',
    h1: 'Domain, Hosting & Ongoing Digital Support',
    intro:
      'Complete domain registration, DNS configuration, fast SSL cloud hosting, business email setup, and ongoing human support.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/services/whatsapp-lead-routing',
    file: 'services/whatsapp-lead-routing/index.html',
    title: 'WhatsApp Business & Lead Routing Setup | BrightPeak',
    description:
      'One-tap WhatsApp chat buttons, pre-filled inquiry messages, smart forms, and instant lead forwarding so no prospect is missed.',
    breadcrumbLabel: 'WhatsApp & Lead Routing',
    h1: 'WhatsApp Business & Lead Routing Setup',
    intro:
      'One-tap WhatsApp inquiry buttons, pre-filled context messages, automated welcome replies, and instant lead forwarding to your team.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/industries',
    file: 'industries/index.html',
    title: 'Industries We Serve – 14 Business Sectors | BrightPeak',
    description:
      'Explore how BrightPeak builds tailored websites, local SEO, and Google/Meta ad systems across 14 industries in Bengaluru and Karnataka.',
    breadcrumbLabel: 'Industries',
    h1: 'Industries We Serve',
    intro:
      'Tailored websites, local SEO, and ad strategies designed for 14 business sectors across Bengaluru and Karnataka.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/work',
    file: 'work/index.html',
    title: 'Capability Previews – Work & Blueprints | BrightPeak',
    description:
      'Preview how BrightPeak designs websites, online stores, SEO foundations, ad campaigns, and hosting architectures across core industries.',
    breadcrumbLabel: 'Capability Previews',
    h1: 'Capability Previews',
    intro:
      'Architectural blueprints showing how BrightPeak builds mobile-first websites, e-commerce stores, SEO foundations, and growth campaigns.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/book-a-call',
    file: 'book-a-call/index.html',
    title: 'Book a Strategy Call | BrightPeak',
    description:
      'Reserve a free 20-minute strategy call or start a quick WhatsApp conversation with BrightPeak about your website, SEO, Google and Meta ads, or hosting.',
    breadcrumbLabel: 'Book a Call',
    h1: 'Book a Strategy Call',
    intro:
      'Reserve a free 20-minute strategy call or reach BrightPeak directly on WhatsApp to discuss your website, SEO, or ads.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/privacy',
    file: 'privacy/index.html',
    title: 'Privacy & Cookie Policy | BrightPeak',
    description:
      'Learn how BrightPeak handles inquiry data, Google Consent Mode v2, essential cookies, and optional analytics or marketing preferences.',
    breadcrumbLabel: 'Privacy Policy',
    h1: 'How BrightPeak protects your data and uses cookies',
    intro:
      'Plain-language overview of how BrightPeak handles inquiry data, Google Consent Mode v2, and optional cookie preferences.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/terms',
    file: 'terms/index.html',
    title: 'Terms of Service | BrightPeak',
    description:
      'Read the Terms of Service placeholder for BrightPeak web development, SEO, advertising, hosting, and ongoing digital support engagements.',
    breadcrumbLabel: 'Terms of Service',
    h1: 'Terms of Service',
    intro:
      'Draft Terms of Service placeholder for BrightPeak engagements, ownership, billing, and governing law.',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  {
    route: '/404',
    file: '404.html',
    title: '404 – Page Not Found | BrightPeak',
    description:
      'This page could not be found on BrightPeak. Search or navigate directly to our services, industries, or contact pages.',
    breadcrumbLabel: '404 Not Found',
    h1: 'This page drifted off our radar',
    intro: 'The requested page could not be found. Visit our homepage or browse services below.',
    robots: 'noindex, follow',
    isNotFound: true,
    links: [
      { label: 'Return to Homepage', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Book a Call', href: '/book-a-call' },
    ],
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLdStringify(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function replaceRequired(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`Prerender failed: could not match ${label} in dist/index.html`);
  }
  return html.replace(regex, () => replacement);
}

function buildJsonLd(entry) {
  const orgId = `${SITE_ORIGIN}/#organization`;
  const websiteId = `${SITE_ORIGIN}/#website`;
  const isServicePage = entry.route.startsWith('/services/');

  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: 'BrightPeak – Web & Digital Solutions',
      alternateName: 'BrightPeak',
      url: `${SITE_ORIGIN}/`,
      email: 'hello@brightpeak.co.in',
      telephone: '+91 81974 65016',
      image: OG_IMAGE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '98/2, 12th Main Rd, JC Nagar, Kurubarahalli, Kamala Nagar',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560086',
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'State', name: 'Karnataka' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'BrightPeak – Web & Digital Solutions',
      url: `${SITE_ORIGIN}/`,
      publisher: { '@id': orgId },
      inLanguage: 'en',
    },
  ];

  if (!entry.isNotFound) {
    const canonicalUrl = `${SITE_ORIGIN}${entry.route === '/' ? '/' : entry.route}`;
    const breadcrumbs = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
    ];

    if (isServicePage) {
      breadcrumbs.push(
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: `${SITE_ORIGIN}/services`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: entry.breadcrumbLabel,
          item: canonicalUrl,
        }
      );
    } else if (entry.route !== '/') {
      breadcrumbs.push({
        '@type': 'ListItem',
        position: 2,
        name: entry.breadcrumbLabel,
        item: canonicalUrl,
      });
    }

    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: entry.title,
        description: entry.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        inLanguage: 'en',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: OG_IMAGE_URL,
        },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'h2', '[data-aeo-answer]'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs,
      }
    );

    if (isServicePage) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: entry.h1,
        description: entry.description,
        url: canonicalUrl,
        provider: { '@id': orgId },
        areaServed: [
          { '@type': 'City', name: 'Bengaluru' },
          { '@type': 'State', name: 'Karnataka' },
        ],
      });
    }
  }

  return safeJsonLdStringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

function renderFallbackBody(entry) {
  const linksHtml = entry.links?.length
    ? `<ul>${entry.links
        .map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`)
        .join('')}</ul>`
    : `<p><a href="/">BrightPeak Home</a> · <a href="/services">Services</a> · <a href="/book-a-call">Book a Call</a></p>`;

  return `<main style="max-width:960px;margin:0 auto;padding:120px 24px 64px;font-family:Inter,system-ui,sans-serif;color:#081A33;">
    <h1 style="font-family:Sora,system-ui,sans-serif;font-weight:800;font-size:2.25rem;line-height:1.15;">${escapeHtml(entry.h1)}</h1>
    <p style="margin-top:16px;font-size:1.0625rem;line-height:1.6;color:#334155;">${escapeHtml(entry.intro)}</p>
    <nav aria-label="Primary links" style="margin-top:24px;">${linksHtml}</nav>
  </main>`;
}

function injectMeta(baseHtml, entry) {
  const canonicalUrl = `${SITE_ORIGIN}${entry.route === '/' ? '/' : entry.route}`;
  const escTitle = escapeHtml(entry.title);
  const escDesc = escapeHtml(entry.description);
  const escRobots = escapeHtml(entry.robots);
  const jsonLd = buildJsonLd(entry);

  let html = baseHtml;
  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`, '<title>');
  html = replaceRequired(
    html,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escDesc}" />`,
    'meta[name="description"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="robots" content="${escRobots}" />`,
    'meta[name="robots"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escTitle}" />`,
    'meta[property="og:title"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escDesc}" />`,
    'meta[property="og:description"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${OG_IMAGE_URL}" />`,
    'meta[property="og:image"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`,
    'meta[name="twitter:title"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${escDesc}" />`,
    'meta[name="twitter:description"]'
  );
  html = replaceRequired(
    html,
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${OG_IMAGE_URL}" />`,
    'meta[name="twitter:image"]'
  );

  // Do not emit a self-referencing canonical or og:url on 404 pages
  if (entry.isNotFound) {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i, '');
    html = html.replace(/\s*<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i, '');
  } else {
    html = replaceRequired(
      html,
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`,
      'link[rel="canonical"]'
    );
    html = replaceRequired(
      html,
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`,
      'meta[property="og:url"]'
    );
  }

  html = replaceRequired(
    html,
    /<script\s+id="brightpeak-route-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="brightpeak-route-jsonld" type="application/ld+json">${jsonLd}</script>`,
    'script#brightpeak-route-jsonld'
  );

  html = replaceRequired(
    html,
    /<div\s+id="root">[\s\S]*?<\/div>(?=\s*(?:<script\b|<\/body>))/i,
    `<div id="root">${renderFallbackBody(entry)}</div>`,
    'div#root'
  );

  return html;
}

const indexPath = path.resolve(DIST_DIR, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const ogImageAssetPath = path.resolve(DIST_DIR, OG_IMAGE_PATH.slice(1));
if (!ogImageAssetPath.startsWith(`${DIST_DIR}${path.sep}`) || !fs.existsSync(ogImageAssetPath)) {
  console.error(`Social preview image not found in dist/: ${OG_IMAGE_PATH}`);
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');
let publicCount = 0;

for (const entry of ROUTES) {
  const outPath = path.resolve(DIST_DIR, entry.file);
  if (!outPath.startsWith(`${DIST_DIR}${path.sep}`)) {
    throw new Error(`Unsafe output path blocked: ${outPath}`);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, injectMeta(baseHtml, entry), 'utf8');
  if (!entry.isNotFound) publicCount += 1;
}

console.log(`Pre-rendered ${publicCount} routes + 404.html into dist/`);
