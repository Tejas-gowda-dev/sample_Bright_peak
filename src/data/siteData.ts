export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/industries'
  | '/work'
  | '/book-a-call'
  | '/privacy'
  | '/404';
export type NavTarget = RoutePath | '#quick-inquiry';

export interface NavItem {
  label: string;
  path: RoutePath;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  headline: string;
  summary: string;
  description: string;
  deliverables: string[];
  expandedDetails: {
    whoItIsFor: string;
    timeline: string;
    keyOutcome: string;
    includedModules: string[];
  };
  note?: string;
  image?: string;
  imageDescription: string;
  engagementFormat: string;
  featured?: boolean;
}

export interface DifferentiatorItem {
  index: string;
  title: string;
  detail: string;
  standard: string;
}

export type CapabilityCategory =
  | 'All'
  | 'Websites'
  | 'SEO'
  | 'Paid Ads'
  | 'Cloud & Support';

export interface CapabilityPreview {
  id: string;
  index: string;
  title: string;
  category: Exclude<CapabilityCategory, 'All'>;
  scopeLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  architectureOverview: string;
  deliverables: string[];
  stack: string[];
  relatedService: string;
}

export interface ProcessPhase {
  step: string;
  title: string;
  artifactLabel: string;
  summary: string;
  outputs: string[];
}

export interface TechGroup {
  category: string;
  focus: string;
  technologies: { name: string; role: string }[];
}

