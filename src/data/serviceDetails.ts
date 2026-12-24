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
    heroEyebrow: '01 · Website Design & Development',
    heroTitle: 'Websites that look sharp and work hard.',
    heroSubtitle:
      'We design and build fast, mobile-friendly websites that show your business clearly and turn visitors into enquiries, orders and bookings.',
    imageDescription: 'A laptop and phone showing a clean website.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Built for Your Brand, Mobile Screens, and Local Customers.',
    offerings: [
      {
        id: 'custom-brand-design',
        title: 'Custom design made for your brand',
        description:
          'We craft a clean, trustworthy layout tailored to your business—never a generic template—so visitors immediately recognize your quality and know how to reach you.',
        includes: [
          'Tailored Brand Layout',
          'Clear Service & Offer Pages',
          'Enquiry, Booking & Order Flows',
          'Direct WhatsApp & Call Buttons',
        ],
      },
      {
        id: 'mobile-first-speed',
        title: 'Mobile-first, fast-loading pages',
        description:
          'Most customers open your website on their phone first. Every page is engineered to load quickly on mobile networks and feel effortless to tap and scroll.',
        includes: [
          'Phone & Tablet First Layouts',
          'Fast Image & Page Loading',
          'Thumb-Friendly Navigation',
          'Smooth Forms & Checkout',
        ],
      },
      {
        id: 'kannada-english-versions',
        title: 'Kannada and English versions',
        description:
          'Reach every customer in the language they feel most comfortable reading, with clean bilingual switching between Kannada and English.',
        includes: [
          'Natural Kannada & English Copy',
          'One-Tap Language Switcher',
          'Clear Bilingual Typography',
          'Local Audience Readiness',
        ],
      },
      {
        id: 'basic-seo-built-in',
        title: 'Basic SEO built in so Google can find you',
        description:
          'Every website launches with proper page titles, clean headings, mobile speed, and sitemap foundations so Google can index and show your business from day one.',
        includes: [
          'Search-Friendly Page Titles',
          'Clean Heading Structure',
          'Sitemap & Indexing Setup',
          'Mobile Core Web Vitals',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Designed to Turn Everyday Visitors Into Enquiries, Orders, and Bookings.',
    pillarsSubtitle:
      'Every detail of your website is focused on clarity, speed, and making the next step effortless.',
    pillars: [
      {
        title: 'First-Impression Clarity',
        description:
          'Visitors see what you offer and how to contact or buy from you within seconds of landing.',
      },
      {
        title: 'Mobile-First Performance',
        description:
          'Pages open fast and read cleanly on every smartphone without pinching or zooming.',
      },
      {
        title: 'Kannada & English Support',
        description:
          'Speak naturally to both Kannada and English readers so local customers immediately feel at home.',
      },
      {
        title: 'Google-Ready Structure',
        description:
          'Basic on-page SEO is built into every page so customers can find your business on Google.',
      },
      {
        title: 'One-Tap Enquiries & Bookings',
        description:
          'Simple enquiry forms, appointment slots, UPI/card ordering, and direct WhatsApp triggers.',
      },
      {
        title: '100% Yours to Own',
        description:
          'You own your domain, website, and content completely with friendly ongoing support whenever needed.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Design and Launch Your Website.',
    approachIntro:
      'A straightforward 4-step process that takes you from initial idea to a live, hard-working website.',
    approachSteps: [
      {
        step: '01',
        title: 'Understand your business',
        description:
          'We learn what you sell, who your customers are, and whether you need enquiries, bookings, or online orders.',
      },
      {
        step: '02',
        title: 'Plan pages & languages',
        description:
          'We map out your pages and write clear copy in English and Kannada so nothing feels confusing.',
      },
      {
        step: '03',
        title: 'Design & build mobile-first',
        description:
          'We build a sharp, fast-loading website with basic SEO and direct WhatsApp/enquiry flows built in.',
      },
      {
        step: '04',
        title: 'Test & go live',
        description:
          'We check speed, forms, and mobile screens before launching and hand over full ownership.',
      },
    ],
    approachClosing:
      'The result is a website that looks sharp, loads fast, and works hard for your business every day.',
  },

  seo: {
    serviceId: 'seo',
    heroEyebrow: '02 · Search Engine Optimization (SEO)',
    heroTitle: 'Be the business people find first.',
    heroSubtitle:
      'We improve your website and Google Business Profile so customers searching in your area find you before your competitors.',
    trustNote:
      'Honest note: SEO takes weeks to show results. We focus on steady, lasting rankings rather than overnight tricks—because honesty builds real trust.',
    imageDescription: 'A magnifying glass over search results or a map pin.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Local and On-Page SEO Built for Your City and Industry.',
    offerings: [
      {
        id: 'city-industry-keyword-research',
        title: 'Keyword research for your city and industry',
        description:
          'We find the exact words and phrases people in your city type into Google when they are looking for your service or product right now.',
        includes: [
          'City & Area Search Terms',
          'Industry Buyer Keywords',
          'Competitor Search Check',
          'High-Intent Service Phrases',
        ],
      },
      {
        id: 'on-page-optimisation',
        title: 'On-page optimisation',
        description:
          'We refine your page titles, headings, descriptions, and service copy so Google clearly understands what you offer and who you serve.',
        includes: [
          'Page Titles & Meta Descriptions',
          'Clear Heading Structure',
          'Helpful Service Page Copy',
          'Internal Page Linking',
        ],
      },
      {
        id: 'google-business-profile-setup',
        title: 'Google Business Profile setup',
        description:
          'We set up and optimise your Google Business Profile so your map pin, phone number, photos, and reviews stand out when nearby customers search.',
        includes: [
          'Google Maps Pin & Categories',
          'Business Hours, Photos & Services',
          'Review Link & Guidance',
          'Local Call & Direction Tracking',
        ],
      },
      {
        id: 'speed-and-technical-fixes',
        title: 'Speed and technical fixes',
        description:
          'We fix slow-loading images, broken links, indexing issues, and mobile layout glitches that quietly hold your website back on Google.',
        includes: [
          'Mobile Speed Optimisation',
          'Broken Link & Error Cleanup',
          'Sitemap & Google Indexing',
          'Image Compression & Alt Text',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Steady, Honest Search Visibility That Compounds Over Time.',
    pillarsSubtitle:
      'SEO takes weeks to show results, so we do the foundational work right and show you real progress every month.',
    pillars: [
      {
        title: 'Targeted to Your City & Area',
        description:
          'Focused on customers searching right in your neighbourhood, city, or service region.',
      },
      {
        title: 'Strong Google Maps Presence',
        description:
          'A complete Google Business Profile helps you show up in local map results where people tap to call.',
      },
      {
        title: 'Clear Pages Google Understands',
        description:
          'Well-structured service pages that answer customer questions without keyword stuffing.',
      },
      {
        title: 'Fast Mobile Experience',
        description:
          'Technical speed fixes help both Google rankings and real visitors browsing on their phones.',
      },
      {
        title: 'Honest Expectations Upfront',
        description:
          'We tell you truthfully that SEO takes weeks to build momentum—no fake overnight guarantees.',
      },
      {
        title: 'Lasting Organic Enquiries',
        description:
          'Once your pages and map profile rank well, they keep bringing enquiries without paying per click.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Grow Your Google Presence Step by Step.',
    approachIntro:
      'A practical, transparent approach to helping nearby customers find your business first.',
    approachSteps: [
      {
        step: '01',
        title: 'Research your city & industry',
        description:
          'We identify the exact search terms customers in your area use when looking for what you offer.',
      },
      {
        step: '02',
        title: 'Fix technical speed & on-page SEO',
        description:
          'We clean up your titles, headings, page copy, and loading speed across your website.',
      },
      {
        step: '03',
        title: 'Optimise Google Business Profile',
        description:
          'We polish your local map listing, services, and photos so local searchers choose you first.',
      },
      {
        step: '04',
        title: 'Track rankings & enquiries',
        description:
          'As results build over the coming weeks, we track your search impressions, map calls, and website visits.',
      },
    ],
    approachClosing:
      'Steady, honest SEO that puts your business in front of people actively searching for you.',
  },

  'ui-ux-design': {
    serviceId: 'ui-ux-design',
    heroEyebrow: 'UI/UX Design',
    heroTitle: 'Interfaces designed to impress and guide every visitor to action.',
    heroSubtitle:
      'We craft research-driven wireframes, modular Figma design systems, and responsive prototypes that elevate your brand and make every interaction feel effortless.',
    trustNote:
      'Prototype-first clarity: You inspect and approve every desktop and mobile screen interactively before a single line of production code is written.',
    imageDescription: 'Interactive Figma component canvas with mobile and desktop prototypes.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Design Systems Crafted for Brand Authority and Effortless Clarity.',
    offerings: [
      {
        id: 'ux-architecture-wireframes',
        title: 'User journeys & wireframe blueprints',
        description:
          'We map your customer paths, simplify menus, and lay out conversion-first wireframes so visitors immediately understand your offer and next step.',
        includes: [
          'Sitemap & Navigation Flow',
          'Low-Fidelity Wireframes',
          'Conversion Hierarchy Mapping',
          'Mobile Thumb-Zone Planning',
        ],
      },
      {
        id: 'visual-design-system',
        title: 'Bespoke Figma design system',
        description:
          'We define a clean typography scale, color tokens, and reusable interface components tailored to your brand identity.',
        includes: [
          'Color & Typography Tokens',
          'Reusable UI Components',
          'Desktop & Mobile Breakpoints',
          'Brand-Consistent Iconography',
        ],
      },
      {
        id: 'interactive-prototypes',
        title: 'Clickable interactive prototypes',
        description:
          'Test real page transitions, menus, and inquiry flows on desktop and smartphone before engineering begins.',
        includes: [
          'Clickable Figma Prototypes',
          'Micro-Interaction Specs',
          'Usability & Flow Walkthrough',
          'Stakeholder Feedback Rounds',
        ],
      },
      {
        id: 'accessibility-handoff',
        title: 'Accessibility & developer handoff',
        description:
          'Every component meets WCAG AA contrast standards and ships with organized specs for pixel-accurate engineering.',
        includes: [
          'WCAG AA Contrast Audit',
          'Responsive Spacing Rules',
          'Asset & SVG Export Kit',
          'Clean Engineering Handoff',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Clear Visual Hierarchy That Builds Trust in Three Seconds.',
    pillarsSubtitle:
      'Thoughtful design removes friction and elevates how customers perceive your business.',
    pillars: [
      {
        title: 'Distinctive Brand Presence',
        description: 'No generic templates—every screen reflects your positioning and credibility.',
      },
      {
        title: 'Thumb-First Mobile UX',
        description: 'Built around comfortable one-handed mobile browsing and clear tap targets.',
      },
      {
        title: 'Reusable Design Tokens',
        description: 'Consistent typography, spacing, and components make future pages fast to ship.',
      },
      {
        title: 'Conversion Clarity',
        description: 'Every section guides visitors calmly toward inquiries, bookings, or checkout.',
      },
      {
        title: 'Validated Before Build',
        description: 'Interactive prototypes eliminate surprises and speed up development.',
      },
      {
        title: 'Accessible by Default',
        description: 'Readable type scales and crisp color contrast for every visitor.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Craft Your Digital Experience.',
    approachIntro: 'A collaborative four-stage UI/UX workflow from discovery to developer-ready specs.',
    approachSteps: [
      {
        step: '01',
        title: 'Research & user mapping',
        description: 'We audit buyer questions, competitors, and core conversion journeys.',
      },
      {
        step: '02',
        title: 'Wireframe architecture',
        description: 'We structure each page for scannability, trust proof, and clear actions.',
      },
      {
        step: '03',
        title: 'Visual UI & design system',
        description: 'We apply your brand palette, typography, and custom interface components.',
      },
      {
        step: '04',
        title: 'Prototype & handoff',
        description: 'We review clickable flows together and finalize clean engineering specs.',
      },
    ],
    approachClosing:
      'Refined, human-centered UI/UX design that makes your business impossible to ignore.',
  },

  'ecommerce-solutions': {
    serviceId: 'ecommerce-solutions',
    heroEyebrow: 'eCommerce Solutions',
    heroTitle: 'Online stores engineered to sell seamlessly around the clock.',
    heroSubtitle:
      'We build fast, mobile-first eCommerce storefronts with intuitive product discovery, frictionless UPI and card checkouts, and automated order workflows.',
    trustNote:
      '100% Ownership: Your storefront, customer list, domain, and payment gateway accounts remain completely in your business name.',
    imageDescription: 'Editorial eCommerce storefront with fast product drawer and mobile UPI checkout.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Fast Merchandising and Frictionless Checkout Built for Mobile Buyers.',
    offerings: [
      {
        id: 'storefront-merchandising',
        title: 'Custom storefront & product catalog',
        description:
          'High-speed category pages, variant selectors, and crisp product galleries that make browsing effortless on every phone.',
        includes: [
          'Category & Variant Filtering',
          'High-Speed Product Galleries',
          'Instant Search & Sorting',
          'Related Product Cross-Sells',
        ],
      },
      {
        id: 'frictionless-checkout',
        title: 'UPI, card & secure checkout integration',
        description:
          'Streamlined checkout flows integrated with trusted payment gateways for UPI, cards, net banking, and cash-on-delivery rules.',
        includes: [
          'UPI & Card Gateway Setup',
          'Express Mobile Checkout',
          'Discount & Coupon Support',
          'GST & Invoice Generation',
        ],
      },
      {
        id: 'orders-inventory',
        title: 'Inventory, shipping & WhatsApp alerts',
        description:
          'Manage stock levels, shipping zones, and automated WhatsApp order confirmations from one clean dashboard.',
        includes: [
          'Real-Time Stock Management',
          'Courier & Shipping Zones',
          'WhatsApp Order Notifications',
          'Cart Recovery Flows',
        ],
      },
      {
        id: 'store-analytics-seo',
        title: 'Product SEO & conversion tracking',
        description:
          'Structured product Schema markup, Meta/Google shopping pixels, and checkout funnel tracking baked in from launch.',
        includes: [
          'Product Rich Snippets',
          'Meta & Google Shopping Feed',
          'Add-to-Cart & Purchase Pixels',
          'Conversion Rate Optimization',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Built to Lift Checkout Completion and Repeat Orders.',
    pillarsSubtitle: 'Every millisecond of mobile speed translates directly into higher sales.',
    pillars: [
      {
        title: 'Sub-Second Product Browsing',
        description: 'Fast image delivery and clean filtering keep shoppers engaged.',
      },
      {
        title: 'Frictionless Mobile Checkout',
        description: 'Minimal fields and instant UPI/card options reduce cart abandonment.',
      },
      {
        title: 'Direct Brand Ownership',
        description: 'Keep 100% of your customer relationships without marketplace commissions.',
      },
      {
        title: 'WhatsApp Order Updates',
        description: 'Build post-purchase trust with instant order and dispatch alerts.',
      },
      {
        title: 'Ready for Paid Scaling',
        description: 'Clean pixel attribution prepares your catalog for Google and Meta ads.',
      },
      {
        title: 'Easy Day-to-Day Control',
        description: 'Add products, adjust offers, and track orders without technical friction.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Launch and Scale Your Online Store.',
    approachIntro: 'A proven four-stage eCommerce build focused on speed, trust, and checkout conversion.',
    approachSteps: [
      {
        step: '01',
        title: 'Catalog & checkout architecture',
        description: 'We structure categories, product variants, shipping rules, and payment methods.',
      },
      {
        step: '02',
        title: 'Storefront UI/UX design',
        description: 'We design clean product cards, galleries, and mobile cart drawers.',
      },
      {
        step: '03',
        title: 'Store engineering & payments',
        description: 'We integrate gateways, inventory controls, and WhatsApp order alerts.',
      },
      {
        step: '04',
        title: 'QA testing & live launch',
        description: 'We test end-to-end payments, mobile speed, and tracking pixels before go-live.',
      },
    ],
    approachClosing:
      'A fast, reliable online storefront built to grow direct revenue every single day.',
  },
};
