export type RoutePath = '/' | '/about' | '/services' | '/insights' | '/work' | '/privacy' | '/404';
export type NavTarget = RoutePath | '#quick-inquiry';

export interface NavItem {
  label: string;
  path: RoutePath;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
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
  overview: string;
  solutions: string[];
  typicalStack: string;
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
  fullTitle: 'BrightPeak – Web & Digital Solutions',
  tagline: 'Strategy. Systems. Growth.',
  footerHeadline: 'Build. Grow. Achieve.',
  footerSubcopy:
    "You focus on running your business. We'll build the website and app that help it grow — and stay with you every step of the way.",
  email: 'hello@brightpeak.co.in',
  whatsappNumber: '15550194820',
  whatsappDisplay: 'Direct WhatsApp Desk',
  studioImage: '/src/assets/images/studio_architecture_1796412667790.jpg',
};

// Streamlined 4-link navigation (no hidden Contact page — inquiry quiz lives on every page)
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
    title: 'Web Design & Web Development',
    summary:
      'Clean, fast, easy-to-use websites that show people why they should trust your business and make it simple for them to get in touch or buy.',
    description:
      'Your website is often the first place a customer meets your business. We design and build modern, mobile-friendly websites and online stores that explain what you do clearly and turn everyday visitors into real inquiries and sales.',
    deliverables: [
      'Custom business websites, online stores & campaign landing pages',
      'Clean, mobile-friendly design that feels effortless on every screen',
      'Fast loading speeds, simple navigation & clear contact forms',
      'Ongoing website updates, security checks & friendly support',
    ],
    engagementFormat: 'Websites · Online Stores · Landing Pages',
    featured: true,
  },
  {
    id: 'seo',
    index: '02.',
    title: 'Search Engine Optimization',
    summary:
      'Helping your business show up when real customers search on Google for the products or services you already offer.',
    description:
      'People search Google every day looking for someone who can solve their problem. We clean up your website, write helpful pages around what your customers actually type, and strengthen your local and organic search presence so the right people find you first.',
    deliverables: [
      'Keyword research based on what your real customers search for',
      'On-page improvements, cleaner headings & helpful website copy',
      'Google Business Profile & local search setup for nearby buyers',
      'Speed, mobile & technical fixes plus simple monthly progress reports',
    ],
    engagementFormat: 'Google Visibility · Local & Organic Search',
    featured: true,
  },
  {
    id: 'social-media-marketing',
    index: '03.',
    title: 'Social Media Marketing',
    summary:
      'Turning your Instagram, Facebook, and LinkedIn into active, trustworthy pages that keep your brand top of mind and bring in real followers and messages.',
    description:
      'Posting randomly rarely builds trust. We plan your monthly content, create eye-catching posts and reels in a natural human voice, stay consistent on your channels, and turn casual scrollers into people who recognize, trust, and message your business.',
    deliverables: [
      'Monthly content calendar planned around your offers & audience',
      'Scroll-stopping posts, carousels, short-form reels & captions',
      'Consistent publishing, profile cleanup & active community replies',
      'Clear monthly insights showing what people watched, saved & clicked',
    ],
    engagementFormat: 'Content · Reels · Brand Presence',
  },
  {
    id: 'lead-generation',
    index: '04.',
    title: 'Lead Generation',
    summary:
      'Building a steady, repeatable way to attract interested customers and guide them straight to your inbox, phone, or WhatsApp.',
    description:
      'Likes and website visits do not pay the bills on their own—conversations with interested buyers do. We build focused offer pages, simple inquiry paths, and quick follow-up flows that consistently bring qualified people ready to talk about working with you.',
    deliverables: [
      'Focused offer & inquiry pages built to convert curious visitors',
      'Simple contact forms, call booking & direct WhatsApp capture',
      'Fast automated follow-ups so no warm inquiry ever goes cold',
      'Clear tracking so you always know where your best leads come from',
    ],
    engagementFormat: 'Qualified Inquiries · Sales Pipeline',
  },
  {
    id: 'ads-management',
    index: '05.',
    title: 'Ads Management',
    summary:
      'Running smart, carefully managed Google and Meta ads that put your business in front of ready-to-buy customers without wasting your budget.',
    description:
      'Paid ads can bring fast results when managed carefully—or burn cash quickly when guessed. We write clear ad copy, create engaging visuals, target the right audience, watch your spending daily, and focus every rupee or dollar on campaigns that bring real returns.',
    deliverables: [
      'Google Search, Display & Meta (Instagram / Facebook) ad campaigns',
      'Fresh ad creatives, persuasive copy & smart audience targeting',
      'Retargeting campaigns that bring interested visitors back to buy',
      'Daily budget monitoring, A/B testing & honest cost-per-lead reports',
    ],
    engagementFormat: 'Google Ads · Meta Ads · ROI Focus',
  },
];

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    index: '01.',
    title: 'Problem-First, Never Service-First',
    detail:
      'Businesses rarely struggle because they lack another agency vendor—they struggle because disconnected websites, unclear messaging, and missed inquiries hold them back. We understand what is slowing you down before recommending a fix.',
    standard: 'Honest discovery before we build anything',
  },
  {
    index: '02.',
    title: 'No Rigid Cookie-Cutter Packages',
    detail:
      'A growing local business and an established brand need different things. Every plan is shaped around your stage, your customers, and your actual budget rather than forcing you into a fixed template.',
    standard: 'Tailored scope built around your goals',
  },
  {
    index: '03.',
    title: 'Websites & Marketing Working Together',
    detail:
      'Instead of hiring one team for your website, another for SEO, and someone else for ads, BrightPeak connects your website, search presence, social media, lead capture, and paid ads under one clear plan.',
    standard: 'Everything connected from first click to inquiry',
  },
  {
    index: '04.',
    title: 'Plain Language & Full Ownership',
    detail:
      'We explain everything in simple everyday words—no confusing jargon, no hidden numbers, and complete ownership of your website, ad accounts, and brand assets from day one.',
    standard: 'Clear reporting & 100% client ownership',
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
    title: 'Conversion-Ready Corporate & Business Website',
    category: 'Web & Digital',
    scopeLabel: 'Capability Preview · Web Design & Development',
    summary:
      'A clean, fast multi-page website built to help visitors understand what you offer within seconds and take action through simple booking and inquiry paths.',
    image: '/src/assets/images/preview_web_platform_1796412668442.jpg',
    imageAlt:
      'Minimalist studio workstation displaying a dark-teal and mineral-white web architecture interface',
    architectureOverview:
      'Shows how BrightPeak turns a company website into an active sales tool: clear headlines, smooth browsing on phone and desktop, simple inquiry forms, and strong Google SEO built right in.',
    deliverables: [
      'Clean UI/UX design & responsive multi-page website',
      'Validated inquiry forms & direct WhatsApp chat button',
      'Smooth scroll pacing & fast mobile loading speeds',
      'Clean Google SEO setup, sitemaps & structured data',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Technical SEO'],
    relatedService: 'Web Design & Web Development',
  },
  {
    id: 'interactive-3d-product-showcase',
    index: '02',
    title: 'Search-Ready Content & SEO Growth Foundation',
    category: 'Product & Tech',
    scopeLabel: 'Capability Preview · Search Engine Optimization',
    summary:
      'A clean technical and content structure built so Google and everyday buyers can easily find your services, read helpful answers, and reach out with confidence.',
    image: '/src/assets/images/preview_spatial_3d_1796412668867.jpg',
    imageAlt:
      'Sculpted dark basalt and translucent aqua-teal architectural monolith under studio rim lighting',
    architectureOverview:
      'Demonstrates how BrightPeak pairs fast page speed, structured service pages, local search setup, and helpful buyer guides so organic traffic grows month after month.',
    deliverables: [
      'Keyword-mapped service & location landing pages',
      'Fast page loads & mobile usability tuning',
      'Google Business Profile & local search alignment',
      'Clear monthly ranking & inquiry tracking',
    ],
    stack: ['Local SEO', 'On-Page SEO', 'Technical Speed', 'Analytics'],
    relatedService: 'Search Engine Optimization',
  },
  {
    id: 'brand-growth-commerce',
    index: '03',
    title: 'Social Media Storytelling & Paid Ad Campaign Funnel',
    category: 'Branding & Growth',
    scopeLabel: 'Capability Preview · Social Media & Ads',
    summary:
      'A connected social presence and dedicated campaign landing system designed to turn Instagram, Facebook, and Google ad clicks into real customer conversations.',
    image: '/src/assets/images/preview_commerce_editorial_1796412669050.jpg',
    imageAlt:
      'Minimalist architectural gallery pavilion with pale limestone plinths and fluted teal architectural glass',
    architectureOverview:
      'Demonstrates how BrightPeak keeps your social posts, paid ad creatives, and landing pages speaking the same clear language so visitors feel confident taking the next step.',
    deliverables: [
      'Dedicated campaign landing pages matched to ad promises',
      'Scroll-stopping social reels, carousels & ad creatives',
      'Google & Meta pixel and conversion tracking setup',
      'Retargeting audiences for visitors who need a gentle reminder',
    ],
    stack: ['Meta Ads', 'Google Ads', 'Social Content', 'Landing Pages'],
    relatedService: 'Ads Management',
  },
  {
    id: 'revops-automation-design-system',
    index: '04',
    title: 'Connected Lead Capture & Instant Follow-Up System',
    category: 'Automation & Systems',
    scopeLabel: 'Capability Preview · Lead Generation',
    summary:
      'A practical lead generation setup that captures inquiries from your website, ads, and WhatsApp, organizes them neatly, and alerts your team right away.',
    image: '/src/assets/images/preview_design_system_1796412670736.jpg',
    imageAlt:
      'Overhead architectural flat-lay of Swiss grid typography specimens, aluminum ruler, and teal pigment swatches',
    architectureOverview:
      'Demonstrates how BrightPeak stops warm leads from slipping through the cracks—connecting your forms, ad campaigns, CRM tracking, and fast replies in one clean flow.',
    deliverables: [
      'High-converting inquiry forms & call-booking flows',
      'Instant WhatsApp & email notifications for new leads',
      'Clean lead tracking sheet or CRM routing setup',
      'Clear attribution showing which channel drove each lead',
    ],
    stack: ['Lead Funnels', 'WhatsApp Capture', 'CRM Sync', 'Conversion Tracking'],
    relatedService: 'Lead Generation',
  },
];