export interface IndustryItem {
  id: string;
  name: string;
  covers?: string;
  headline: string;
  challenge: string;
  solution: string;
  overview: string;
  solutions: string[];
  note?: string;
  image?: string;
  imageDescription: string;
  typicalStack: string;
  liveMetricLabel: string;
  liveMetricValue: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'BrightPeak',
  fullTitle: 'BrightPeak – Web & Digital Solutions',
  tagline: 'Reach Your Digital Peak.',
  footerSubcopy:
    'One accountable partner for Website Development, UI/UX Design, eCommerce Solutions, and SEO & Digital Marketing—with 100% client ownership and direct WhatsApp lead capture.',
  email: 'hello@brightpeak.co.in',
  phoneDisplay: '+91 81974 65016',
  phoneHref: 'tel:+918197465016',
  whatsappNumber: '918197465016',
  whatsappDisplay: 'Direct WhatsApp Desk',
  address: '98/2, 12th Main Rd, JC Nagar, Kurubarahalli, Kamala Nagar, Bengaluru, Karnataka 560086',
  studioImage: '/assets/images/studio_architecture_1796412667790.webp',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Work', path: '/work' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-development',
    index: '01.',
    title: 'Website Design & Development',
    headline: 'Custom mobile-first websites designed to earn trust and convert visitors into inquiries.',
    summary:
      'Tailored business websites engineered from scratch with crisp UI/UX, fast mobile loading, and simple inquiry paths that turn browsers into real customers.',
    description:
      'We design and build fast, trustworthy websites aligned with your brand—never bloated templates—so customers understand what you offer immediately and reach out without friction.',
    deliverables: [
      'Custom responsive UI/UX tailored to your brand colors and typography',
      'Fast, mobile-first development across phones, tablets, and desktops',
      'Click-to-call, WhatsApp chat, and smart inquiry form integration',
      'On-page SEO structure, SSL security & 100% ownership of your site',
    ],
    expandedDetails: {
      whoItIsFor:
        'Growing businesses launching a new website or replacing an outdated brochure site that fails to win inquiries.',
      timeline: '1–2 weeks for 5–7 page business sites · 3–4 weeks for custom web platforms',
      keyOutcome:
        'A modern, fast-loading digital presence that builds instant credibility and converts mobile visitors into leads.',
      includedModules: [
        'Sitemap, Brand Direction & Page Layouts',
        'Mobile-First Engineering & Speed Tuning',
        'Google Maps, Forms & WhatsApp Integration',
        'Full Code, Domain & Asset Ownership',
      ],
    },
    image: '/assets/aistudio/website_design_development.webp',
    imageDescription: 'Desktop browser and mobile device displaying a clean custom business website.',
    engagementFormat: 'Custom Design & Build · Mobile-First Speed · Full Ownership',
    featured: true,
  },
  {
    id: 'website-redesign',
    index: '02.',
    title: 'Website Redesign',
    headline: 'Transform an outdated, slow website into a modern, lead-generating growth asset.',
    summary:
      'Visual modernization, mobile UX fixes, speed optimization, and clearer messaging while preserving your existing Google rankings and customer URLs.',
    description:
      'If your current website looks dated, loads slowly on phones, or fails to bring inquiries, we overhaul the design, structure, and performance so visitors stay longer and contact you easily.',
    deliverables: [
      'UX & speed audit pinpointing why current visitors bounce',
      'Modern mobile-first redesign aligned with your brand identity',
      'Clean content restructuring with sharper headlines and clear calls to action',
      'Safe URL redirects & SEO preservation so rankings stay protected',
    ],
    expandedDetails: {
      whoItIsFor:
        'Established businesses whose existing website feels outdated, hard to navigate on mobile, or weak at generating leads.',
      timeline: '1–3 weeks depending on existing page count and content updates',
      keyOutcome:
        'Higher visitor trust, dramatically faster page loads, and a measurable lift in inquiry conversion without losing search traffic.',
      includedModules: [
        'Before/After Conversion & Mobile Audit',
        'Refreshed Layout & Brand Typography',
        '301 Redirect & Search Equity Protection',
        'Pre-Launch Multi-Device Quality Checks',
      ],
    },
    image: '/assets/aistudio/website_redesign.webp',
    imageDescription: 'Side-by-side transformation from a cluttered legacy layout to a sharp modern website.',
    engagementFormat: 'Modern Overhaul · SEO Preservation · Faster Mobile UX',
    featured: true,
  },
  {
    id: 'ecommerce-solutions',
    index: '03.',
    title: 'E-Commerce Solutions',
    headline: 'High-speed online stores built for effortless shopping and repeat sales.',
    summary:
      'Conversion-focused storefronts with fast product browsing, secure UPI and card checkout, order tracking, and simple inventory control.',
    description:
      'We build fast, mobile-first online stores that make browsing, choosing variants, and completing payment effortless on any smartphone—helping your brand sell around the clock.',
    deliverables: [
      'Custom storefront, collection & high-converting product pages',
      'Secure UPI, card, wallet & net-banking checkout integration',
      'Easy product, variant, pricing & inventory management setup',
      'Product-level SEO, WhatsApp order alerts & shipping workflow setup',
    ],
    expandedDetails: {
      whoItIsFor:
        'D2C brands, retail shops, and product businesses ready to sell directly online without slow checkouts or platform friction.',
      timeline: '3–4 weeks from catalog structure and payment integration to live launch',
      keyOutcome:
        'Smooth mobile shopping journeys, fewer abandoned carts, and a store built to scale with paid and organic traffic.',
      includedModules: [
        'Catalog, Search & Smart Filter UX',
        'Payment Gateway & Shipping Integration',
        'Abandoned Cart & WhatsApp Order Alerts',
        'Analytics & Conversion Funnel Tracking',
      ],
    },
    note: 'Built for direct ownership—you keep full control of your store, customer list, and payment gateway accounts.',
    image: '/assets/aistudio/ecommerce_solutions.webp',
    imageDescription: 'Modern e-commerce storefront showcasing product cards and fast mobile checkout.',
    engagementFormat: 'Online Store Build · UPI & Card Checkout · Conversion UX',
    featured: true,
  },
  {
    id: 'website-maintenance',
    index: '04.',
    title: 'Website Maintenance',
    headline: 'Keep your website fast, secure, up to date, and running without downtime.',
    summary:
      'Routine security patches, regular backups, uptime checks, broken-link fixes, and quick content updates handled proactively by one reliable team.',
    description:
      'Websites need regular care to stay reliable and secure. We handle updates, backups, speed checks, and day-to-day edits so your site keeps working smoothly while you focus on running your business.',
    deliverables: [
      'Routine CMS, plugin, framework & security updates',
      'Automated off-site backups and quick disaster recovery',
      'Uptime monitoring, broken link checks & form testing',
      'Ongoing text, banner, image & offer updates via WhatsApp',
    ],
    expandedDetails: {
      whoItIsFor:
        'Business owners who want peace of mind knowing a dependable team keeps their live site protected, updated, and error-free.',
      timeline: 'Ongoing monthly care with fast same-day or next-day content updates',
      keyOutcome:
        'Zero surprise outages, faster response to issues, and a website that always reflects your latest offers and services.',
      includedModules: [
        'Scheduled Backups & Restore Safety',
        'Security Patching & Malware Scans',
        'Speed & Core Web Vitals Checkups',
        'Direct WhatsApp Update Requests',
      ],
    },
    image: '/assets/aistudio/website_maintenance.webp',
    imageDescription: 'Website health dashboard showing security checks, uptime monitoring, and routine updates.',
    engagementFormat: 'Proactive Care · Backups & Security · Quick Content Edits',
    featured: true,
  },
  {
    id: 'seo',
    index: '05.',
    title: 'Search Engine Optimization (SEO)',
    headline: 'Get found first on Google when nearby and high-intent customers search.',
    summary:
      'Technical SEO, on-page keyword optimization, Google Business Profile tuning, and Local Map Pack visibility built for steady organic inquiries.',
    description:
      'We optimize your website structure, content, and local Google presence so real customers actively searching for your services find your business ahead of competitors—month after month.',
    deliverables: [
      'Technical SEO audits, page speed fixes & Schema.org structured data',
      'Keyword research, service-page optimization & metadata cleanup',
      'Google Business Profile & Local Map Pack ("near me") optimization',
      'Clear monthly ranking, traffic & inquiry progress summaries',
    ],
    expandedDetails: {
      whoItIsFor:
        'Local and growing businesses ready to earn consistent, high-intent leads from Google Search without relying solely on ads.',
      timeline: 'Foundations fixed in weeks 1–2 · Organic visibility compounding over 3–6 months',
      keyOutcome:
        'Higher search rankings for revenue-driving keywords, stronger local map calls, and lower long-term cost per lead.',
      includedModules: [
        'Keyword & Competitor Gap Research',
        'On-Page & Local Landing Optimization',
        'Google Search Console & Analytics Setup',
        'Plain-Language Monthly Growth Reports',
      ],
    },
    image: '/assets/aistudio/search_engine_optimization_seo.webp',
    imageDescription: 'Google search results and local map pin highlighting top-ranked business visibility.',
    engagementFormat: 'Technical & Local SEO · Map Pack Visibility · Organic Leads',
    featured: true,
  },
  {
    id: 'google-meta-ads',
    index: '06.',
    title: 'Google Ads & Meta Ads (Performance Marketing)',
    headline: 'Targeted ad campaigns built around qualified calls, WhatsApp chats, and real sales.',
    summary:
      'High-intent Google Search ads and scroll-stopping Instagram & Facebook campaigns tracked end-to-end to real inquiries and return on spend.',
    description:
      'We plan, launch, and optimize focused Google and Meta campaigns aimed at the exact audiences ready to buy—eliminating wasted ad spend with clear conversion tracking and regular optimization.',
    deliverables: [
      'Campaign strategy, keyword targeting & local audience segmentation',
      'Ad copywriting, visual creative direction & dedicated landing pages',
      'Conversion tracking for calls, WhatsApp clicks, forms & purchases',
      'Weekly bid optimization, budget pacing & honest performance reporting',
    ],
    expandedDetails: {
      whoItIsFor:
        'Businesses looking to generate steady daily inquiries, appointments, site visits, or online orders with measurable ROI.',
      timeline: 'Campaign setup & tracking live within 5–7 days · Ongoing weekly tuning',
      keyOutcome:
        'Consistent qualified lead flow backed by transparent cost-per-lead tracking inside your own ad accounts.',
      includedModules: [
        'Google Search & Local Intent Campaigns',
        'Meta (Instagram & Facebook) Lead Ads',
        'Pixel, GA4 & Conversion Event Setup',
        '100% Client-Owned Ad Accounts',
      ],
    },
    note: 'Your ad spend goes directly to Google and Meta from your own accounts, completely separate from our management fee.',
    image: '/assets/aistudio/google_ads_meta_ads.webp',
    imageDescription: 'Campaign dashboard tracking Google Search and Instagram ad conversions and cost per lead.',
    engagementFormat: 'Google Search & Meta Ads · Lead Tracking · ROI Focus',
    featured: true,
  },
  {
    id: 'domain-hosting-support',
    index: '07.',
    title: 'Domain, Hosting & Ongoing Digital Support',
    headline: 'Reliable domains, fast SSL hosting, business email, and worry-free tech support.',
    summary:
      'Complete setup and management of your domain name, high-speed cloud hosting, SSL certificates, DNS records, and professional business emails.',
    description:
      'Stop juggling confusing registrar logins and unexpected renewal expirations. We configure fast, secure hosting and handle every DNS, SSL, and email detail while keeping full ownership in your name.',
    deliverables: [
      'Domain registration, DNS setup & timely renewal reminders',
      'Fast, secure cloud hosting configuration with HTTPS SSL certificates',
      'Professional business email setup (you@yourdomain.com)',
      'Migration support, uptime protection & direct human assistance',
    ],
    expandedDetails: {
      whoItIsFor:
        'Businesses that want dependable, hassle-free infrastructure and a single point of contact whenever technical questions arise.',
      timeline: 'Setup or seamless migration completed within 24–72 hours',
      keyOutcome:
        'Fast server response, valid SSL protection, uninterrupted email delivery, and zero risk of accidental domain expiry.',
      includedModules: [
        'Domain, DNS & Renewal Management',
        'High-Speed Cloud Hosting & SSL',
        'Custom Domain Email Configuration',
        'Full Ownership in Client’s Name',
      ],
    },
    image: '/assets/aistudio/domain_hosting_digital_support.webp',
    imageDescription: 'Secure server stack with SSL lock, custom domain badge, and uptime protection.',
    engagementFormat: 'Domain & DNS · Fast SSL Hosting · Business Email Support',
    featured: true,
  },
  {
    id: 'whatsapp-lead-routing',
    index: '08.',
    title: 'WhatsApp Business & Lead Routing Setup',
    headline: 'Capture every website inquiry instantly and route leads directly to your team.',
    summary:
      'One-tap WhatsApp chat flows, pre-filled inquiry messages, automated welcome replies, and instant lead forwarding so no prospect slips through the cracks.',
    description:
      'Most customers prefer a quick WhatsApp message over waiting on email. We configure WhatsApp Business, smart website forms, and instant lead routing so inquiries reach the right person in seconds.',
    deliverables: [
      'WhatsApp Business profile, catalog, greeting & quick-reply setup',
      'One-tap website WhatsApp buttons with context-rich pre-filled messages',
      'Smart inquiry forms routed straight to WhatsApp, email, or Google Sheets',
      'Click-to-call tracking & response workflow setup for your sales team',
    ],
    expandedDetails: {
      whoItIsFor:
        'Service businesses, clinics, real estate teams, salons, and retailers who close deals through fast phone and WhatsApp follow-ups.',
      timeline: 'Complete setup and end-to-end lead testing within 3–5 business days',
      keyOutcome:
        'Faster response times, cleaner lead details, and higher conversion from website clicks and ad campaigns into real bookings.',
      includedModules: [
        'WhatsApp Business Profile & Quick Replies',
        'Pre-Filled Page & Service Triggers',
        'Form-to-Sheet / Email / WhatsApp Routing',
        'Lead Source & Click Attribution Setup',
      ],
    },
    image: '/assets/aistudio/whatsapp_business_lead_routing.webp',
    imageDescription: 'Smart WhatsApp chat flow routing website and ad leads instantly to a business phone and sheet.',
    engagementFormat: 'WhatsApp Business · Instant Alerts · Zero Missed Leads',
    featured: true,
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    index: '01.',
    title: 'End-to-End Execution Under One Roof',
    detail:
      'Stop juggling disconnected vendors for design, engineering, eCommerce, and marketing. BrightPeak delivers every layer as one unified, accountable growth system.',
    standard: 'Web + UI/UX + eCommerce + SEO & Marketing in one team',
  },
  {
    index: '02.',
    title: '100% Client Ownership From Day One',
    detail:
      'Your domain name, website code, Google Analytics, and Google/Meta ad accounts are registered in your name and belong completely to your business—never held hostage.',
    standard: 'Full ownership of domain, code & ad accounts',
  },
  {
    index: '03.',
    title: 'Built for Mobile Speed & Thumb Navigation',
    detail:
      'Over 80% of local buyers browse on smartphones. Every layout, image, call trigger, and WhatsApp flow is engineered mobile-first for sub-second loading.',
    standard: '95+ Mobile PageSpeed & thumb-first UX',
  },
  {
    index: '04.',
    title: 'Direct WhatsApp & Call Lead Focus',
    detail:
      'Instead of burying visitors in 10-field contact forms that kill conversions, we use one-tap WhatsApp and click-to-call flows that put qualified buyers straight on your phone.',
    standard: '3-tap WhatsApp inquiry & call tracking',
  },
];

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  'All',
  'Websites',
  'SEO',
  'Paid Ads',
  'Cloud & Support',
];

