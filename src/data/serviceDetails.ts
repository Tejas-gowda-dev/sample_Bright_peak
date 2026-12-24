export interface ServiceOfferingRow {
  id: string;
  title: string;
  description: string;
  includes: string[];
}

export interface ServicePillarCard {
  title: string;
  description: string;
}

export interface ServiceApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDeepDive {
  serviceId: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  trustNote?: string;
  imageDescription: string;
  whatWeDoEyebrow: string;
  whatWeDoTitle: string;
  offerings: ServiceOfferingRow[];
  pillarsEyebrow: string;
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillars: ServicePillarCard[];
  approachEyebrow: string;
  approachTitle: string;
  approachIntro: string;
  approachSteps: ServiceApproachStep[];
  approachClosing: string;
}

export const SERVICE_DEEP_DIVES: Record<string, ServiceDeepDive> = {
  'web-design-development': {
    serviceId: 'web-design-development',
    heroEyebrow: 'Website Design & Development',
    heroTitle: 'Custom websites that build instant trust and win real inquiries',
    heroSubtitle:
      'We design and build fast, mobile-first websites shaped around your brand and customers—making it effortless for visitors to understand your value and contact you.',
    imageDescription: 'A laptop and phone showing a clean custom business website.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Built for Your Brand, Mobile Screens, and Local Customers',
    offerings: [
      {
        id: 'custom-brand-design',
        title: 'Custom design tailored to your business',
        description:
          'We align colors, typography, and page flow around your business so visitors recognize your credibility immediately instead of seeing a generic template.',
        includes: [
          'Brand-aligned color & font direction',
          'Clean desktop & mobile page layouts',
          'Clear headline hierarchy',
          'Trust-focused service sections',
        ],
      },
      {
        id: 'responsive-build',
        title: 'Fast, responsive engineering',
        description:
          'Every page is built to load quickly and adapt smoothly across phones, tablets, laptops, and large monitors without broken layouts or slow assets.',
        includes: [
          'Mobile-first responsive layout',
          'Optimized images & clean code',
          'Cross-browser testing',
          'Smooth accessible navigation',
        ],
      },
      {
        id: 'lead-capture-wiring',
        title: 'Built-in inquiry & SEO foundations',
        description:
          'We wire WhatsApp chat, click-to-call, Google Maps, smart forms, and clean technical SEO markup directly into your website from launch day.',
        includes: [
          'WhatsApp & click-to-call buttons',
          'Smart inquiry forms',
          'Google Maps embed',
          'Meta tags & Schema.org markup',
        ],
      },
    ],
    pillarsEyebrow: 'Why It Works',
    pillarsTitle: 'Focused on Speed, Clarity, and Ownership',
    pillarsSubtitle: 'Every build prioritizes how real customers discover, judge, and contact your business.',
    pillars: [
      {
        title: 'Mobile-First Experience',
        description:
          'Most local visitors browse on their phones, so layouts, buttons, and forms are engineered for effortless thumb navigation.',
      },
      {
        title: 'Plain-Language Messaging',
        description:
          'Visitors know what you offer, who you help, and how to reach you within the first few seconds on the page.',
      },
      {
        title: '100% Client Ownership',
        description:
          'Your domain, source code, content, and accounts remain completely in your name with zero lock-in.',
      },
    ],
    approachEyebrow: 'How We Build',
    approachTitle: 'From First Conversation to Live Launch',
    approachIntro: 'A clear, transparent process with milestone approvals at every stage.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Plan & Structure',
        description: 'We map your goals, target audience, page list, timeline, and required features.',
      },
      {
        step: 'Step 2',
        title: 'Design Direction',
        description: 'We align your brand palette, typography, and layout preview before development starts.',
      },
      {
        step: 'Step 3',
        title: 'Build & Connect',
        description: 'We code your responsive pages, wire forms, WhatsApp, maps, and core SEO structure.',
      },
      {
        step: 'Step 4',
        title: 'Test & Launch',
        description: 'We verify every screen and browser, connect your domain with SSL, and go live cleanly.',
      },
    ],
    approachClosing: 'Ready to launch a fast, modern website that represents your business properly?',
  },

  'website-redesign': {
    serviceId: 'website-redesign',
    heroEyebrow: 'Website Redesign',
    heroTitle: 'Turn an outdated website into a faster, higher-converting experience',
    heroSubtitle:
      'We modernize visual design, fix mobile usability, sharpen messaging, and speed up load times—while protecting your existing Google search rankings.',
    imageDescription: 'Before and after view transforming a dated layout into a modern mobile-first site.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Modern Look, Better Speed, Zero Lost Rankings',
    offerings: [
      {
        id: 'redesign-audit',
        title: 'UX, speed & conversion audit',
        description:
          'Before changing a single pixel, we review your current site to pinpoint slow pages, confusing navigation, and missed inquiry opportunities.',
        includes: [
          'Mobile usability review',
          'Page speed bottleneck check',
          'Content & CTA gap review',
          'Clear redesign priority plan',
        ],
      },
      {
        id: 'visual-modernization',
        title: 'Fresh visual & structural overhaul',
        description:
          'We rebuild your key pages with cleaner typography, generous whitespace, stronger trust signals, and simpler paths to contact your team.',
        includes: [
          'Updated brand UI system',
          'Restructured service pages',
          'Crisp mobile navigation',
          'Refreshed image optimization',
        ],
      },
      {
        id: 'seo-migration',
        title: 'Safe SEO & URL preservation',
        description:
          'We preserve high-performing page titles, set up clean 301 redirects for changed URLs, and re-verify your site inside Google Search Console.',
        includes: [
          '301 redirect mapping',
          'Meta & heading retention',
          'Updated XML sitemap',
          'Search Console checkup',
        ],
      },
    ],
    pillarsEyebrow: 'Why Redesign Now',
    pillarsTitle: 'Keep Your Authority While Fixing First Impressions',
    pillarsSubtitle: 'A smart redesign keeps what already works on Google and fixes what drives visitors away.',
    pillars: [
      {
        title: 'Instant Visual Trust',
        description:
          'Prospects judge credibility in seconds—a polished layout immediately signals that your business is active and reliable.',
      },
      {
        title: 'Protected Search Traffic',
        description:
          'Careful redirects and semantic markup ensure your hard-earned rankings carry over smoothly to the new site.',
      },
      {
        title: 'Higher Inquiry Rates',
        description:
          'Streamlined navigation and clear WhatsApp, call, and form triggers turn more existing visitors into real leads.',
      },
    ],
    approachEyebrow: 'How We Redesign',
    approachTitle: 'Upgrade Without Downtime',
    approachIntro: 'Your live site stays online while we build and test your refreshed version safely.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Review Current Site',
        description: 'We audit analytics, page speed, top search pages, and customer friction points.',
      },
      {
        step: 'Step 2',
        title: 'Re-Architect & Design',
        description: 'We craft cleaner layouts and sharper copy around your strongest offers.',
      },
      {
        step: 'Step 3',
        title: 'Rebuild & Test',
        description: 'We develop the upgraded site on staging and test every link, form, and device.',
      },
      {
        step: 'Step 4',
        title: 'Safe Cutover',
        description: 'We launch with 301 redirects, SSL verification, and live Search Console checks.',
      },
    ],
    approachClosing: 'Want to see what holding back your current website looks like?',
  },

  'ecommerce-solutions': {
    serviceId: 'ecommerce-solutions',
    heroEyebrow: 'E-Commerce Solutions',
    heroTitle: 'High-speed online stores built to turn browsers into repeat buyers',
    heroSubtitle:
      'From clean product catalogs to seamless UPI and card checkouts, we build mobile-first online stores that make buying quick, safe, and effortless.',
    trustNote: 'You retain 100% ownership of your store, customer records, and payment gateway accounts.',
    imageDescription: 'Modern e-commerce storefront with product cards and fast mobile checkout.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Everything Needed to Sell Reliably Online',
    offerings: [
      {
        id: 'storefront-catalog',
        title: 'Mobile-first storefront & product pages',
        description:
          'Fast collection pages, smart filters, clear variant selectors, and reassuring shipping/return details help shoppers choose confidently.',
        includes: [
          'Category & search filtering',
          'Size, color & variant options',
          'Fast product photo galleries',
          'Clear pricing & trust notes',
        ],
      },
      {
        id: 'checkout-payments',
        title: 'Smooth checkout & payment setup',
        description:
          'We integrate trusted payment gateways supporting UPI, cards, net banking, and cash-on-delivery rules with clean order confirmations.',
        includes: [
          'UPI, card & wallet payments',
          'Shipping & tax configuration',
          'Automated order receipts',
          'WhatsApp order alerts',
        ],
      },
      {
        id: 'store-growth',
        title: 'Inventory, SEO & retargeting readiness',
        description:
          'Manage stock easily from one dashboard while product schema, Meta Pixel, and analytics prepare your store for profitable growth.',
        includes: [
          'Simple inventory control',
          'Product & category SEO',
          'Cart abandonment tracking',
          'Meta & Google pixel setup',
        ],
      },
    ],
    pillarsEyebrow: 'Built to Convert',
    pillarsTitle: 'Designed Around Smartphone Shoppers',
    pillarsSubtitle: 'Every extra second or confusing form step costs completed orders.',
    pillars: [
      {
        title: 'Fast Product Discovery',
        description:
          'Shoppers reach the exact item they want in just a couple of taps with crisp imagery and intuitive filtering.',
      },
      {
        title: 'Frictionless Checkout',
        description:
          'Clean checkout screens with familiar UPI and card flows reduce drop-offs right before payment.',
      },
      {
        title: 'Growth-Ready Tracking',
        description:
          'Clean conversion tracking ties every ad click and search visit straight to completed revenue.',
      },
    ],
    approachEyebrow: 'Store Launch Plan',
    approachTitle: 'From Product List to First Order',
    approachIntro: 'Structured milestones so your team can manage orders confidently from day one.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Catalog Architecture',
        description: 'We organize collections, attributes, shipping zones, and payment preferences.',
      },
      {
        step: 'Step 2',
        title: 'Storefront Build',
        description: 'We design and develop fast home, category, product, and cart experiences.',
      },
      {
        step: 'Step 3',
        title: 'Payments & Testing',
        description: 'We run end-to-end test orders across UPI, cards, mobile, and email notifications.',
      },
      {
        step: 'Step 4',
        title: 'Launch & Handover',
        description: 'We go live and walk your team through managing products, discounts, and orders.',
      },
    ],
    approachClosing: 'Planning a new online store or moving off a slow storefront?',
  },

  'website-maintenance': {
    serviceId: 'website-maintenance',
    heroEyebrow: 'Website Maintenance',
    heroTitle: 'Keep your website secure, fast, and freshly updated all year long',
    heroSubtitle:
      'Skip the stress of broken plugins, outdated offers, or surprise downtime. Our team handles routine updates, backups, monitoring, and quick edits for you.',
    imageDescription: 'Website health dashboard tracking uptime, backups, and security updates.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Proactive Care Behind the Scenes',
    offerings: [
      {
        id: 'security-backups',
        title: 'Updates, security & backups',
        description:
          'We apply routine software and security updates safely, run malware checks, and keep automated off-site backups ready if anything goes wrong.',
        includes: [
          'Core & dependency updates',
          'Scheduled off-site backups',
          'Security & SSL checks',
          'Quick rollback protection',
        ],
      },
      {
        id: 'monitoring-fixes',
        title: 'Uptime, speed & form checks',
        description:
          'We keep an eye on site availability, broken links, page speed, and contact form delivery so customers never hit a dead end.',
        includes: [
          'Continuous uptime checks',
          'Broken link & 404 cleanup',
          'Contact & WhatsApp tests',
          'Speed checkups',
        ],
      },
      {
        id: 'content-updates',
        title: 'Fast ongoing content edits',
        description:
          'Need to update prices, swap a festive banner, add new team photos, or publish an announcement? Just message us on WhatsApp.',
        includes: [
          'Text, price & image edits',
          'Seasonal banner updates',
          'New service or offer blocks',
          'Direct WhatsApp support',
        ],
      },
    ],
    pillarsEyebrow: 'Peace of Mind',
    pillarsTitle: 'Reliable Care Without Hiring In-House',
    pillarsSubtitle: 'Launch day is just the beginning—steady upkeep keeps your site performing like new.',
    pillars: [
      {
        title: 'Prevent Issues Early',
        description:
          'Proactive patching and monitoring catch small errors long before customers notice them.',
      },
      {
        title: 'Always Up To Date',
        description:
          'Your hours, packages, offers, and contact details stay accurate across every page.',
      },
      {
        title: 'Fast Human Support',
        description:
          'Reach a real person directly on WhatsApp or phone whenever you need an update.',
      },
    ],
    approachEyebrow: 'Care Rhythm',
    approachTitle: 'Simple Monthly Upkeep',
    approachIntro: 'Predictable routines paired with responsive support whenever changes come up.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Health Baseline',
        description: 'We audit backups, SSL, speed, forms, and software versions on day one.',
      },
      {
        step: 'Step 2',
        title: 'Safe Updates',
        description: 'We back up first, apply updates cleanly, and verify key pages render properly.',
      },
      {
        step: 'Step 3',
        title: 'On-Demand Edits',
        description: 'Send content, image, or pricing changes anytime over WhatsApp or email.',
      },
      {
        step: 'Step 4',
        title: 'Monthly Check-In',
        description: 'Receive a concise note confirming uptime, backups, updates, and next steps.',
      },
    ],
    approachClosing: 'Want dependable ongoing care for your existing website?',
  },

  seo: {
    serviceId: 'seo',
    heroEyebrow: 'Search Engine Optimization (SEO)',
    heroTitle: 'Show up first on Google when ready-to-buy customers search',
    heroSubtitle:
      'We combine clean technical SEO, targeted on-page optimization, and Local Google Maps visibility to drive consistent organic calls, visits, and inquiries.',
    imageDescription: 'Google search results and local map pin highlighting top-ranked visibility.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Built for Long-Term Organic Visibility',
    offerings: [
      {
        id: 'technical-seo',
        title: 'Technical SEO & Core Web Vitals',
        description:
          'We remove crawl errors, tune page speed, fix mobile issues, and add structured Schema.org data so Google understands and indexes every key page.',
        includes: [
          'Crawl & indexation fixes',
          'Speed & mobile tuning',
          'XML sitemap & robots.txt',
          'Schema.org structured data',
        ],
      },
      {
        id: 'on-page-seo',
        title: 'Keyword strategy & on-page optimization',
        description:
          'We map the exact phrases your customers type into Google and optimize headings, copy, titles, and internal links around real buyer intent.',
        includes: [
          'High-intent keyword research',
          'Service-page content tuning',
          'Title & meta optimization',
          'Internal linking structure',
        ],
      },
      {
        id: 'local-seo',
        title: 'Local SEO & Google Business Profile',
        description:
          'We optimize your Google Maps listing, categories, local service pages, and review flow so nearby searchers find, call, and visit you first.',
        includes: [
          'Google Business Profile tuning',
          'Local "near me" targeting',
          'NAP consistency check',
          'Monthly ranking snapshots',
        ],
      },
    ],
    pillarsEyebrow: 'Compounding Value',
    pillarsTitle: 'Traffic You Keep Earning Over Time',
    pillarsSubtitle: 'Unlike ads that stop when spend pauses, strong search rankings keep bringing leads.',
    pillars: [
      {
        title: 'Intent-Driven Focus',
        description:
          'We target searches made by people actively looking for your service—not empty vanity traffic.',
      },
      {
        title: 'Local Map Visibility',
        description:
          'Strong Google Maps presence captures high-converting calls and direction clicks from nearby buyers.',
      },
      {
        title: 'Honest Plain Reporting',
        description:
          'Clear monthly updates show ranking movement, search traffic, and real inquiry actions without jargon.',
      },
    ],
    approachEyebrow: 'SEO Roadmap',
    approachTitle: 'Steady Steps Toward Page One',
    approachIntro: 'Clean technical fixes first, followed by focused content and local authority.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Audit & Keywords',
        description: 'We review competitors, technical gaps, and the search terms worth winning.',
      },
      {
        step: 'Step 2',
        title: 'Fix Foundations',
        description: 'We clean speed, indexing, metadata, sitemaps, and structured data.',
      },
      {
        step: 'Step 3',
        title: 'Optimize Pages & Maps',
        description: 'We sharpen service pages and tune your Google Business Profile for local searches.',
      },
      {
        step: 'Step 4',
        title: 'Measure & Refine',
        description: 'We track Search Console data monthly and expand into new winning keywords.',
      },
    ],
    approachClosing: 'Want to know how easily customers find your business on Google today?',
  },

  'google-meta-ads': {
    serviceId: 'google-meta-ads',
    heroEyebrow: 'Google Ads & Meta Ads',
    heroTitle: 'Performance campaigns built for qualified calls, chats, and real sales',
    heroSubtitle:
      'We plan, launch, and manage targeted Google Search and Instagram/Facebook campaigns tracked directly to inquiries—inside ad accounts owned 100% by you.',
    trustNote: 'Your ad budget is paid directly to Google and Meta from your own accounts, completely separate from our management fee.',
    imageDescription: 'Campaign dashboard tracking Google Search and Instagram ad conversions and cost per lead.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Targeted Reach With Honest Conversion Tracking',
    offerings: [
      {
        id: 'google-search-ads',
        title: 'Google Search & Local Intent Ads',
        description:
          'Capture buyers actively searching for your services right now with tightly structured keywords, negative keyword cleanup, and clear call/form extensions.',
        includes: [
          'High-intent keyword groups',
          'Negative keyword filtering',
          'Call & location extensions',
          'Dedicated landing alignment',
        ],
      },
      {
        id: 'meta-ads',
        title: 'Instagram & Facebook Lead Campaigns',
        description:
          'Reach nearby and lookalike audiences with engaging creative direction, clear offers, WhatsApp click-to-message flows, and retargeting.',
        includes: [
          'Local & interest targeting',
          'Ad copy & creative briefs',
          'WhatsApp & lead-form ads',
          'Warm audience retargeting',
        ],
      },
      {
        id: 'conversion-tracking',
        title: 'End-to-end tracking & weekly tuning',
        description:
          'We wire GA4, Meta Pixel, call clicks, and WhatsApp events so every rupee is measured against real inquiries—then optimize budgets every week.',
        includes: [
          'GA4 & Meta Pixel setup',
          'Call & WhatsApp attribution',
          'Weekly bid & ad tuning',
          'Clear cost-per-lead reports',
        ],
      },
    ],
    pillarsEyebrow: 'Performance Discipline',
    pillarsTitle: 'Focused on Lead Quality, Not Empty Clicks',
    pillarsSubtitle: 'Smart targeting and tight tracking eliminate wasted spend quickly.',
    pillars: [
      {
        title: 'Your Own Ad Accounts',
        description:
          'All campaign data, audiences, and billing live inside accounts owned strictly by your business.',
      },
      {
        title: 'Real Lead Attribution',
        description:
          'We optimize around actual calls, WhatsApp messages, forms, and purchases—not just impressions.',
      },
      {
        title: 'Continuous Refinement',
        description:
          'Weak ads are paused fast and winning audiences scale steadily each week.',
      },
    ],
    approachEyebrow: 'Campaign Cycle',
    approachTitle: 'Launch Fast, Learn Faster, Scale What Works',
    approachIntro: 'Clean setup before a single ad goes live, followed by disciplined weekly tuning.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Goal & Offer Mapping',
        description: 'We clarify your target customer, service margin, geography, and lead goal.',
      },
      {
        step: 'Step 2',
        title: 'Tracking & Assets',
        description: 'We configure conversion tracking, ad copy, creatives, and landing pages.',
      },
      {
        step: 'Step 3',
        title: 'Launch & Monitor',
        description: 'Campaigns go live with tight budgets while we watch search terms and lead quality.',
      },
      {
        step: 'Step 4',
        title: 'Optimize & Report',
        description: 'We refine targeting weekly and share plain-language cost-per-lead summaries.',
      },
    ],
    approachClosing: 'Ready to turn Google and Instagram attention into steady business inquiries?',
  },

  'domain-hosting-support': {
    serviceId: 'domain-hosting-support',
    heroEyebrow: 'Domain, Hosting & Digital Support',
    heroTitle: 'Domains, fast SSL hosting, and dependable tech support under one roof',
    heroSubtitle:
      'Never worry about DNS mistakes, SSL warnings, business email setup, or missed domain renewals. We handle every technical detail while keeping full ownership in your name.',
    trustNote: 'Every domain, hosting subscription, and email account stays registered in your name.',
    imageDescription: 'Secure server stack with SSL lock, custom domain badge, and uptime protection.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Rock-Solid Foundations Without Technical Headaches',
    offerings: [
      {
        id: 'domain-dns',
        title: 'Domain registration, DNS & renewals',
        description:
          'We help pick and register your ideal domain, configure clean DNS records, and track upcoming renewals so your website never drops offline.',
        includes: [
          'Domain setup & DNS records',
          'Renewal tracking & reminders',
          'Registrar account ownership',
          'Subdomain configuration',
        ],
      },
      {
        id: 'cloud-hosting-ssl',
        title: 'High-speed hosting & SSL security',
        description:
          'We deploy your site on reliable, fast hosting with HTTPS SSL protection enabled from day one and smooth zero-downtime migrations when upgrading.',
        includes: [
          'Fast cloud hosting setup',
          'Automatic SSL certificates',
          'Safe host migrations',
          'Uptime health checks',
        ],
      },
      {
        id: 'business-email-support',
        title: 'Business email & ongoing assistance',
        description:
          'Build instant trust with professional email addresses (you@yourbusiness.com) configured cleanly alongside direct support whenever questions arise.',
        includes: [
          'Custom domain email setup',
          'SPF, DKIM & DMARC records',
          'Mobile email guidance',
          'Direct WhatsApp tech help',
        ],
      },
    ],
    pillarsEyebrow: 'Built for Reliability',
    pillarsTitle: 'Fast, Secure, and Always Accountable',
    pillarsSubtitle: 'One dependable partner who answers quickly instead of making you chase tickets.',
    pillars: [
      {
        title: '100% Ownership',
        description:
          'You hold legal ownership and full login access to your domain and hosting accounts.',
      },
      {
        title: 'Zero Renewal Surprises',
        description:
          'Proactive reminders prevent accidental domain or SSL expiration.',
      },
      {
        title: 'Plain-Language Help',
        description:
          'We explain issues clearly and resolve technical snags without confusing jargon.',
      },
    ],
    approachEyebrow: 'Setup Flow',
    approachTitle: 'Configured Cleanly From Day One',
    approachIntro: 'Fast turnaround with clean documentation of your digital assets.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Audit Accounts',
        description: 'We review existing domains, DNS, hosting, and email setups safely.',
      },
      {
        step: 'Step 2',
        title: 'Configure & Secure',
        description: 'We set up hosting, SSL, DNS, and email authentication records cleanly.',
      },
      {
        step: 'Step 3',
        title: 'Verify Delivery',
        description: 'We test HTTPS loading, site speed, redirects, and inbox deliverability.',
      },
      {
        step: 'Step 4',
        title: 'Handover & Support',
        description: 'You get organized ownership details backed by ongoing human support.',
      },
    ],
    approachClosing: 'Need help moving your domain, hosting, or business email without downtime?',
  },

  'whatsapp-lead-routing': {
    serviceId: 'whatsapp-lead-routing',
    heroEyebrow: 'WhatsApp Business & Lead Routing',
    heroTitle: 'Turn every website click into an instant, organized conversation',
    heroSubtitle:
      'We set up WhatsApp Business, pre-filled inquiry buttons, and smart form routing so every customer message reaches your team within seconds—with full context.',
    imageDescription: 'Smart WhatsApp chat flow routing website and ad leads instantly to a business phone and sheet.',
    whatWeDoEyebrow: 'What You Get',
    whatWeDoTitle: 'Faster Replies and Zero Missed Inquiries',
    offerings: [
      {
        id: 'whatsapp-business-setup',
        title: 'WhatsApp Business profile & replies',
        description:
          'Make a sharp impression with a complete business profile, catalog items, operating hours, greeting messages, and quick-reply templates.',
        includes: [
          'Verified-ready business profile',
          'Product or service catalog',
          'Greeting & away messages',
          'Saved quick-reply scripts',
        ],
      },
      {
        id: 'contextual-triggers',
        title: 'One-tap buttons with smart context',
        description:
          'Every service, product, or ad landing page launches WhatsApp with a pre-filled message showing exactly what the customer is asking about.',
        includes: [
          'Floating & inline chat buttons',
          'Service-specific pre-filled text',
          'Mobile-friendly tap targets',
          'Click-to-call pairing',
        ],
      },
      {
        id: 'lead-routing-tracking',
        title: 'Instant form & lead routing',
        description:
          'Route website and ad-form submissions straight to WhatsApp, email, or an organized Google Sheet so your team can follow up fast and track sources.',
        includes: [
          'Form-to-WhatsApp routing',
          'Auto-saved Google Sheet log',
          'Instant email notifications',
          'Source & campaign tags',
        ],
      },
    ],
    pillarsEyebrow: 'Speed Wins Deals',
    pillarsTitle: 'Reply First Before Prospects Move On',
    pillarsSubtitle: 'Businesses that respond in minutes consistently close more inquiries than those replying a day later.',
    pillars: [
      {
        title: 'Effortless for Customers',
        description:
          'Visitors reach you on the app they already use every day without filling long forms.',
      },
      {
        title: 'Context Included',
        description:
          'Pre-filled messages tell your team which service, project, or package caught their eye.',
      },
      {
        title: 'Organized Follow-Up',
        description:
          'Every inquiry is logged cleanly so nothing gets buried in inbox threads or chats.',
      },
    ],
    approachEyebrow: 'Setup Steps',
    approachTitle: 'Live and Tested in Days',
    approachIntro: 'Practical workflows designed around how your team actually answers inquiries.',
    approachSteps: [
      {
        step: 'Step 1',
        title: 'Map Lead Flow',
        description: 'We identify who receives inquiries and what details your team needs upfront.',
      },
      {
        step: 'Step 2',
        title: 'Configure WhatsApp',
        description: 'We set up your profile, catalog, greeting messages, and quick replies.',
      },
      {
        step: 'Step 3',
        title: 'Connect Website & Forms',
        description: 'We wire pre-filled chat triggers, forms, email alerts, and sheet logging.',
      },
      {
        step: 'Step 4',
        title: 'End-to-End Test',
        description: 'We submit real test inquiries from mobile and desktop to verify instant delivery.',
      },
    ],
    approachClosing: 'Want every website and ad lead landing straight on your team’s phone?',
  },
};
