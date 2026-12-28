import {
  BRAND,
  FAQS,
  INDUSTRIES,
  SERVICES,
  SITE_ORIGIN,
  getServiceIdFromRoute,
  type RoutePath,
} from '../data/siteData';

export const OG_IMAGE_PATH = '/assets/aistudio/image-MAHe8N02yuU_12c9111e.png';

export interface RouteSeoMeta {
  title: string;
  description: string;
  path: RoutePath;
  breadcrumbLabel: string;
  ogType: 'website' | 'article';
  serviceId?: string;
}

const SERVICE_SEO_ENTRIES: Record<string, RouteSeoMeta> = {
  '/services/web-design-development': {
    title: 'Website Design & Development | BrightPeak',
    description:
      'Custom mobile-first website design and development in Bengaluru and Karnataka. Fast load speeds, clear inquiry paths, SSL security, and 100% client ownership.',
    path: '/services/web-design-development',
    breadcrumbLabel: 'Website Design & Development',
    ogType: 'website',
    serviceId: 'web-design-development',
  },
  '/services/website-redesign': {
    title: 'Website Redesign Services | BrightPeak',
    description:
      'Modernize a slow or outdated website with mobile-first UX, faster speed, sharper copy, and 301 redirect protection to preserve your Google rankings.',
    path: '/services/website-redesign',
    breadcrumbLabel: 'Website Redesign',
    ogType: 'website',
    serviceId: 'website-redesign',
  },
  '/services/ecommerce-solutions': {
    title: 'E-Commerce Website Solutions | BrightPeak',
    description:
      'Fast online stores with smooth product browsing, UPI and card checkout, inventory control, WhatsApp order alerts, and product-level SEO.',
    path: '/services/ecommerce-solutions',
    breadcrumbLabel: 'E-Commerce Solutions',
    ogType: 'website',
    serviceId: 'ecommerce-solutions',
  },
  '/services/website-maintenance': {
    title: 'Website Maintenance & Care | BrightPeak',
    description:
      'Proactive website updates, automated backups, uptime monitoring, security patches, and fast content edits via WhatsApp to keep your site reliable.',
    path: '/services/website-maintenance',
    breadcrumbLabel: 'Website Maintenance',
    ogType: 'website',
    serviceId: 'website-maintenance',
  },
  '/services/seo': {
    title: 'Search Engine Optimization (SEO) | BrightPeak',
    description:
      'Technical SEO, on-page keyword optimization, Google Business Profile tuning, and Local Map Pack visibility built for steady organic inquiries.',
    path: '/services/seo',
    breadcrumbLabel: 'Search Engine Optimization (SEO)',
    ogType: 'website',
    serviceId: 'seo',
  },
  '/services/google-meta-ads': {
    title: 'Google Ads & Meta Ads Management | BrightPeak',
    description:
      'Targeted Google Search, Instagram, and Facebook ad campaigns with conversion tracking inside 100% client-owned ad accounts.',
    path: '/services/google-meta-ads',
    breadcrumbLabel: 'Google Ads & Meta Ads',
    ogType: 'website',
    serviceId: 'google-meta-ads',
  },
  '/services/domain-hosting-support': {
    title: 'Domain, Hosting & Digital Support | BrightPeak',
    description:
      'Domain setup, DNS configuration, fast SSL cloud hosting, custom business email, and dependable ongoing technical support in your name.',
    path: '/services/domain-hosting-support',
    breadcrumbLabel: 'Domain, Hosting & Support',
    ogType: 'website',
    serviceId: 'domain-hosting-support',
  },
  '/services/whatsapp-lead-routing': {
    title: 'WhatsApp Business & Lead Routing Setup | BrightPeak',
    description:
      'One-tap WhatsApp chat buttons, pre-filled inquiry messages, smart forms, and instant lead forwarding so no prospect is missed.',
    path: '/services/whatsapp-lead-routing',
    breadcrumbLabel: 'WhatsApp & Lead Routing',
    ogType: 'website',
    serviceId: 'whatsapp-lead-routing',
  },
};