export const CAPABILITY_PREVIEWS: CapabilityPreview[] = [
  {
    id: 'active-sales-asset-web',
    index: '01',
    title: 'High-Performance Corporate Platform & Lead Engine',
    category: 'Websites',
    scopeLabel: 'Website Development · Flagship Architecture',
    summary:
      'A sub-second, mobile-first business platform engineered to establish instant authority and convert smartphone and desktop visitors into direct inquiries.',
    image: '/assets/images/preview_web_platform_1796412668442.webp',
    imageAlt: 'Laptop and phone displaying a clean modern web platform built by BrightPeak',
    architectureOverview:
      'Demonstrates how BrightPeak engineers custom mobile-first websites with 99/100 PageSpeed scores, clean semantic architecture, and direct WhatsApp lead routing.',
    deliverables: [
      'Custom responsive frontend & conversion-focused architecture',
      'One-tap WhatsApp & click-to-call inquiry routing',
      'Technical SEO & Schema.org structured foundations',
      '100% source code & repository ownership handover',
    ],
    stack: ['React & TypeScript', 'Mobile-First Speed', 'WhatsApp Lead Flow', '100% Ownership'],
    relatedService: 'Website Development',
  },
  {
    id: 'interactive-ui-ux-system',
    index: '02',
    title: 'Bespoke Design System & Interactive Product UI',
    category: 'Cloud & Support',
    scopeLabel: 'UI/UX Design · Design System & Prototyping',
    summary:
      'A modular Figma design language, interactive user flows, and responsive component library crafted for visual clarity and effortless navigation.',
    image: '/assets/images/preview_design_system_1796412670736.webp',
    imageAlt: 'Clean digital design system and interface component library preview',
    architectureOverview:
      'Demonstrates how BrightPeak transforms complex offerings into intuitive, high-trust digital interfaces validated through clickable prototypes before engineering.',
    deliverables: [
      'Information architecture & interactive wireframe blueprints',
      'High-fidelity desktop & mobile Figma component library',
      'Accessible typography, spacing & color token standards',
      'Motion choreography & developer-ready handoff specs',
    ],
    stack: ['Figma Systems', 'Interactive Prototypes', 'Conversion UX', 'WCAG AA'],
    relatedService: 'UI/UX Design',
  },
  {
    id: 'conversion-ecommerce-storefront',
    index: '03',
    title: 'Direct-to-Consumer eCommerce Storefront & Checkout',
    category: 'Paid Ads',
    scopeLabel: 'eCommerce Solutions · Online Storefront',
    summary:
      'An editorial online store engineered for instant catalog filtering, seamless UPI and card checkout, and automated WhatsApp order notifications.',
    image: '/assets/images/preview_commerce_editorial_1796412669050.webp',
    imageAlt: 'Modern editorial eCommerce storefront on desktop and mobile',
    architectureOverview:
      'Demonstrates how BrightPeak pairs fast mobile merchandising with frictionless checkout flows and conversion tracking to turn product discovery into repeat orders.',
    deliverables: [
      'Fast product catalog with live search & variant filtering',
      'One-tap UPI, card & net-banking payment integration',
      'Automated order tracking & WhatsApp cart recovery',
      'End-to-end checkout analytics & revenue attribution',
    ],
    stack: ['eCommerce UX', 'UPI Checkout', 'Catalog Speed', 'Conversion Tracking'],
    relatedService: 'eCommerce Solutions',
  },
  {
    id: 'local-seo-digital-growth',
    index: '04',
    title: 'Technical SEO, Local Maps & Performance Ad Funnel',
    category: 'SEO',
    scopeLabel: 'SEO and Digital Marketing · Growth Engine',
    summary:
      'City and industry search architecture combined with Google Business Profile dominance and ROI-tracked Google and Meta acquisition campaigns.',
    image: '/assets/images/preview_spatial_3d_1796412668867.webp',
    imageAlt: 'Digital growth dashboard showing rising search rankings and campaign performance',
    architectureOverview:
      'Demonstrates how BrightPeak aligns on-page SEO, local map rankings, and client-owned ad campaigns to deliver immediate leads today and compounding organic traffic tomorrow.',
    deliverables: [
      'High-intent city & industry keyword search mapping',
      'Google Business Profile & Top-3 Local Map Pack tuning',
      'Google Search & Meta ad creatives with pixel attribution',
      'Plain-language monthly ranking, CPL & ROAS reporting',
    ],
    stack: ['Technical SEO', 'Local Map Pack', 'Google & Meta Ads', 'ROAS Tracking'],
    relatedService: 'SEO and Digital Marketing',
  },
];

