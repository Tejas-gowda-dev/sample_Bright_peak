export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/industries'
  | '/insights'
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
  | 'Web & Digital'
  | 'Product & Tech'
  | 'Branding & Growth'
  | 'Automation & Systems';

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
  headline: string;
  challenge: string;
  solution: string;
  overview: string;
  solutions: string[];
  note?: string;
  imageDescription: string;
  typicalStack: string;
  liveMetricLabel: string;
  liveMetricValue: string;
}

export interface InsightArticle {
  id: string;
  index: string;
  category: 'Strategy' | 'Web & UX' | 'Growth & GTM' | 'Automation';
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  body: string[];
}

export interface TestimonialSlot {
  slotId: string;
  label: string;
  engagementType: string;
  placeholderNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'BrightPeak',
  fullTitle: 'BrightPeak – Web Development & Digital Growth Agency',
  tagline: 'Websites That Build Trust. Digital Marketing That Brings Customers.',
  footerHeadline: 'Ready to Turn Your Website Into Your Best Salesperson?',
  footerSubcopy:
    'One accountable partner for your website, Google SEO, paid ads, and ongoing digital support—with 100% client ownership and direct WhatsApp lead capture.',
  email: 'hello@brightpeak.co.in',
  phoneDisplay: '+91 98450 19482',
  phoneHref: 'tel:+919845019482',
  whatsappNumber: '15550194820',
  whatsappDisplay: 'Direct WhatsApp Desk',
  studioImage: '/src/assets/images/studio_architecture_1796412667790.webp',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Insights', path: '/insights' },
  { label: 'Work', path: '/work' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-development',
    index: '01.',
    title: 'Website Design & Development',
    headline: 'Websites that look sharp, load fast, and turn visitors into direct inquiries.',
    summary:
      'Custom, mobile-first websites engineered to build instant credibility and capture high-intent WhatsApp chats, phone calls, bookings, and orders.',
    description:
      'We design and build fast, mobile-first websites tailored to your brand—never slow cookie-cutter templates—so customers trust you immediately and can enquire or buy in one tap.',
    deliverables: [
      'Custom UI/UX design & conversion-focused page architecture',
      'Mobile-first engineering with 95+ PageSpeed optimization',
      'Direct WhatsApp, click-to-call & high-converting inquiry flows',
      'English & Kannada bilingual support + on-page SEO foundations',
    ],
    expandedDetails: {
      whoItIsFor: 'Businesses launching a new presence or replacing an outdated site that fails to convert mobile visitors.',
      timeline: '1–2 weeks for 5–7 page business sites · 3–4 weeks for e-commerce or custom portals',
      keyOutcome: 'Sub-1.2s mobile load times, instant brand authority, and frictionless WhatsApp/call lead capture.',
      includedModules: [
        'Figma UI Prototype & Mobile Breakpoints',
        'Schema.org & OpenGraph Technical Markup',
        'One-Tap WhatsApp & Call Lead Routing',
        '100% Source Code & Repository Handover',
      ],
    },
    imageDescription: '3D glassmorphic desktop browser and mobile screen showing a live conversion layout.',
    engagementFormat: 'Custom UI/UX · Mobile-First Speed · 100% Ownership',
    featured: true,
  },
  {
    id: 'seo',
    index: '02.',
    title: 'Search Engine Optimization (SEO)',
    headline: 'Be the first business customers find on Google Search and Google Maps.',
    summary:
      'Local and technical SEO that ranks your website and Google Business Profile above competitors for high-intent city and industry searches.',
    description:
      'We optimize your website structure, content, technical speed, and Google Business Profile so customers searching for your services in your area find you first—generating free, compounding organic traffic.',
    deliverables: [
      'High-intent city & industry keyword research and search mapping',
      'On-page SEO, semantic headings, and Schema.org rich snippets',
      'Google Business Profile optimization for top-3 Local Map Pack rankings',
      'Core Web Vitals speed tuning, Search Console & monthly ranking reports',
    ],
    expandedDetails: {
      whoItIsFor: 'Companies tired of being invisible on Google while local competitors capture daily search demand.',
      timeline: 'Initial technical & local map uplift in 3–6 weeks · Compounding organic growth month over month',
      keyOutcome: 'Sustainable top Google rankings and consistent inbound calls/enquiries without paying per click.',
      includedModules: [
        'Local Map Pack & Citation Architecture',
        'Competitor Search Gap Analysis',
        'Technical Crawl, Sitemap & Speed Fixes',
        'Plain-Language Monthly Ranking & Lead Report',
      ],
    },
    note: 'SEO builds lasting organic equity over weeks and months—we focus on honest, white-hat fundamentals that compound.',
    imageDescription: '3D glassmorphic search rank ladder showing #1 Local Map Pack visibility and rising organic clicks.',
    engagementFormat: 'Local Search · Google Business Profile · Technical SEO',
    featured: true,
  },
  {
    id: 'ads-management',
    index: '03.',
    title: 'Google Ads & Meta Ads',
    headline: 'Immediate visibility and qualified leads within days of launching.',
    summary:
      'Performance marketing across Google Search, Instagram, and Facebook engineered around tracked phone calls, WhatsApp messages, and real return on ad spend.',
    description:
      'We plan, launch, and tune high-intent Google Search campaigns and thumb-stopping Meta (Instagram & Facebook) ad creatives—with full conversion tracking so every rupee of ad spend is accountable.',
    deliverables: [
      'High-intent Google Search & Local Service ad campaign architecture',
      'Meta (Instagram & Facebook) ad creatives, copy, and retargeting funnels',
      'End-to-end call, WhatsApp tap, and form conversion tracking setup',
      'Weekly bid, negative-keyword, and budget optimization for lower CPL',
    ],
    expandedDetails: {
      whoItIsFor: 'Businesses that want qualified customer inquiries, site visits, or orders starting this week.',
      timeline: 'Campaign architecture, tracking & creatives live within 5–7 business days',
      keyOutcome: 'Immediate qualified lead flow with transparent cost-per-lead (CPL) and direct ad account ownership.',
      includedModules: [
        '100% Client-Owned Google & Meta Ad Accounts',
        'Dedicated Landing Page Conversion Alignment',
        'WhatsApp & Call Conversion Pixel Attribution',
        'Weekly Budget Tuning & Plain-Language ROAS Dashboard',
      ],
    },
    note: 'Your ad budget is paid directly to Google and Meta from your own ad accounts, completely separate from our management fee.',
    imageDescription: '3D glassmorphic performance HUD showing Google Search intent + Meta Ad creative and live CPL drop.',
    engagementFormat: 'Google Search Ads · Instagram & Facebook Ads · ROAS Tracking',
    featured: true,
  },
  {
    id: 'digital-support',
    index: '04.',
    title: 'Domain, Hosting & Digital Support',
    headline: 'Zero technical headaches after launch—we keep your entire digital presence running.',
    summary:
      'Complete management of domain renewals, high-speed cloud hosting, SSL security, automated backups, and ongoing content or banner updates under one roof.',
    description:
      'Once your website goes live, you should never have to worry about expired domains, broken SSL locks, slow servers, or waiting weeks for a simple price or banner update. We handle it all while you retain 100% ownership.',
    deliverables: [
      'Domain registration, DNS configuration & timely renewal protection',
      'High-speed cloud CDN hosting, active SSL security & daily backups',
      'Priority content, offer banner, and page updates on request',
      'Continuous uptime monitoring, security patching & analytics health checks',
    ],
    expandedDetails: {
      whoItIsFor: 'Founders and teams who want a fast, secure, always-updated website without hiring an in-house IT team.',
      timeline: 'Active from launch day with same-day turnaround on routine content and banner updates',
      keyOutcome: '99.98% uptime, active SSL protection, zero renewal surprises, and full legal ownership of all assets.',
      includedModules: [
        'Registered in Your Business Name (100% Ownership)',
        'Global Edge CDN & Automated Daily Backups',
        'Fast Turnaround Content & Offer Banner Updates',
        'Monthly Speed, Security & Uptime Health Check',
      ],
    },
    imageDescription: '3D glassmorphic infrastructure shield showing active SSL lock, 99.98% cloud uptime, and domain ownership.',
    engagementFormat: 'Cloud Hosting · SSL & Backups · Priority Updates',
    featured: true,
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    index: '01.',
    title: 'End-to-End Execution Under One Roof',
    detail:
      'Stop juggling a freelance web designer, a separate SEO vendor, and an ad agency that blame each other when leads drop. We design the site, rank it on Google, run the ads, and manage hosting as one connected system.',
    standard: 'Website + SEO + Paid Ads + Support in one team',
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
  'Web & Digital',
  'Product & Tech',
  'Branding & Growth',
  'Automation & Systems',
];

export const CAPABILITY_PREVIEWS: CapabilityPreview[] = [
  {
    id: 'active-sales-asset-web',
    index: '01',
    title: 'Mobile-First Conversion Website + Direct WhatsApp Lead Engine',
    category: 'Web & Digital',
    scopeLabel: 'Capability Preview · Website Design & Development',
    summary:
      'A high-trust, sub-second business website engineered to convert smartphone and desktop visitors into instant WhatsApp inquiries and phone bookings.',
    image: '/src/assets/images/preview_web_platform_1796412668442.webp',
    imageAlt: 'Laptop and phone showing a clean, modern business website',
    architectureOverview:
      'Shows how BrightPeak builds mobile-first websites with custom brand design, 99/100 PageSpeed performance, Schema.org SEO foundations, and 3-tap WhatsApp lead capture.',
    deliverables: [
      'Custom UI/UX design & mobile-first responsive engineering',
      'One-tap WhatsApp & click-to-call conversion architecture',
      'English & Kannada support + on-page SEO foundations',
      '100% source code & repository ownership handover',
    ],
    stack: ['Custom UI/UX', 'Mobile-First Speed', 'WhatsApp Lead Flow', '100% Ownership'],
    relatedService: 'Website Design & Development',
  },
  {
    id: 'interactive-3d-product-showcase',
    index: '02',
    title: 'Local SEO & Google Business Profile Top-3 Map Pack System',
    category: 'Product & Tech',
    scopeLabel: 'Capability Preview · Search Engine Optimization (SEO)',
    summary:
      'City and industry keyword architecture paired with on-page technical SEO and Google Business Profile optimization so nearby customers find you first.',
    image: '/src/assets/images/preview_spatial_3d_1796412668867.webp',
    imageAlt: 'Search results and local map pin visibility',
    architectureOverview:
      'Demonstrates how BrightPeak improves your website pages, local map presence, and Core Web Vitals speed so your organic rankings compound steadily.',
    deliverables: [
      'City & industry high-intent keyword mapping',
      'On-page SEO, semantic headings & Schema.org markup',
      'Google Business Profile optimization & local map rankings',
      'Core Web Vitals speed tuning & Search Console reporting',
    ],
    stack: ['Local Map Pack', 'On-Page SEO', 'Schema.org', 'Core Web Vitals'],
    relatedService: 'Search Engine Optimization (SEO)',
  },
  {
    id: 'brand-growth-commerce',
    index: '03',
    title: 'Google Search & Meta Ads Full-Funnel Lead Acquisition',
    category: 'Branding & Growth',
    scopeLabel: 'Capability Preview · Google Ads & Meta Ads',
    summary:
      'High-intent Google Search ads combined with thumb-stopping Instagram and Facebook campaigns tracked directly to phone calls and WhatsApp leads.',
    image: '/src/assets/images/preview_commerce_editorial_1796412669050.webp',
    imageAlt: 'Smartphone social feed and rising ad campaign growth',
    architectureOverview:
      'Demonstrates how BrightPeak structures 100% client-owned Google and Meta ad accounts, conversion pixels, and weekly budget tuning to lower your cost per lead.',
    deliverables: [
      'Google Search & Local intent campaign architecture',
      'Instagram & Facebook ad creatives, copy & retargeting',
      'Call, WhatsApp tap & form conversion pixel attribution',
      'Weekly budget tuning & plain-language ROAS reporting',
    ],
    stack: ['Google Search Ads', 'Meta Ads', 'Conversion Pixels', 'Direct Ad Ownership'],
    relatedService: 'Google Ads & Meta Ads',
  },
  {
    id: 'revops-automation-design-system',
    index: '04',
    title: 'Managed Cloud Hosting, Domain Security & Ongoing Support',
    category: 'Automation & Systems',
    scopeLabel: 'Capability Preview · Domain, Hosting & Digital Support',
    summary:
      'Zero-downtime cloud CDN hosting, active SSL security, automated daily backups, and priority content or banner updates managed under one roof.',
    image: '/src/assets/images/preview_design_system_1796412670736.webp',
    imageAlt: 'Clean cloud infrastructure and uptime dashboard on a laptop screen',
    architectureOverview:
      'Demonstrates how BrightPeak protects your domain renewals, SSL certificates, daily backups, and ongoing website updates while full ownership stays in your name.',
    deliverables: [
      'Domain registration & renewal management in your name',
      'Global edge cloud hosting, SSL security & daily backups',
      'Fast-turnaround content, pricing & banner updates',
      '24/7 uptime monitoring & monthly security health checks',
    ],
    stack: ['Cloud CDN Hosting', 'Active SSL', 'Daily Backups', 'Priority Updates'],
    relatedService: 'Domain, Hosting & Digital Support',
  },
];

// Step 3: Exact 4-Stage Scroll-Linked Progression requested by user
export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    artifactLabel: 'Wireframe Blueprint & Funnel Architecture',
    summary:
      'We audit your business goals, target buyers, and local competitors—mapping out a conversion wireframe blueprint that shows exactly how visitors will land, trust you, and enquire.',
    outputs: [
      'Interactive wireframe blueprint & sitemap',
      'Competitor & local search opportunity audit',
      'WhatsApp & call conversion funnel map',
    ],
  },
  {
    step: '02',
    title: 'UI/UX Design & Content Structure',
    artifactLabel: 'High-Fidelity Figma Mockup & Brand Copy',
    summary:
      'We craft a high-fidelity Figma design system tailored to your brand—pairing sharp visual hierarchy, mobile-first thumb navigation, and clear copy that answers buyer objections.',
    outputs: [
      'High-fidelity desktop & mobile Figma mockups',
      'Clear, trust-building copywriting & CTA hierarchy',
      'Interactive prototype review before coding begins',
    ],
  },
  {
    step: '03',
    title: 'Development, Speed & SEO Setup',
    artifactLabel: 'Responsive Code + 99 PageSpeed & SEO Tags',
    summary:
      'We engineer clean, responsive code optimized for sub-second mobile loading, complete with on-page SEO tags, Schema.org structured data, and verified WhatsApp/call conversion triggers.',
    outputs: [
      'Mobile-first code with 95–99+ PageSpeed scores',
      'On-page SEO meta tags, Schema.org & XML sitemap',
      'Google Analytics, Search Console & pixel tracking',
    ],
  },
  {
    step: '04',
    title: 'Launch, Ads & Ongoing Support',
    artifactLabel: 'Live Domain, SSL Lock & Google/Meta Ads Leads',
    summary:
      'We deploy your site on secure cloud hosting with an active SSL lock, launch targeted Google & Meta ad campaigns, and manage ongoing backups, renewals, and updates as leads flow in.',
    outputs: [
      'Live custom domain, SSL security & 100% ownership handover',
      'Google & Meta Ads live with real-time WhatsApp lead flow',
      'Ongoing hosting, backups & priority content support',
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

// Step 5: 8 Target Verticals with Challenge, Our Solution, and Key Deliverables
export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'business',
    name: 'Business & Corporate',
    headline: 'Look established. Win high-value B2B & corporate trust.',
    challenge:
      'Outdated brochure websites and generic templates make established companies and growing startups look smaller than they are, causing prospects to bounce before ever reaching out.',
    solution:
      'We build authoritative corporate websites paired with targeted B2B search visibility and one-tap inquiry flows that turn executive research into qualified consultations.',
    overview:
      "Websites for companies, consultants, and startups that make a first impression your competitors can't match.",
    solutions: [
      'Corporate & company websites with executive positioning',
      'Dedicated service pages with 3-tap WhatsApp enquiry flows',
      'Case study portfolios, downloadable brochures & credential decks',
      'Local & B2B Google SEO + targeted Google Search Ads',
    ],
    imageDescription: 'Corporate web portal with service blueprints, credential showcase, and instant consultation booking.',
    typicalStack: 'Corporate Web · B2B SEO · Google Search Ads · Managed Hosting',
    liveMetricLabel: 'Qualified B2B Inquiries',
    liveMetricValue: '+3.4x Conversion Lift',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    headline: 'Turn property searches into booked site visits.',
    challenge:
      'Property buyers compare dozens of projects on their phones; slow PDFs, missing floor plans, and buried contact forms cause high-intent buyers to drop off during paid ad campaigns.',
    solution:
      'We engineer fast mobile property showcases with interactive filters, map pins, floor-plan unlocks, and direct Google/Meta lead campaigns that book verified site visits on WhatsApp.',
    overview:
      'Listing and project websites that show your properties beautifully and make it effortless for buyers to schedule a site visit.',
    solutions: [
      'Property & project listings with location and budget filters',
      'High-speed photo galleries, virtual tour embeds & floor plans',
      'Interactive Google Maps pin & neighbourhood highlights',
      'Google & Meta Ads tuned for verified WhatsApp site-visit bookings',
    ],
    imageDescription: 'Real estate project showcase with interactive unit filter, map pin, and one-tap site visit booking.',
    typicalStack: 'Project Microsites · Property Filters · Meta & Google Lead Ads',
    liveMetricLabel: 'Booked Site Visits',
    liveMetricValue: '-42% Cost Per Lead',
  },
  {
    id: 'sports',
    name: 'Sports Academies & Clubs',
    headline: 'Bring your academy, turf, and players online.',
    challenge:
      'Parents and players struggle to find batch timings, coaching credentials, or available turf slots through scattered social posts and manual phone calls.',
    solution:
      'We build energetic academy and club platforms with live batch schedules, turf slot booking, online trials registration, and local ads that fill coaching batches year-round.',
    overview:
      'Websites for academies, clubs, and turfs that handle trial registrations, schedules, and slot bookings smoothly.',
    solutions: [
      'Online trial & academy membership registration flows',
      'Turf & court slot booking with instant WhatsApp confirmation',
      'Batch schedules, coach profiles, fixtures & tournament results',
      'Hyper-local Instagram, Facebook & Google Maps campaigns',
    ],
    imageDescription: 'Sports academy portal with live turf slot selector, coaching batches, and trial registration.',
    typicalStack: 'Academy Portal · Slot Booking · Local SEO & Meta Reels Ads',
    liveMetricLabel: 'Trial & Slot Bookings',
    liveMetricValue: '+210% Local Signups',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    headline: 'Patients search before they call. Be the first trusted answer.',
    challenge:
      'Patients searching for a specialist or clinic on mobile need immediate reassurance, clear doctor credentials, and effortless appointment booking—not confusing menus.',
    solution:
      'We create calm, trustworthy clinic and hospital websites with clear treatment pages, Google Maps top-3 visibility, and one-tap WhatsApp or phone appointment booking.',
    overview:
      'Clean, trustworthy sites for clinics, hospitals, and doctors built so patients find you first and book easily.',
    solutions: [
      'One-tap WhatsApp & phone appointment booking',
      'Doctor profiles, qualifications & factual treatment pages',
      'Google Business Profile, Maps directions & verified patient reviews',
      'Local search SEO & high-intent Google Search Ads for treatments',
    ],
    note: 'We write clear, factual information about your doctors and treatments without exaggerated medical claims.',
    imageDescription: 'Healthcare clinic interface with specialist credentials, treatment finder, and instant appointment booking.',
    typicalStack: 'Clinic Website · Local Map Pack SEO · Appointment Booking',
    liveMetricLabel: 'Patient Appointments',
    liveMetricValue: '#1 Local Map Pack',
  },
  {
    id: 'food',
    name: 'Food & Restaurants',
    headline: 'Make people hungry before they even walk in.',
    challenge:
      'Third-party food apps take hefty commissions and hide your brand, while PDF menus pinch-and-zoom poorly on mobile screens when diners search "restaurants near me".',
    solution:
      'We build fast, mouth-watering mobile menus with direct WhatsApp/online ordering, instant table reservations, and local search + Instagram campaigns that drive direct diners.',
    overview:
      'Websites and mobile ordering pages for restaurants, cafés, bakeries, and cloud kitchens.',
    solutions: [
      'Interactive mobile-first visual menus with instant search',
      'Direct WhatsApp & commission-free online ordering flows',
      'One-tap table reservation & private event booking',
      'Local "near me" Google Maps SEO & geo-targeted Meta offer ads',
    ],
    imageDescription: 'Restaurant mobile menu with signature dishes, table reservation toggle, and direct WhatsApp order cart.',
    typicalStack: 'Visual Mobile Menu · Direct Ordering · Local Maps & IG Ads',
    liveMetricLabel: 'Direct Orders & Tables',
    liveMetricValue: '0% Platform Commission',
  },
  {
    id: 'education',
    name: 'Education & Institutes',
    headline: 'Help students and parents say yes with confidence.',
    challenge:
      'During admission season, parents and students compare courses, faculty, and placement results across multiple tabs; cluttered sites lose admission inquiries to faster competitors.',
    solution:
      'We build structured school, college, and coaching institute websites with clear course finders, fee/brochure downloads, notice boards, and admission lead campaigns.',
    overview:
      'Websites for schools, coaching centres, and colleges that explain your courses clearly and make admissions simple.',
    solutions: [
      'Streamlined admission enquiry & prospectus download flows',
      'Dedicated course, curriculum, faculty & fee structure pages',
      'Results showcase, campus gallery & live notice board updates',
      'Seasonal admission campaigns across Google Search & Meta Ads',
    ],
    imageDescription: 'Education institute portal with course explorer, topper results, and instant admission counselor chat.',
    typicalStack: 'Admissions Portal · Course Pages · Google & Meta Admission Ads',
    liveMetricLabel: 'Admission Inquiries',
    liveMetricValue: '+185% Season Leads',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    headline: 'An online store that builds brand loyalty and sells 24/7.',
    challenge:
      'Slow product pages, clunky mobile checkouts, and poorly tracked ad campaigns burn marketing budgets without turning browsers into repeat buyers.',
    solution:
      'We engineer fast, mobile-first online stores with UPI/card checkout, conversion-tracked Meta & Google shopping ads, and WhatsApp cart recovery.',
    overview:
      'Online stores that make it effortless to browse, pay via UPI or cards, and reorder on any smartphone.',
    solutions: [
      'Fast product catalogues with variant filters & zoom galleries',
      'Frictionless UPI, card & net-banking checkout integration',
      'Automated order tracking, WhatsApp alerts & inventory dashboard',
      'ROAS-tracked Meta Catalog Ads & Google Shopping campaigns',
    ],
    imageDescription: 'E-commerce storefront with fast product drawer, one-tap UPI checkout, and live ROAS telemetry.',
    typicalStack: 'E-Commerce Store · UPI Checkout · Meta & Google Shopping Ads',
    liveMetricLabel: 'Checkout Conversion',
    liveMetricValue: '4.8x Tracked ROAS',
  },
  {
    id: 'beauty',
    name: 'Beauty & Salons',
    headline: 'Showcase your artistry and fill your appointment calendar.',
    challenge:
      'Salons, spas, and aesthetic studios rely on scattered Instagram DMs where clients ask the same pricing and availability questions repeatedly without booking.',
    solution:
      'We design elegant, mobile-first salon and studio websites with transparent service menus, real client lookbooks, one-tap WhatsApp slot booking, and local beauty campaigns.',
    overview:
      'Elegant websites for salons, spas, and beauty studios that showcase your work and make appointment booking effortless.',
    solutions: [
      'Categorized service & bridal menus with transparent pricing',
      'One-tap WhatsApp & online appointment slot booking',
      'Curated real-client work gallery & seasonal package offers',
      'Local Google Maps SEO & Instagram/Facebook booking ads',
    ],
    note: 'We only display before-and-after photos of real clients with their explicit permission.',
    imageDescription: 'Salon & studio booking experience with service menu, stylist lookbook, and instant WhatsApp slot lock.',
    typicalStack: 'Salon Website · Service Menu · Local SEO & Instagram Booking Ads',
    liveMetricLabel: 'Booked Appointments',
    liveMetricValue: '+2.9x Repeat Bookings',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'websites-as-sales-assets',
    index: '01',
    category: 'Web & UX',
    readTime: '4 min read',
    title: 'Websites That Build Trust: What Actually Turns Mobile Visitors Into WhatsApp Inquiries',
    excerpt:
      'Why sub-second mobile speed, clear positioning, and 3-tap WhatsApp capture outperform bloated 10-field contact forms.',
    keyTakeaways: [
      'Over 80% of local buyers open your site on a smartphone—engineer for thumb navigation first.',
      'Replace long, high-friction contact forms with a 3-tap guided WhatsApp inquiry flow.',
      'Bake Schema.org and on-page SEO into the build so Google indexes your services from day one.',
    ],
    body: [
      'Many business owners invest in a website and then wonder why inquiries remain flat. In almost every audit we run, the culprit is the same: slow mobile load times paired with a buried, 8-field contact form that visitors abandon.',
      'A high-converting website does three things immediately: proves you are credible within the first 3 seconds, explains your exact offer in plain language, and lets the visitor start a conversation in one tap.',
      'When your pages load in under a second and route answers straight to your WhatsApp while the buyer is still browsing, your website becomes your most consistent salesperson.',
    ],
  },
  {
    id: 'problem-first-vs-service-first',
    index: '02',
    category: 'Strategy',
    readTime: '4 min read',
    title: 'Why 100% Ownership Matters: Your Domain, Website Code, and Ad Accounts Belong to You',
    excerpt:
      'How to protect your business from vendor lock-in while still getting hands-off domain, hosting, and ongoing digital support.',
    keyTakeaways: [
      'Always register your domain name, analytics, and ad accounts under your own business credentials.',
      'Let your agency manage technical renewals, SSL, and cloud hosting without surrendering ownership.',
      'Insist on direct platform billing for Google and Meta Ads so you see every rupee spent.',
    ],
    body: [
      'One of the most common headaches business owners face is discovering they do not actually control their own domain name, website files, or ad accounts when they want to make a change.',
      'At BrightPeak, our rule is simple: 100% ownership stays with you from day one. Your domain, website source code, Google Business Profile, and Google/Meta ad accounts belong completely to your business.',
      'We still handle all the technical heavy lifting—cloud hosting, SSL security, daily backups, and banner updates—so you get total peace of mind without ever being locked in.',
    ],
  },
  {
    id: 'seo-aeo-geo-foundations',
    index: '03',
    category: 'Growth & GTM',
    readTime: '4 min read',
    title: 'SEO vs. Google & Meta Ads: How to Combine Immediate Leads With Long-Term Organic Growth',
    excerpt:
      'When to use paid ads for instant customer acquisition and how local SEO lowers your cost per lead over time.',
    keyTakeaways: [
      'Google and Meta Ads deliver immediate visibility and leads within days of launching.',
      'SEO builds permanent organic authority on Google Search and Maps over the coming weeks and months.',
      'Running both together captures demand today while steadily reducing your blended acquisition cost.',
    ],
    body: [
      'Founders often ask whether they should start with SEO or Google/Meta Ads. The honest answer depends on how quickly you need inquiries walking through the door.',
      'Paid ads put your offer in front of high-intent buyers within days, making them ideal for immediate lead flow. Search Engine Optimization takes weeks of consistent technical and local map work, but rewards you with free, compounding organic traffic.',
      'When both are built around the same high-converting website and tracked to the exact phone call or WhatsApp inquiry, they reinforce each other every single month.',
    ],
  },
  {
    id: 'practical-automation-revops',
    index: '04',
    category: 'Automation',
    readTime: '4 min read',
    title: 'After Launch Day: Why Ongoing Hosting, Security, and Fast Content Updates Keep You Ahead',
    excerpt:
      'How proactive SSL management, cloud backups, and same-day offer updates keep your website performing at its peak.',
    keyTakeaways: [
      'An unmaintained website quickly loses speed, search rankings, and customer trust.',
      'Automated daily backups and active SSL monitoring prevent costly downtime during ad campaigns.',
      'Fast turnaround on seasonal offers and new service pages keeps your marketing agile.',
    ],
    body: [
      'Launching your website is the starting line, not the finish. As your business launches new offers, hires new specialists, or runs seasonal promotions, your website needs to evolve just as fast.',
      'Our Domain, Hosting & Ongoing Digital Support plans take every technical task off your plate—from domain renewals and edge cloud hosting to SSL certificates and regular content or banner updates.',
      'You focus on serving your customers while we keep your digital storefront fast, secure, and always up to date.',
    ],
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    slotId: 'verified-01',
    label: 'Open Partner Slot · 01',
    engagementType: 'Website Design & Development',
    placeholderNote:
      'Reserved exclusively for a verified BrightPeak client review. We never publish invented quotes, stock portraits, or synthetic star ratings.',
  },
  {
    slotId: 'verified-02',
    label: 'Open Partner Slot · 02',
    engagementType: 'SEO & Google/Meta Ads Growth',
    placeholderNote:
      'Reserved for real client feedback sharing the challenge we solved, what we built, and the measurable results they saw.',
  },
  {
    slotId: 'verified-03',
    label: 'Open Partner Slot · 03',
    engagementType: 'Domain, Hosting & Digital Support',
    placeholderNote:
      'Have you worked with BrightPeak? Share a verified review or use the audit form below to request live client references.',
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