// Mirrors the 4-step Understand -> Identify -> Build -> Improve methodology
export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'Understand',
    summary:
      'We start by listening—learning about your business, your customers, what you have tried so far, and what kind of growth matters most to you right now.',
    outputs: ['Friendly discovery conversation', 'Review of your current website & channels', 'Clear, realistic goals'],
  },
  {
    step: '02',
    title: 'Identify',
    summary:
      'We pinpoint the exact things holding you back—whether visitors leave your website confused, people cannot find you on Google, or ads are bringing the wrong clicks.',
    outputs: ['Plain-language audit', 'Clear priority roadmap', 'Custom plan matched to your budget'],
  },
  {
    step: '03',
    title: 'Build',
    summary:
      'We get to work building what moves the needle—your website, SEO foundation, social media content, lead capture pages, and managed ad campaigns.',
    outputs: ['Website & landing pages live', 'SEO & social media systems running', 'Lead tracking & ad campaigns launched'],
  },
  {
    step: '04',
    title: 'Improve',
    summary:
      'After launch, we keep watching the real numbers—calls, messages, leads, and sales—refining what works best so your results keep getting stronger.',
    outputs: ['Simple monthly updates', 'Ongoing ad & SEO improvements', 'Responsive human support'],
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    category: 'Web Design & Development',
    focus: 'Fast, clean, mobile-friendly websites and online stores built to make your business look trustworthy.',
    technologies: [
      { name: 'Modern Responsive Web', role: 'Looks crisp and works effortlessly on phones, tablets & desktops' },
      { name: 'Online Stores & Checkout', role: 'Smooth browsing, simple cart flow & trusted payment setup' },
      { name: 'Speed & Mobile Polish', role: 'Quick page loads so impatient visitors stay and explore' },
      { name: 'Easy Future Updates', role: 'Clean structure you own completely with simple maintenance' },
    ],
  },
  {
    category: 'Search Engine Optimization',
    focus: 'Helping customers find your business naturally when they search Google for what you offer.',
    technologies: [
      { name: 'Real Customer Keywords', role: 'Targeting the exact phrases buyers type when ready to hire or buy' },
      { name: 'Local Google Presence', role: 'Google Business Profile & map visibility for nearby customers' },
      { name: 'Clean Page Structure', role: 'Clear titles, headings & helpful answers Google loves to rank' },
      { name: 'Search Console Tracking', role: 'Watching real clicks, impressions & rankings every month' },
    ],
  },
  {
    category: 'Social Media & Paid Ads',
    focus: 'Reaching the right audience on Instagram, Facebook, LinkedIn, and Google without wasting money.',
    technologies: [
      { name: 'Meta (Instagram & Facebook)', role: 'Scroll-stopping reels, posts, targeted ads & retargeting' },
      { name: 'Google Search & Display', role: 'Showing up right at the top when people actively search for you' },
      { name: 'Creative & Copy Testing', role: 'Testing messages and visuals to find what brings the best replies' },
      { name: 'Clear ROI Reporting', role: 'Plain-English reports on spend, clicks, leads & cost per inquiry' },
    ],
  },
  {
    category: 'Lead Generation & Follow-Up',
    focus: 'Making sure every interested visitor turns into an organized inquiry you can follow up on fast.',
    technologies: [
      { name: 'Focused Landing Pages', role: 'Clear pages built around one offer and one simple next step' },
      { name: 'WhatsApp & Direct Calls', role: 'One-tap ways for mobile visitors to message or book right away' },
      { name: 'Lead Organization & CRM', role: 'Keeping every inquiry tracked cleanly so nobody gets forgotten' },
      { name: 'Conversion Measurement', role: 'Knowing exactly which ad, post, or page brought each customer' },
    ],
  },
];