// Exact 5-Step Web Development Process requested by user
export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Meet & Plan — Define Project Requirements',
    artifactLabel: 'Project Scope & Page Plan',
    summary:
      'We understand your business goals, target audience, and finalize your pages, features, timeline, and budget.',
    outputs: [
      'Finalized page list and core features',
      'Clear project timeline and transparent budget',
      'Business goals and audience aligned',
    ],
  },
  {
    step: '02',
    title: 'Design — Define Brand Colors & Typefaces',
    artifactLabel: 'Brand Style & Layout Direction',
    summary:
      'We align your brand colors, fonts, and layout so your website looks clean, modern, and trustworthy before coding begins.',
    outputs: [
      'Aligned brand color palette and typography pairing',
      'Clean desktop and mobile page layout',
      'Design direction approved before coding begins',
    ],
  },
  {
    step: '03',
    title: 'Development — Software Installation & Coding',
    artifactLabel: 'Responsive Website & Integrations',
    summary:
      'We build your responsive pages, add inquiry forms, WhatsApp/call buttons, Google Maps, and core SEO structure.',
    outputs: [
      'Responsive pages built with clean, modern code',
      'Inquiry forms, WhatsApp/call buttons, and Google Maps',
      'Core SEO structure and fast asset optimization',
    ],
  },
  {
    step: '04',
    title: 'Pre-Launch — Multi-Browser & Device Testing',
    artifactLabel: 'Device & Browser QA Checklist',
    summary:
      'We test every page, button, and form across mobile phones, tablets, laptops, and major browsers for a smooth experience.',
    outputs: [
      'Tested across phones, tablets, and laptops',
      'Verified across Chrome, Safari, and Edge browsers',
      'Speed, layout alignment, and link accuracy confirmed',
    ],
  },
  {
    step: '05',
    title: 'Launch — Ongoing Support Begins',
    artifactLabel: 'Live Domain & Support Plan',
    summary:
      'Your site goes live with secure hosting and SSL—backed by ongoing domain renewals, updates, and digital support.',
    outputs: [
      'Live domain with secure hosting and SSL protection',
      'Domain renewals, hosting management, and updates',
      'Ongoing digital support as your business grows',
    ],
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    category: 'Website Design & Development',
    focus: 'Mobile-first websites engineered for instant trust, sub-second speed, and direct WhatsApp/call inquiries.',
    technologies: [
      { name: 'Custom Figma UI/UX', role: 'Tailored brand layouts designed around buyer trust and clarity' },
      { name: 'Mobile-First Speed', role: '95+ PageSpeed optimization for fast loading on mobile networks' },
      { name: 'WhatsApp & Call Flows', role: 'One-tap inquiry capture that converts visitors while they are on your site' },
      { name: '100% Code Ownership', role: 'Complete repository, domain, and asset ownership in your business name' },
    ],
  },
  {
    category: 'Search Engine Optimization (SEO)',
    focus: 'Rank first when customers search for your services in your city on Google Search and Google Maps.',
    technologies: [
      { name: 'City & Industry Keywords', role: 'Targeting high-intent searches from buyers ready to hire or visit' },
      { name: 'Google Business Profile', role: 'Top-3 Local Map Pack optimization, reviews, and location authority' },
      { name: 'Technical & Schema SEO', role: 'Clean semantic markup, JSON-LD structured data, and crawl optimization' },
      { name: 'Search Console Tracking', role: 'Transparent monthly ranking and organic inquiry reports' },
    ],
  },
  {
    category: 'Google Ads & Meta Ads',
    focus: 'Immediate lead generation with 100% client-owned ad accounts and full conversion attribution.',
    technologies: [
      { name: 'Google Search Ads', role: 'Capture high-intent buyers actively searching for your offer today' },
      { name: 'Meta (IG & FB) Ads', role: 'High-converting visual creatives, reels, and retargeting funnels' },
      { name: 'Conversion Attribution', role: 'Track every phone call, WhatsApp tap, and form lead back to the exact ad' },
      { name: 'Direct Platform Billing', role: 'You pay Google and Meta directly—zero hidden ad spend markups' },
    ],
  },
  {
    category: 'Domain, Hosting & Digital Support',
    focus: 'Worry-free post-launch reliability—domain renewals, cloud hosting, SSL security, and priority updates.',
    technologies: [
      { name: 'Domain & DNS Protection', role: 'Registered in your name with proactive renewal management' },
      { name: 'Edge Cloud Hosting & SSL', role: '99.98% uptime, active HTTPS encryption, and automated daily backups' },
      { name: 'Priority Content Updates', role: 'Fast turnaround on new offers, banners, pricing, or page additions' },
      { name: 'Monthly Health Audits', role: 'Continuous speed, security patching, and broken-link monitoring' },
    ],
  },
];