export const ROUTE_SEO: Record<RoutePath, RouteSeoMeta> = {
  '/': {
    title: 'BrightPeak – Web Development & Digital Growth Agency',
    description:
      'BrightPeak builds fast mobile-first websites, technical and local SEO, Google and Meta ad campaigns, and reliable domain, hosting, and ongoing digital support.',
    path: '/',
    breadcrumbLabel: 'Home',
    ogType: 'website',
  },
  '/about': {
    title: 'About BrightPeak – Web Design & Digital Growth Partner',
    description:
      'Learn how BrightPeak works with businesses in plain language to build fast websites, improve Google rankings, manage paid ads, and provide ongoing support.',
    path: '/about',
    breadcrumbLabel: 'About',
    ogType: 'website',
  },
  '/services': {
    title: 'Services – Websites, SEO, Ads & Support | BrightPeak',
    description:
      'Explore all 8 BrightPeak services: Website Design, Redesign, E-Commerce, Maintenance, SEO, Google & Meta Ads, Domain & Hosting, and WhatsApp Lead Routing.',
    path: '/services',
    breadcrumbLabel: 'Services',
    ogType: 'website',
  },
  ...(SERVICE_SEO_ENTRIES as Record<
    Exclude<RoutePath, '/' | '/about' | '/services' | '/industries' | '/work' | '/book-a-call' | '/privacy' | '/terms' | '/404'>,
    RouteSeoMeta
  >),
  '/industries': {
    title: 'Industries We Serve – 14 Business Sectors | BrightPeak',
    description:
      'Explore how BrightPeak builds tailored websites, local SEO, and Google/Meta ad systems across 14 industries in Bengaluru and Karnataka.',
    path: '/industries',
    breadcrumbLabel: 'Industries',
    ogType: 'website',
  },
  '/work': {
    title: 'Capability Previews – Work & Blueprints | BrightPeak',
    description:
      'Preview how BrightPeak designs websites, online stores, SEO foundations, ad campaigns, and hosting architectures across core industries.',
    path: '/work',
    breadcrumbLabel: 'Capability Previews',
    ogType: 'website',
  },
  '/book-a-call': {
    title: 'Book a Strategy Call | BrightPeak',
    description:
      'Reserve a free 20-minute strategy call or start a quick WhatsApp conversation with BrightPeak about your website, SEO, Google and Meta ads, or hosting.',
    path: '/book-a-call',
    breadcrumbLabel: 'Book a Call',
    ogType: 'website',
  },
  '/privacy': {
    title: 'Privacy & Cookie Policy | BrightPeak',
    description:
      'Learn how BrightPeak handles inquiry data, Google Consent Mode v2, essential cookies, and optional analytics or marketing preferences.',
    path: '/privacy',
    breadcrumbLabel: 'Privacy Policy',
    ogType: 'website',
  },
  '/terms': {
    title: 'Terms of Service | BrightPeak',
    description:
      'Read the Terms of Service placeholder for BrightPeak web development, SEO, advertising, hosting, and ongoing digital support engagements.',
    path: '/terms',
    breadcrumbLabel: 'Terms of Service',
    ogType: 'website',
  },
  '/404': {
    title: '404 – Page Not Found | BrightPeak',
    description:
      'This page could not be found on BrightPeak. Search or navigate directly to our services, industries, or contact pages.',
    path: '/404',
    breadcrumbLabel: '404 Not Found',
    ogType: 'website',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function buildRouteJsonLd(route: RoutePath, meta: RouteSeoMeta) {
  const origin = SITE_ORIGIN;
  const canonicalUrl = `${origin}${meta.path === '/' ? '/' : meta.path}`;
  const ogImageUrl = `${origin}${OG_IMAGE_PATH}`;
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const pageId = `${canonicalUrl}#webpage`;
  const activeServiceId = getServiceIdFromRoute(route);
  const activeService = activeServiceId
    ? SERVICES.find((s) => s.id === activeServiceId)
    : undefined;

  const breadcrumbs: Record<string, unknown>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
  ];

  if (activeService) {
    breadcrumbs.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${origin}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: activeService.title,
        item: canonicalUrl,
      }
    );
  } else if (route !== '/') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbLabel,
      item: canonicalUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: BRAND.fullTitle,
      alternateName: BRAND.name,
      slogan: BRAND.tagline,
      url: `${origin}/`,
      email: BRAND.email,
      telephone: BRAND.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '98/2, 12th Main Rd, JC Nagar, Kurubarahalli, Kamala Nagar',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560086',
        addressCountry: 'IN',
      },
      image: ogImageUrl,
      description:
        'Web development and digital growth agency helping businesses in Bengaluru and Karnataka grow online with Website Design & Development, SEO, Google Ads & Meta Ads, and Domain, Hosting & Digital Support.',
      knowsAbout: SERVICES.map((s) => s.title),
      serviceType: SERVICES.map((s) => s.title),
      areaServed: [
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'State', name: 'Karnataka' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'BrightPeak Web & Digital Growth Services',
        itemListElement: SERVICES.map((service, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.summary,
            url: `${origin}/services/${service.id}`,
            serviceType: service.engagementFormat,
          },
        })),
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: BRAND.email,
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: BRAND.fullTitle,
      url: `${origin}/`,
      publisher: { '@id': orgId },
      inLanguage: 'en',
    },
  ];

  if (route !== '/404') {
    graph.push(
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        inLanguage: 'en',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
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
  }

  if (activeService) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: activeService.title,
      description: activeService.description,
      provider: { '@id': orgId },
      url: canonicalUrl,
      areaServed: [
        { '@type': 'City', name: 'Bengaluru' },
        { '@type': 'State', name: 'Karnataka' },
      ],
      serviceType: activeService.engagementFormat,
    });
  }

  if (route === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });

    graph.push({
      '@type': 'ItemList',
      name: 'Industries Served by BrightPeak',
      itemListElement: INDUSTRIES.map((industry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: industry.name,
        description: industry.headline,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function upsertRouteJsonLd(schema: Record<string, unknown>): void {
  const id = 'brightpeak-route-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export function applyRouteSeo(route: RoutePath): void {
  const meta = ROUTE_SEO[route] ?? ROUTE_SEO['/'];
  const canonicalUrl = `${SITE_ORIGIN}${meta.path === '/' ? '/' : meta.path}`;
  const ogImageUrl = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;

  document.title = meta.title;

  upsertMeta('name', 'description', meta.description);
  upsertMeta(
    'name',
    'robots',
    route === '/404'
      ? 'noindex, follow'
      : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );

  upsertMeta('property', 'og:type', meta.ogType);
  upsertMeta('property', 'og:site_name', BRAND.name);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:image', ogImageUrl);
  upsertMeta('property', 'og:image:alt', 'BrightPeak – Web & Digital Solutions');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', ogImageUrl);

  const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (route === '/404') {
    existingCanonical?.remove();
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.remove();
  } else {
    upsertMeta('property', 'og:url', canonicalUrl);
    const canonical = existingCanonical ?? document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = canonicalUrl;
    if (!existingCanonical) {
      document.head.appendChild(canonical);
    }
  }

  upsertRouteJsonLd(buildRouteJsonLd(route, meta));
}