// 8 Core Industries served by BrightPeak in plain, client-friendly human language
export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'business',
    name: 'Business',
    headline: 'A strong online presence that makes your company look credible and brings in steady inquiries.',
    overview:
      'Whether you run a growing local company, consultancy, or established service firm, people check you online before they ever pick up the phone. We help you look trustworthy, explain what you do clearly, and turn website visitors into serious business conversations.',
    solutions: [
      'Clean, professional company website that explains your services simply',
      'Google SEO so local and national buyers find you when they search',
      'Lead capture forms, WhatsApp inquiry flow & targeted Google/LinkedIn ads',
    ],
    typicalStack: 'Business Website · Google SEO · Lead Generation',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    headline: 'Show off your properties beautifully and connect with genuine buyers and investors faster.',
    overview:
      'Buying or investing in property is a big decision—buyers want clear details, great visuals, and quick answers. We create clean property websites, run targeted Meta and Google ads, and route every site-visit request straight to your sales team.',
    solutions: [
      'Modern property showcase websites with floor plans, galleries & location highlights',
      'Targeted Meta & Google ads built to reach genuine property buyers',
      'Instant WhatsApp & brochure-download lead capture for fast follow-up',
    ],
    typicalStack: 'Property Showcase · Paid Ads · Buyer Lead Funnels',
  },
  {
    id: 'sports',
    name: 'Sports',
    headline: 'Build an excited community around your academy, club, turf, or athletic brand.',
    overview:
      'Sports academies, fitness clubs, tournaments, and athletic brands grow through energy, trust, and easy sign-ups. We help you stand out on social media, fill batches and events through local ads, and make registering online effortless for players and parents.',
    solutions: [
      'Energetic websites for academies, clubs, gyms & sporting events',
      'Action-packed Instagram reels & social media marketing that builds community',
      'Local ads & quick sign-up pages for coaching batches, trials & memberships',
    ],
    typicalStack: 'Club & Academy Web · Social Media · Local Ads',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    headline: 'Warm, reassuring websites and search visibility that help patients choose your clinic with confidence.',
    overview:
      'When someone searches for a doctor, dentist, diagnostic center, or specialist, they want clear answers and a clinic they can trust immediately. We make your clinic easy to find on Google, explain treatments in plain words, and make booking an appointment simple.',
    solutions: [
      'Calm, trustworthy clinic & hospital websites that are easy for patients to use',
      'Local Google SEO & Google Maps optimization so nearby patients find you first',
      'Simple appointment booking & direct WhatsApp inquiry buttons',
    ],
    typicalStack: 'Patient-Friendly Web · Local SEO · Appointment Leads',
  },
  {
    id: 'food',
    name: 'Food',
    headline: 'Make mouths water online and turn hungry scrollers into regular diners and orders.',
    overview:
      'Restaurants, cafes, cloud kitchens, bakeries, and food brands live on appetite appeal and local discovery. We showcase your menu cleanly on mobile, run tempting social media reels and local ads, and help more customers walk in, book a table, or order direct.',
    solutions: [
      'Mobile-friendly restaurant & food brand websites with easy-to-read menus',
      'Mouth-watering Instagram reels, posts & local foodie social campaigns',
      'Google Maps SEO & geo-targeted ads to drive daily footfall and direct orders',
    ],
    typicalStack: 'Mobile Menu Web · Instagram Reels · Local Ads',
  },
  {
    id: 'education',
    name: 'Education',
    headline: 'Help students and parents understand your programs clearly and enroll without confusion.',
    overview:
      'Schools, coaching institutes, colleges, and online course creators earn trust when information is clear and easy to find. We organize your courses neatly, answer parent and student questions upfront, and run admission campaigns that bring genuine inquiries.',
    solutions: [
      'Clear, easy-to-browse websites with course details, batches & faculty info',
      'Admission lead-generation campaigns on Google and Instagram during peak seasons',
      'Simple inquiry, brochure download & counseling-call booking forms',
    ],
    typicalStack: 'Course & Institute Web · Admission Ads · Lead Capture',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    headline: 'Smooth online stores and smart ad campaigns built to turn shoppers into repeat buyers.',
    overview:
      'Running an online store means every second and every click counts. We build fast, easy-to-shop stores, showcase your products clearly on mobile, optimize product pages for Google search, and manage profitable Meta and Google shopping ads.',
    solutions: [
      'Clean, fast online stores with smooth product browsing & simple checkout',
      'Product SEO & social media reels that show your products in real life',
      'Meta & Google Ads with smart retargeting to bring cart abandoners back',
    ],
    typicalStack: 'Online Store · Performance Ads · Product SEO',
  },
  {
    id: 'beauty',
    name: 'Beauty',
    headline: 'Stylish digital presence for salons, clinics, and skincare brands that clients love to book.',
    overview:
      'Salons, aesthetic studios, makeup artists, and skincare brands win when their online look feels as refined as their work. We pair gorgeous visuals and Instagram storytelling with easy online booking and local ads that keep your calendar full.',
    solutions: [
      'Refined websites & online stores for salons, studios & skincare brands',
      'Before-and-after reels, Instagram marketing & influencer-ready brand feeds',
      'Targeted local ads & quick WhatsApp/booking flows for appointments and orders',
    ],
    typicalStack: 'Brand Website · Social Media · Booking & D2C Ads',
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'websites-as-sales-assets',
    index: '01',
    category: 'Web & UX',
    readTime: '4 min read',
    title: 'Why Most Business Websites Fail to Bring In Real Inquiries',
    excerpt:
      'Even a good-looking website loses customers when visitors cannot tell what you offer in five seconds or struggle to contact you on their phone.',
    keyTakeaways: [
      'Explain what you do and who you help clearly right at the top of the page—skip vague buzzwords.',
      'Make your main button (Call, Book, or WhatsApp) obvious and easy to tap on mobile.',
      'Keep your site fast and organized so visitors trust your business immediately.',
    ],
    body: [
      'Many business owners spend money on a website and then wonder why the phone is not ringing. Most of the time, the problem is not that the site looks bad—it is that visitors land on the page and feel unsure what to do next.',
      'A good website works like your best salesperson. Within a few seconds, a visitor should understand what you offer, see that you understand their problem, feel confident in your work, and spot an effortless way to reach out.',
      'When clear words, clean mobile design, fast loading, and simple contact forms work together, your website stops sitting quietly online and starts bringing you real conversations every week.',
    ],
  },
  {
    id: 'problem-first-vs-service-first',
    index: '02',
    category: 'Strategy',
    readTime: '5 min read',
    title: 'Fix the Foundation First: Why Ads Alone Cannot Save a Confusing Website',
    excerpt:
      'Sending paid clicks to a slow or unclear page burns your budget fast. How getting your website, offer, and follow-up right multiplies every ad dollar.',
    keyTakeaways: [
      'Check where people drop off before increasing your monthly ad spend.',
      'Match your landing page headline directly to the promise inside your ad.',
      'Reply quickly via phone or WhatsApp while the customer is still thinking about you.',
    ],
    body: [
      'It is tempting to launch Google or Instagram ads right away when you want faster sales. But if people click your ad and land on a slow page that does not match what the ad promised, they hit the back button in seconds.',
      'That is why we look at the whole journey together: the ad they see, the page they land on, the form or WhatsApp button they tap, and how quickly your team replies.',
      'When those four pieces line up cleanly, your cost per lead drops and the people who contact you are far more likely to become paying customers.',
    ],
  },
  {
    id: 'seo-aeo-geo-foundations',
    index: '03',
    category: 'Growth & GTM',
    readTime: '4 min read',
    title: 'Simple SEO Explained: How Real Customers Find Your Business on Google',
    excerpt:
      'You do not need tricks to rank on Google. Learn how clear service pages, local search setup, and helpful answers bring steady free traffic.',
    keyTakeaways: [
      'Use the exact everyday words your customers type into Google—not internal industry jargon.',
      'Keep your Google Business Profile complete, updated, and linked to your website.',
      'Fast mobile pages and clear headings help both Google and real readers understand you.',
    ],
    body: [
      'Search Engine Optimization sounds technical, but the idea behind it is very human: Google wants to show people the clearest, most trustworthy answer to whatever they just searched.',
      'If your website clearly explains each service you offer, loads quickly on mobile phones, answers common customer questions, and has an active local Google profile, you naturally earn better visibility over time.',
      'Unlike ads that stop the day you pause your budget, good SEO keeps bringing interested buyers to your door month after month.',
    ],
  },
  {
    id: 'practical-automation-revops',
    index: '04',
    category: 'Automation',
    readTime: '4 min read',
    title: 'How Fast Follow-Up Turns Everyday Website Inquiries Into Paying Clients',
    excerpt:
      'Most leads go to the business that replies first and most clearly. Simple ways to capture leads cleanly and never miss a warm message.',
    keyTakeaways: [
      'Give visitors both a simple form and a quick WhatsApp option so they can choose how to reach out.',
      'Send instant alerts to your team the moment someone submits an inquiry.',
      'Track where each lead came from so you know which campaigns are truly paying off.',
    ],
    body: [
      'When someone fills out a form or taps your ad, they are actively thinking about solving their problem right now. Waiting two days to reply often means they have already hired someone else.',
      'You do not need complicated software to fix this. Clean inquiry forms, instant notifications, a tidy lead list, and a direct WhatsApp desk make it easy for your team to respond within minutes.',
      'Once every inquiry is captured and tracked properly, growing your sales becomes much calmer and far more predictable.',
    ],
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    slotId: 'verified-01',
    label: 'Open Partner Slot · 01',
    engagementType: 'Web Design & Web Development',
    placeholderNote:
      'Reserved exclusively for a verified BrightPeak client review. We never publish invented quotes, stock portraits, or synthetic star ratings.',
  },
  {
    slotId: 'verified-02',
    label: 'Open Partner Slot · 02',
    engagementType: 'SEO & Social Media Marketing',
    placeholderNote:
      'Reserved for real client feedback sharing the challenge we solved, what we built, and the results they saw.',
  },
  {
    slotId: 'verified-03',
    label: 'Open Partner Slot · 03',
    engagementType: 'Lead Generation & Ads Management',
    placeholderNote:
      'Have you worked with BrightPeak? Share a verified review or book a free exploration call to ask for references.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-approach',
    question: 'Do you sell fixed packages, or do you customize plans for each business?',
    answer:
      'We customize every plan around your goals and budget. Every business is at a different stage, so we start with a free exploration call to understand what you need most—whether that is a new website, SEO, social media, lead generation, or ads management.',
  },
  {
    id: 'faq-services',
    question: 'Can BrightPeak handle both our website and our ongoing marketing?',
    answer:
      'Yes. We design and build websites and online stores, and we also run Search Engine Optimization, Social Media Marketing, Lead Generation, and Google/Meta Ads Management so everything works smoothly together.',
  },
  {
    id: 'faq-who',
    question: 'Which industries do you work with?',
    answer:
      'We work with growing businesses and established brands across Business, Real Estate, Sports, Healthcare, Food, Education, E-Commerce, and Beauty.',
  },
  {
    id: 'faq-process',
    question: 'How does your process work once we decide to start?',
    answer:
      'We keep things simple in four steps: Understand your business, Identify what will make the biggest difference, Build your website or campaigns, and Improve results over time with clear, easy-to-read updates.',
  },
  {
    id: 'faq-ownership',
    question: 'Do we keep full ownership of our website, social accounts, and ad accounts?',
    answer:
      'Yes, 100%. Your website code, domain, social pages, ad accounts, and customer leads always belong completely to you.',
  },
  {
    id: 'faq-start',
    question: 'How do we get started with BrightPeak?',
    answer:
      'Book a free exploration call using the contact form or message us directly on WhatsApp. Tell us a little about your business and what you want to grow, and we will walk you through clear, honest next steps.',
  },
];