// 14 Target Verticals with Who This Covers, Challenge, How Brightpeak Helps, and What We Deliver
export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'business',
    name: 'Business & Corporate',
    covers:
      'B2B companies, consultants, manufacturers, logistics, service firms, and local enterprises.',
    headline: 'Build Instant Credibility & Win Higher-Value Clients.',
    challenge:
      'When corporate buyers or partners check your company online, an outdated website—or having only a social media page—makes your business look small and costs you serious inquiries.',
    solution:
      'We design authoritative, clean corporate websites paired with Google Search visibility and direct inquiry routing so decision-makers trust your brand from the first click.',
    overview:
      'B2B companies, consultants, manufacturers, logistics, service firms, and local enterprises.',
    solutions: [
      'Custom multi-page corporate UI/UX',
      'Service breakdowns, company profile & project case studies',
      'Direct WhatsApp, click-to-call & email lead capture',
      'Technical & Local SEO for high-intent B2B searches',
      'Domain, SSL hosting & ongoing digital support',
    ],
    image: '/assets/aistudio/business_corporate.webp',
    imageDescription: 'Corporate web portal with service blueprints, credential showcase, and instant consultation booking.',
    typicalStack: 'Corporate Web · B2B SEO · Google Search Ads · Managed Hosting',
    liveMetricLabel: 'Qualified B2B Inquiries',
    liveMetricValue: '+3.4x Conversion Lift',
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Construction',
    covers:
      'Property developers, layout promoters, real estate agencies, architects, and interior design studios.',
    headline: 'Showcase Projects Clearly & Capture Qualified Site-Visit Leads.',
    challenge:
      "Property buyers judge a project's trustworthiness within seconds. Slow-loading galleries, hard-to-find floor plans, and unorganized ad leads cause serious buyers to move on.",
    solution:
      'We create visual-first real estate websites with clear project specifications, location maps, and high-converting Meta & Google lead campaigns that fill your sales pipeline.',
    overview:
      'Property developers, layout promoters, real estate agencies, architects, and interior design studios.',
    solutions: [
      'Dedicated project showcase & amenity pages',
      'Downloadable brochure & floor-plan lead forms',
      'Interactive Google Maps location & connectivity highlights',
      'Instant WhatsApp & call booking for site visits',
      'Targeted Google Search & Meta (Facebook/Instagram) property ads',
    ],
    image: '/assets/aistudio/real_estate_construction.webp',
    imageDescription: 'Real estate project showcase with interactive unit filter, map pin, and one-tap site visit booking.',
    typicalStack: 'Project Microsites · Property Filters · Meta & Google Lead Ads',
    liveMetricLabel: 'Booked Site Visits',
    liveMetricValue: '-42% Cost Per Lead',
  },
  {
    id: 'sports',
    name: 'Sports Academies, Clubs & Venues',
    covers:
      'Coaching academies, sports clubs, turf/arena venues, fitness studios, and tournament organizers.',
    headline: 'Increase Athlete Registrations, Fill Courts & Grow Your Sports Brand.',
    challenge:
      "Great coaching and facilities aren't enough if parents, players, and sponsors struggle to find you on Google or have to go through messy manual WhatsApp registrations.",
    solution:
      'We connect local search visibility, clear programme showcases, and streamlined trial/registration pages into one smooth system that turns interest into active members.',
    overview:
      'Coaching academies, sports clubs, turf/arena venues, fitness studios, and tournament organizers.',
    solutions: [
      'Academy, club & tournament landing pages',
      'Online trial booking, camp & membership inquiry forms',
      'Turf/venue slot inquiry & Google Maps integration',
      'Local SEO for parents and athletes searching nearby',
      'Seasonal admission & event campaigns on Meta Ads',
    ],
    image: '/assets/aistudio/sports_academies_clubs_venues.webp',
    imageDescription: 'Sports academy portal with live turf slot selector, coaching batches, and trial registration.',
    typicalStack: 'Academy Portal · Slot Booking · Local SEO & Meta Reels Ads',
    liveMetricLabel: 'Trial & Slot Bookings',
    liveMetricValue: '+210% Local Signups',
  },
  {
    id: 'healthcare',
    name: 'Healthcare, Clinics & Wellness',
    covers:
      'Multi-specialty clinics, dental & skin clinics, diagnostic centers, physiotherapists, and wellness centers.',
    headline: 'Earn Patient Trust Online & Make Appointment Booking Effortless.',
    challenge:
      'Patients search Google before choosing a doctor or clinic. Hard-to-use mobile pages, missing doctor credentials, and complicated contact steps send patients to competing clinics.',
    solution:
      'We design calm, reassuring, mobile-first healthcare websites backed by strong Local SEO so nearby patients find your clinic first and book in seconds.',
    overview:
      'Multi-specialty clinics, dental & skin clinics, diagnostic centers, physiotherapists, and wellness centers.',
    solutions: [
      'Clean doctor profile, department & treatment pages',
      'One-tap WhatsApp & phone appointment scheduling',
      'Google Maps directions & Google Business Profile optimization',
      'Local SEO for condition and "clinic near me" searches',
      'Fast, secure HTTPS hosting with reliable uptime',
    ],
    note: 'We write clear, factual information about your doctors and treatments without exaggerated medical claims.',
    image: '/assets/aistudio/healthcare_clinics_wellness.webp',
    imageDescription: 'Healthcare clinic interface with specialist credentials, treatment finder, and instant appointment booking.',
    typicalStack: 'Clinic Website · Local Map Pack SEO · Appointment Booking',
    liveMetricLabel: 'Patient Appointments',
    liveMetricValue: '#1 Local Map Pack',
  },
  {
    id: 'food',
    name: 'Food, Restaurants & Cloud Kitchens',
    covers:
      'Restaurants, cafes, cloud kitchens, bakeries, catering services, and packaged food brands.',
    headline: 'Turn Cravings Into Direct Orders, Table Bookings & Catering Leads.',
    challenge:
      'Heavy delivery-app commissions shrink your margins, while clunky PDF menus frustrate mobile diners trying to check dishes, locations, or party catering options.',
    solution:
      'We build appetizing, mobile-first food websites with easy-to-browse menus, direct order/reservation triggers, and hyper-local Instagram & Google ads that bring repeat customers.',
    overview:
      'Restaurants, cafes, cloud kitchens, bakeries, catering services, and packaged food brands.',
    solutions: [
      'Fast, mobile-friendly digital food & catering menus',
      'Direct table reservation & bulk catering inquiry forms',
      'One-tap WhatsApp ordering & Google Maps store locator',
      'Local SEO & Google Business visibility for nearby diners',
      'Hyper-local Instagram & Facebook promo ad campaigns',
    ],
    image: '/assets/aistudio/food_restaurants_cloud_kitchens.webp',
    imageDescription: 'Restaurant mobile menu with signature dishes, table reservation toggle, and direct WhatsApp order cart.',
    typicalStack: 'Visual Mobile Menu · Direct Ordering · Local Maps & IG Ads',
    liveMetricLabel: 'Direct Orders & Tables',
    liveMetricValue: '0% Platform Commission',
  },
  {
    id: 'education',
    name: 'Education, Institutes & Coaching',
    covers:
      'Schools, colleges, coaching centers, skill-training academies, and online course creators.',
    headline: 'Attract More Students & Simplify Admission Inquiries.',
    challenge:
      'Students and parents compare multiple institutes online before inquiring. Unclear course details, slow mobile pages, and delayed follow-ups mean lost admissions every intake season.',
    solution:
      'We build structured, trust-rich institute websites paired with targeted Google and Meta admission campaigns that capture qualified student leads and streamline counseling calls.',
    overview:
      'Schools, colleges, coaching centers, skill-training academies, and online course creators.',
    solutions: [
      'Structured course, batch & syllabus overview pages',
      'Admission, demo-class & scholarship inquiry forms',
      'Student success stories & campus gallery sections',
      'Google Search Ads & Meta lead-gen campaigns for admissions',
      'Local SEO & ongoing seasonal banner updates',
    ],
    image: '/assets/aistudio/education_institutes_coaching.webp',
    imageDescription: 'Education institute portal with course explorer, topper results, and instant admission counselor chat.',
    typicalStack: 'Admissions Portal · Course Pages · Google & Meta Admission Ads',
    liveMetricLabel: 'Admission Inquiries',
    liveMetricValue: '+185% Season Leads',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail Brands',
    covers:
      'D2C brands, clothing & lifestyle stores, electronics, home decor, and specialty product sellers.',
    headline: 'High-Speed Online Stores Built to Turn Browsers Into Buyers.',
    challenge:
      'Slow product pages, confusing mobile navigation, and unoptimized product listings cause shoppers to abandon their carts before completing a purchase.',
    solution:
      'We engineer fast, conversion-focused online stores with smooth payment checkouts, product-level SEO, and Meta retargeting ads that recover lost carts and drive repeat sales.',
    overview:
      'D2C brands, clothing & lifestyle stores, electronics, home decor, and specialty product sellers.',
    solutions: [
      'Custom, mobile-first storefront & product page design',
      'Easy product, variant & inventory management setup',
      'Secure payment gateway & shipping integration',
      'Product & category SEO for organic Google shopping traffic',
      'Meta dynamic product & retargeting ad campaigns',
    ],
    image: '/assets/aistudio/ecommerce_retail_brands.webp',
    imageDescription: 'E-commerce storefront with fast product drawer, one-tap UPI checkout, and live ROAS telemetry.',
    typicalStack: 'E-Commerce Store · UPI Checkout · Meta & Google Shopping Ads',
    liveMetricLabel: 'Checkout Conversion',
    liveMetricValue: '4.8x Tracked ROAS',
  },
  {
    id: 'beauty',
    name: 'Beauty, Salons & Aesthetic Studios',
    covers:
      'Hair & beauty salons, bridal makeup artists, spas, skincare studios, and nail bars.',
    headline: 'Showcase Your Transformation Work & Keep Your Calendar Booked.',
    challenge:
      'In beauty and aesthetics, visual quality sells—yet relying only on Instagram DMs leaves service pricing unclear and leads to missed appointment bookings.',
    solution:
      'We create elegant, editorial-style websites featuring your portfolio, clear service & bridal packages, one-tap WhatsApp booking, and local Instagram ads targeting clients in your area.',
    overview:
      'Hair & beauty salons, bridal makeup artists, spas, skincare studios, and nail bars.',
    solutions: [
      'Visual lookbook & before/after transformation galleries',
      'Categorized service, grooming & bridal package menus',
      'Instant WhatsApp & call appointment booking buttons',
      'Local SEO for salon and bridal searches in your city',
      'Targeted Instagram & Facebook local offer campaigns',
    ],
    note: 'We only display before-and-after photos of real clients with their explicit permission.',
    image: '/assets/aistudio/beauty_salons_aesthetic_studios.webp',
    imageDescription: 'Salon & studio booking experience with service menu, stylist lookbook, and instant WhatsApp slot lock.',
    typicalStack: 'Salon Website · Service Menu · Local SEO & Instagram Booking Ads',
    liveMetricLabel: 'Booked Appointments',
    liveMetricValue: '+2.9x Repeat Bookings',
  },
  {
    id: 'travel',
    name: 'Travel, Resorts & Homestays',
    covers: 'Resorts, homestays, boutique villas, and travel operators.',
    headline: 'Room galleries, seasonal package pages, WhatsApp booking inquiries, and Google Maps visibility.',
    challenge:
      'Heavy OTA commissions eat into room margins, while slow photo galleries and confusing rate pages push travelers back to booking aggregators.',
    solution:
      'We craft fast visual stay websites with room highlights, seasonal package pages, direct WhatsApp booking inquiries, and Google Maps visibility so guests book directly with you.',
    overview:
      'Websites for resorts, homestays, villas, and travel operators focused on direct, commission-free bookings.',
    solutions: [
      'Fast photo-rich room galleries & villa highlights',
      'Seasonal package pages & clear tariff details',
      'Direct WhatsApp booking inquiries & call triggers',
      'Google Maps visibility & local destination SEO',
      'Seasonal Instagram & Google Search ad campaigns',
    ],
    image: '/assets/aistudio/travel_resorts_homestays.webp',
    imageDescription: 'Resort and homestay showcase with room gallery, amenities grid, and direct booking bar.',
    typicalStack: 'Hospitality Web · Direct Booking · Destination SEO & Meta Ads',
    liveMetricLabel: 'Direct Room Bookings',
    liveMetricValue: '0% OTA Commission',
  },
  {
    id: 'automotive',
    name: 'Automotive, Dealerships & Detailing Studios',
    covers: 'Dealerships, detailing studios, PPF/ceramic coating centers, and workshops.',
    headline: 'Vehicle/service showcases, ceramic coating/PPF package pages, and local lead ads.',
    challenge:
      'Car owners looking for detailing, ceramic coating, PPF, or dealership stock want transparent packages and real before/after work before trusting their vehicle.',
    solution:
      'We build crisp automotive showcases with vehicle and service highlights, ceramic coating/PPF package pages, Google Maps visibility, and high-intent local lead ads.',
    overview:
      'Websites for dealerships, detailing studios, car washes, and workshops that convert local searches into bookings.',
    solutions: [
      'Vehicle & service showcase pages',
      'Ceramic coating, PPF & detailing package pages',
      'One-tap WhatsApp quote, slot booking & Maps navigation',
      'Local Google Maps visibility & search SEO',
      'Geo-targeted Google & Meta local lead ads',
    ],
    image: '/assets/aistudio/automotive_dealerships_detailing.webp',
    imageDescription: 'Automotive detailing portal with package comparison, gallery preview, and instant booking trigger.',
    typicalStack: 'Package Showcase · Gallery UX · Local Maps & Lead Ads',
    liveMetricLabel: 'Workshop Bookings',
    liveMetricValue: '+2.6x Monthly Inquiries',
  },
  {
    id: 'events',
    name: 'Events, Wedding Planners & Photography Studios',
    covers: 'Event planners, wedding planners, photographers, and creative studios.',
    headline: 'Portfolio galleries, package inquiries, and Instagram lead campaigns.',
    challenge:
      'High-resolution wedding and event galleries often load painfully slowly on phones, losing couples and corporate planners before they check your availability.',
    solution:
      'We build fast, visually striking portfolio galleries paired with simple package inquiries and Instagram lead campaigns so your calendar fills with qualified bookings.',
    overview:
      'Visual portfolio sites for event planners, wedding planners, and photography studios built for instant loading on mobile.',
    solutions: [
      'Fast, mobile-first portfolio galleries',
      'Package inquiry & date-availability forms',
      'One-tap WhatsApp & phone booking links',
      'Local SEO & Google Maps discovery',
      'Targeted Instagram lead campaigns',
    ],
    image: '/assets/aistudio/events_wedding_photography.webp',
    imageDescription: 'Event photography portfolio with fast masonry gallery and date-availability inquiry trigger.',
    typicalStack: 'Fast Galleries · Mobile UX · Date Inquiry & IG Ads',
    liveMetricLabel: 'Date Inquiries',
    liveMetricValue: 'Sub-Second Galleries',
  },
  {
    id: 'gym',
    name: 'Gym & Fitness Centers',
    covers: 'Gyms, CrossFit boxes, yoga & Pilates studios, personal trainers, and fitness clubs.',
    headline: 'Fill Your Gym Floor & Turn Trial Inquiries Into Loyal Members.',
    challenge:
      'Most fitness enthusiasts compare gyms online before stepping inside. If your facility looks outdated online—or makes checking memberships, class timings, and trial passes difficult—they join the competitor down the road.',
    solution:
      'We build energetic, mobile-first fitness websites paired with Local SEO and targeted Instagram/Google ads so people searching nearby discover your gym first and book a free trial in seconds.',
    overview:
      'Gyms, CrossFit boxes, yoga & Pilates studios, personal trainers, and fitness clubs.',
    solutions: [
      'Membership plan, personal training & class schedule pages',
      'One-tap WhatsApp & call booking for free trial passes',
      'Trainer profiles & transformation gallery showcases',
      'Local SEO & Google Maps optimization for "gym near me" searches',
      'Targeted Meta & Google lead-gen ads for new member sign-ups',
    ],
    image: '/assets/aistudio/gym_fitness_centers.webp',
    imageDescription: 'Fitness center site with class timetable, trainer profiles, and instant free-trial pass booking.',
    typicalStack: 'Fitness Web · Class Schedules · Local SEO & Trial Lead Ads',
    liveMetricLabel: 'Free Trial Inquiries',
    liveMetricValue: '+2.8x Member Sign-Ups',
  },
  {
    id: 'local-shops',
    name: 'Shops & Local Businesses',
    covers:
      'Retail stores, hardware & electronics shops, bakeries, boutiques, repair services, and neighborhood businesses.',
    headline: 'Bring Nearby Customers Straight From Google to Your Doorstep.',
    challenge:
      'Today’s shoppers search online before visiting any local shop. Without a clear website and strong Google Maps presence, your store loses daily foot traffic and phone inquiries to nearby competitors who show up first.',
    solution:
      'We give local shops a crisp, trustworthy digital storefront that showcases your products, operating hours, location, and reviews—making it effortless for nearby customers to call, message, or visit.',
    overview:
      'Retail stores, hardware & electronics shops, bakeries, boutiques, repair services, and neighborhood businesses.',
    solutions: [
      'Clean product/service catalog & store overview pages',
      'Direct Google Maps directions, click-to-call & WhatsApp buttons',
      'Local SEO & Google Business Profile optimization',
      'Customer review & trust badge integration',
      'Domain, secure SSL hosting & ongoing digital support',
    ],
    image: '/assets/aistudio/shops_local_businesses.webp',
    imageDescription: 'Local business storefront with catalog preview, hours, Maps directions, and customer reviews.',
    typicalStack: 'Local Storefront · Google Business SEO · SSL Hosting',
    liveMetricLabel: 'Local Store Visits',
    liveMetricValue: '+3.1x Calls & Directions',
  },
  {
    id: 'portfolio',
    name: 'Portfolio & Personal Brand',
    covers:
      'Freelancers, designers, developers, coaches, speakers, creators, and independent consultants.',
    headline: 'Stand Out Online & Attract High-Value Clients Effortlessly.',
    challenge:
      'Relying only on a scattered social media feed or a plain PDF resume makes it harder to justify premium rates. Clients and recruiters want one polished destination that immediately proves your expertise and credibility.',
    solution:
      'We craft sleek, fast-loading personal websites and visual portfolios tailored to your unique voice—putting your best work, testimonials, and booking link front and center so opportunities come to you.',
    overview:
      'Freelancers, designers, developers, coaches, speakers, creators, and independent consultants.',
    solutions: [
      'Custom personal brand UI/UX with standout typography',
      'Filterable project & case study portfolio showcases',
      'About, media features & client testimonial sections',
      'Direct WhatsApp, email & consultation booking forms',
      'Technical SEO setup so your name ranks first on Google',
    ],
    image: '/assets/aistudio/portfolio_personal_brand.webp',
    imageDescription: 'Personal brand portfolio featuring case study showcase, testimonials, and direct consultation booking.',
    typicalStack: 'Personal Portfolio · Case Studies · Name Search SEO',
    liveMetricLabel: 'Client Inquiries',
    liveMetricValue: 'Higher-Value Leads',
  },
];

