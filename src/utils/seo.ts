import {
  BRAND,
  FAQS,
  INDUSTRIES,
  INSIGHTS,
  PROCESS_PHASES,
  SERVICES,
  type RoutePath,
} from '../data/siteData';

export interface RouteSeoMeta {
  title: string;
  description: string;
  path: RoutePath;
  breadcrumbLabel: string;
  ogType: 'website' | 'article';
}

export const ROUTE_SEO: Record<RoutePath, RouteSeoMeta> = {
  '/': {
    title: 'BrightPeak – Web Design, Social Media, Content, Analytics, SEO & Ads',
    description:
      'BrightPeak builds fast mobile-friendly websites in English and Kannada, runs social media and content creation, sets up analytics tracking, and manages local SEO and Google/Meta ads.',
    path: '/',
    breadcrumbLabel: 'Home',
    ogType: 'website',
  },
  '/about': {
    title: 'About BrightPeak – Honest Web Design & Digital Growth Partner',
    description:
      'Learn how BrightPeak works with businesses in plain language to build websites, create Kannada and English content, track enquiries, and grow through SEO and ads.',
    path: '/about',
    breadcrumbLabel: 'About',
    ogType: 'website',
  },
  '/services': {
    title: 'Services – Web Design, Social Media, Content, Analytics, SEO & Ads',
    description:
      'Explore BrightPeak services across Web Design & Web Development, Social Media Marketing, Content Creation, Analytics & Tracking, SEO, and Ads Management.',
    path: '/services',
    breadcrumbLabel: 'Services',
    ogType: 'website',
  },
  '/industries': {
    title: 'Industries We Serve – Tailored Websites & Digital Growth for 8 Core Industries',
    description:
      'Explore how BrightPeak builds high-converting websites, local SEO, and Google/Meta ad systems for Business & Corporate, Real Estate, Sports, Healthcare, Food, Education, E-Commerce, and Beauty.',
    path: '/industries',
    breadcrumbLabel: 'Industries',
    ogType: 'website',
  },
  '/insights': {
    title: 'Resources & Insights – BrightPeak Practical Growth Guides',
    description:
      'Plain-English BrightPeak guides on building websites that convert, ranking on Google, growing social media, capturing leads, and running profitable ads.',
    path: '/insights',
    breadcrumbLabel: 'Resources',
    ogType: 'article',
  },
  '/work': {
    title: 'Capability Previews – BrightPeak Digital Work & Blueprints',
    description:
      'Preview how BrightPeak designs websites, online stores, SEO foundations, lead funnels, and ad campaigns across eight core industries.',
    path: '/work',
    breadcrumbLabel: 'Capability Previews',
    ogType: 'website',
  },
  '/book-a-call': {
    title: 'Book a Strategy Call | BrightPeak',
    description:
      'Reserve a free 20-minute strategy call or start a 20-second WhatsApp conversation with BrightPeak about your website, SEO, or Google and Meta ad growth.',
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
  '/404': {
    title: '404 – Page Not Found | BrightPeak',
    description:
      'This page could not be found on BrightPeak. Use our inline search to jump directly to services, industries, insights, or contact.',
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

function buildRouteJsonLd(route: RoutePath, origin: string, canonicalUrl: string, meta: RouteSeoMeta) {
  const ogImageUrl = `${origin}${BRAND.studioImage}`;
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;
  const pageId = `${canonicalUrl}#webpage`;

  const breadcrumbs =
    route === '/'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbLabel,
            item: canonicalUrl,
          },
        ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: BRAND.fullTitle,
      alternateName: BRAND.name,
      slogan: BRAND.tagline,
      url: `${origin}/`,
      email: BRAND.email,
      image: ogImageUrl,
      description:
        'Digital partner helping businesses grow online with Web Design & Web Development, Social Media Marketing, Content Creation, Analytics & Tracking, SEO, and Ads Management.',
      knowsAbout: [
        'Web Design & Web Development',
        'Social Media Marketing',
        'Content Creation (Kannada & English)',
        'Analytics & Tracking',
        'Search Engine Optimization (SEO)',
        'Ads Management (Google & Meta Ads)',
      ],
      serviceType: SERVICES.map((s) => s.title),
      areaServed: 'Worldwide',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'BrightPeak Web & Digital Solutions',
        itemListElement: SERVICES.map((service, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.summary,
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
    },
  ];

  // AEO: Full FAQPage schema on Home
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
  }

  // AEO: HowTo schema representing BrightPeak's 4-step Understand -> Identify -> Build -> Improve methodology
  if (route === '/' || route === '/services' || route === '/about') {
    graph.push({
      '@type': 'HowTo',
      name: 'How BrightPeak Diagnoses and Builds Connected Digital Growth Systems',
      description:
        'BrightPeak’s 4-step methodology—Understand, Identify, Build, Improve—for turning websites and workflows into measurable growth systems.',
      step: PROCESS_PHASES.map((phase, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: phase.title,
        text: `${phase.summary} Key outputs: ${phase.outputs.join(', ')}.`,
      })),
    });
  }

  // GEO / AEO: ItemList of Industries on Homepage
  if (route === '/') {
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

  // SEO / GEO: Blog & Article structured data on Insights/Resources page
  if (route === '/insights') {
    graph.push({
      '@type': 'Blog',
      '@id': `${canonicalUrl}#blog`,
      name: 'BrightPeak Insights & Playbooks',
      description: meta.description,
      publisher: { '@id': orgId },
      blogPost: INSIGHTS.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        author: { '@id': orgId },
        publisher: { '@id': orgId },
        url: `${canonicalUrl}#${article.id}`,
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
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${meta.path === '/' ? '/' : meta.path}`;
  const ogImageUrl = `${origin}${BRAND.studioImage}`;

  document.title = meta.title;

  // Standard SEO (noindex on 404 to prevent soft-404 indexing)
  upsertMeta('name', 'description', meta.description);
  upsertMeta(
    'name',
    'robots',
    route === '/404'
      ? 'noindex, follow'
      : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
  );

  // OpenGraph Social Cards
  upsertMeta('property', 'og:type', meta.ogType);
  upsertMeta('property', 'og:site_name', BRAND.name);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImageUrl);
  upsertMeta('property', 'og:image:alt', 'BrightPeak – Web & Digital Solutions Studio');

  // Twitter / X Cards
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', ogImageUrl);

  // Canonical URL
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  // Dynamic AEO & GEO Schema.org Graph
  upsertRouteJsonLd(buildRouteJsonLd(route, origin, canonicalUrl, meta));
}