// Step 6: Exact Top 5 Objection-Handling FAQs provided by user
export const FAQS: FaqItem[] = [
  {
    id: 'faq-timeline',
    question: 'How long does it take to design and launch a website?',
    answer:
      'A standard 5-to-7-page business website typically takes 1 to 2 weeks from initial discovery to final launch, depending on how quickly content and feedback are shared. Larger e-commerce stores or custom multi-page platforms generally take 3 to 4 weeks.',
  },
  {
    id: 'faq-ownership',
    question: 'Will I own my domain, website, and ad accounts?',
    answer:
      'Yes, 100%. Your domain name, website files, and Google/Meta ad accounts belong completely to your business. Even if we manage renewals and hosting for your convenience, full ownership always stays with you.',
  },
  {
    id: 'faq-mobile-speed',
    question: 'Will my website work properly on mobile phones and load fast?',
    answer:
      'Every website we build is mobile-first. Since the majority of customers browse on smartphones, we optimize every layout, button, image, and WhatsApp/call trigger specifically for fast mobile loading and effortless thumb navigation.',
  },
  {
    id: 'faq-seo-vs-ads',
    question: 'What is the difference between SEO and Google/Meta Ads—and which one do I need?',
    answer:
      'Google and Meta Ads deliver immediate visibility and leads within days of launching, making them ideal for quick customer acquisition. SEO builds long-term organic rankings on Google so you get free, ongoing traffic over time. Combining both gives you immediate inquiries today while lowering your customer acquisition cost over the long run.',
  },
  {
    id: 'faq-ongoing-support',
    question: 'What happens after my website goes live? Do you provide ongoing support?',
    answer:
      'Yes. We handle domain renewals, secure cloud hosting, SSL certificates, backups, and regular content or banner updates through our ongoing Digital Support plans—so you can focus on running your business while we keep your online presence running smoothly.',
  },
];
