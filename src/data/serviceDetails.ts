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
    heroEyebrow: '01 · Web Design & Web Development',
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

  'social-media-marketing': {
    serviceId: 'social-media-marketing',
    heroEyebrow: '02 · Social Media Marketing',
    heroTitle: 'Show up where your customers scroll.',
    heroSubtitle:
      'We plan and run your Instagram, Facebook and LinkedIn pages so your brand stays active, consistent and easy to find.',
    imageDescription: 'A hand holding a phone with a social feed.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Consistent, Active Pages Across Instagram, Facebook, and LinkedIn.',
    offerings: [
      {
        id: 'monthly-content-calendar',
        title: 'A monthly content calendar',
        description:
          'No more last-minute scrambling for what to post. We map out your topics, festival dates, offers, and stories ahead of time every month.',
        includes: [
          'Monthly Topic & Offer Plan',
          'Consistent Posting Schedule',
          'Instagram, Facebook & LinkedIn',
          'Advance Review & Approval',
        ],
      },
      {
        id: 'branded-posts-carousels-reels',
        title: 'Branded posts, carousels and reels',
        description:
          'Eye-catching posts, educational carousels, and short reels designed in your brand style so people recognize your business as they scroll.',
        includes: [
          'Branded Single Posts',
          'Swipeable Carousels',
          'Engaging Short Reels',
          'Clear Captions & Hashtags',
        ],
      },
      {
        id: 'page-setup-profile-polish',
        title: 'Page setup and profile polish',
        description:
          'We clean up your bio, profile photo, highlights, contact buttons, and links so anyone visiting your page trusts you and knows how to reach out.',
        includes: [
          'Clear Bio & Value Statement',
          'Story Highlights & Covers',
          'WhatsApp & Call Action Buttons',
          'Clean Profile Branding',
        ],
      },
      {
        id: 'monthly-performance-summary',
        title: 'A simple monthly performance summary',
        description:
          'At the end of each month, you get an easy-to-read summary showing what grew, which posts people loved most, and how many profile taps or messages came in.',
        includes: [
          'Reach & Follower Growth',
          'Top-Performing Reels & Posts',
          'Profile Visits & Message Taps',
          'Next Month Action Plan',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Staying Active and Trustworthy Where Your Buyers Spend Time.',
    pillarsSubtitle:
      'Customers check your social pages to see if you are active, genuine, and easy to talk to.',
    pillars: [
      {
        title: 'Steady Rhythm Over Random Bursts',
        description:
          'Showing up week after week builds familiarity and trust far better than posting once in a while.',
      },
      {
        title: 'Looks Like Your Brand',
        description:
          'Clean colors, readable fonts, and consistent styling across every post, carousel, and reel.',
      },
      {
        title: 'Polished First Impression',
        description:
          'A complete bio, organized story highlights, and working contact buttons turn profile visitors into enquiries.',
      },
      {
        title: 'Reels & Carousels People Save',
        description:
          'Content focused on real customer questions, behind-the-scenes proof, and helpful showcases.',
      },
      {
        title: 'Easy Approval Workflow',
        description:
          'Review your monthly calendar in advance so you stay in control without spending hours managing pages.',
      },
      {
        title: 'Plain-English Monthly Summaries',
        description:
          'Clear numbers showing real engagement and enquiries without confusing agency buzzwords.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Run Your Social Media Month After Month.',
    approachIntro:
      'We handle the planning, design, publishing, and reporting so your pages stay alive while you run your business.',
    approachSteps: [
      {
        step: '01',
        title: 'Polish your profiles',
        description:
          'We set up or refresh your Instagram, Facebook, and LinkedIn bios, highlights, and contact links.',
      },
      {
        step: '02',
        title: 'Plan the monthly calendar',
        description:
          'We map out the month’s posts, carousels, and reels around your services, products, and offers.',
      },
      {
        step: '03',
        title: 'Create & publish consistently',
        description:
          'We design, caption, and schedule every post on time so your brand never goes quiet.',
      },
      {
        step: '04',
        title: 'Share a simple monthly summary',
        description:
          'We review what worked best and use those insights to make next month even stronger.',
      },
    ],
    approachClosing:
      'Your social pages stay active, consistent, and ready whenever a customer looks you up.',
  },

  'content-creation': {
    serviceId: 'content-creation',
    heroEyebrow: '03 · Content Creation',
    heroTitle: 'Words, photos and videos that sound like you.',
    heroSubtitle:
      'We create the website copy, posters and short videos that explain what you do and why customers should choose you.',
    imageDescription: "A creator's desk with a camera, laptop and notebook.",
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Clear Writing, Posters, and Short Videos in Kannada and English.',
    offerings: [
      {
        id: 'website-and-blog-writing',
        title: 'Website and blog writing',
        description:
          'Clear, friendly writing for your home page, service pages, product descriptions, and helpful articles that answer customer questions without stiff corporate jargon.',
        includes: [
          'Website Page Copy',
          'Service & Product Descriptions',
          'Helpful Blog Articles',
          'Customer FAQ Writing',
        ],
      },
      {
        id: 'posters-and-social-graphics',
        title: 'Posters and social graphics',
        description:
          'Sharp digital posters, offer banners, festival greetings, and WhatsApp/social graphics that are easy to read at a glance and ready to share.',
        includes: [
          'Offer & Launch Posters',
          'Social Media Carousels',
          'WhatsApp Status & Shareables',
          'Brochure & Menu Layouts',
        ],
      },
      {
        id: 'short-videos-and-reels',
        title: 'Short videos and reels',
        description:
          'Crisp short-form videos and reels with clean captions, hooks, and pacing that showcase your work, products, or team in under 60 seconds.',
        includes: [
          'Reel Scripting & Hooks',
          'Clean Video Editing & Cuts',
          'On-Screen Subtitles',
          'Product & Service Showcases',
        ],
      },
      {
        id: 'kannada-and-english-content',
        title: 'Content in Kannada and English',
        description:
          'Every piece of writing, poster, or short video can be crafted in natural Kannada, clear English, or both—so your message lands warmly with local customers.',
        includes: [
          'Natural Kannada Copywriting',
          'Clear Everyday English',
          'Bilingual Posters & Subtitles',
          'Local Cultural Relevance',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Content That Sounds Human and Explains Why to Choose You.',
    pillarsSubtitle:
      'People connect with businesses that speak clearly, show real work, and respect their time.',
    pillars: [
      {
        title: 'Sounds Like Your Business',
        description:
          'We write in your natural tone of voice—warm, direct, and honest—never robotic filler.',
      },
      {
        title: 'Fluent in Kannada & English',
        description:
          'Genuine Kannada and simple English written for real readers rather than awkward machine translations.',
      },
      {
        title: 'Visuals That Read Instantly',
        description:
          'Posters and graphics with clean hierarchy so customers grasp your offer in two seconds.',
      },
      {
        title: 'Short Videos Built for Mobile',
        description:
          'Vertical reels with clear captions so viewers understand your message even with the sound off.',
      },
      {
        title: 'Answers Real Buyer Questions',
        description:
          'Every page, blog post, and video focuses on what customers want to know before they buy.',
      },
      {
        title: 'Ready Across All Channels',
        description:
          'Use your copy, posters, and videos across your website, Instagram, WhatsApp, and ads.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Create Content for Your Brand.',
    approachIntro:
      'From understanding your voice to delivering ready-to-publish writing, posters, and reels.',
    approachSteps: [
      {
        step: '01',
        title: 'Learn your voice & offers',
        description:
          'We talk through what makes your business special and the common questions customers ask you.',
      },
      {
        step: '02',
        title: 'Script & draft in Kannada/English',
        description:
          'We write clear website copy, poster headlines, and short video scripts in English, Kannada, or both.',
      },
      {
        step: '03',
        title: 'Design posters & edit reels',
        description:
          'We produce clean graphics and short videos formatted for mobile screens and fast sharing.',
      },
      {
        step: '04',
        title: 'Review & publish',
        description:
          'You review everything easily, and we refine and deliver ready-to-use files for your site and pages.',
      },
    ],
    approachClosing:
      'You get words, photos, posters, and videos that sound genuinely like you and win customer trust.',
  },

  'analytics-tracking': {
    serviceId: 'analytics-tracking',
    heroEyebrow: '04 · Analytics & Tracking',
    heroTitle: "Know what's working. Stop guessing.",
    heroSubtitle:
      'We set up tracking so you can see where visitors come from, what they click, and which enquiries become customers.',
    imageDescription: 'A dashboard with charts on a screen.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Clear Visibility From First Website Visit to Real Customer Enquiry.',
    offerings: [
      {
        id: 'ga4-search-console-setup',
        title: 'Google Analytics and Search Console setup',
        description:
          'We configure Google Analytics and Google Search Console properly so you can see how many people visit, which pages they read, and what searches brought them to you.',
        includes: [
          'Google Analytics 4 Setup',
          'Google Search Console Linking',
          'Search Keyword Visibility',
          'Clean Traffic Filtering',
        ],
      },
      {
        id: 'call-whatsapp-form-tracking',
        title: 'Call, WhatsApp and form tracking',
        description:
          'Page views alone do not pay the bills. We track every phone call tap, WhatsApp button click, and enquiry form submission so you know which channels bring real leads.',
        includes: [
          'Phone Call Click Tracking',
          'WhatsApp Tap Tracking',
          'Enquiry Form Conversion Events',
          'Source Attribution (Google/Social/Ads)',
        ],
      },
      {
        id: 'clear-dashboard',
        title: 'A clear dashboard',
        description:
          'One simple, clutter-free dashboard showing your visitors, top pages, search terms, calls, and WhatsApp enquiries at a glance without digging through menus.',
        includes: [
          'Live Visual Dashboard',
          'Visitors & Top Channels',
          'Calls, WhatsApp & Forms Count',
          'Mobile vs. Desktop Breakdown',
        ],
      },
      {
        id: 'plain-language-monthly-report',
        title: 'A monthly report in plain language',
        description:
          'Every month, we send a short, human summary explaining what went up, where your best enquiries came from, and what we recommend focusing on next.',
        includes: [
          'Plain-English Monthly Summary',
          'What Worked & Why',
          'Lead & Enquiry Breakdown',
          'Clear Next-Step Recommendations',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Numbers That Make Sense to Business Owners, Not Just Data Geeks.',
    pillarsSubtitle:
      'Good tracking replaces guesswork with calm, confident decisions about your website and marketing.',
    pillars: [
      {
        title: 'Tracks Real Enquiries',
        description:
          'Measures phone taps, WhatsApp messages, and form completions—the actions that actually bring business.',
      },
      {
        title: 'Shows Where Customers Come From',
        description:
          'See clearly how many people found you via Google search, Google Maps, Instagram, or paid ads.',
      },
      {
        title: 'One Clutter-Free Dashboard',
        description:
          'No twenty-tab spreadsheets—just the key charts that show how your business is performing online.',
      },
      {
        title: 'Written in Plain Language',
        description:
          'Monthly reports explain what happened in everyday words so you never have to decode technical acronyms.',
      },
      {
        title: 'Protects Your Marketing Budget',
        description:
          'When you know which page or campaign brings enquiries, you stop wasting money on what does not.',
      },
      {
        title: 'Full Account Access',
        description:
          'Your Google Analytics, Search Console, and dashboard belong to your business 100%.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Set Up Your Tracking and Reporting.',
    approachIntro:
      'We install everything cleanly behind the scenes and hand you a dashboard you will actually enjoy checking.',
    approachSteps: [
      {
        step: '01',
        title: 'Audit your current setup',
        description:
          'We check your website, buttons, forms, and existing analytics to see what is missing or broken.',
      },
      {
        step: '02',
        title: 'Connect Analytics & Search Console',
        description:
          'We set up Google Analytics and Search Console and track every call, WhatsApp tap, and form.',
      },
      {
        step: '03',
        title: 'Build your clear dashboard',
        description:
          'We organize your most important numbers into one clean view you can check anytime.',
      },
      {
        step: '04',
        title: 'Send plain-language monthly reports',
        description:
          'Each month, we summarize what is working and what to improve next in simple, honest words.',
      },
    ],
    approachClosing:
      'You stop guessing and always know how your website and marketing are performing.',
  },

  seo: {
    serviceId: 'seo',
    heroEyebrow: '05 · SEO (Search Engine Optimization)',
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

  'ads-management': {
    serviceId: 'ads-management',
    heroEyebrow: '06 · Ads Management',
    heroTitle: 'Pay for clicks that turn into customers.',
    heroSubtitle:
      'We set up and manage Google and Meta (Instagram and Facebook) ads with a clear budget, so you reach people who are ready to buy.',
    trustNote:
      'Transparent billing: Your ad budget is paid directly to Google and Meta and is separate from our management fee.',
    imageDescription: 'A phone showing an ad with a rising growth arrow.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Managed Google and Meta Ads With Clear Budgets and Real Tracking.',
    offerings: [
      {
        id: 'campaign-setup-and-targeting',
        title: 'Campaign setup and targeting',
        description:
          'We structure your Google Search and Meta (Instagram and Facebook) campaigns around the right locations, interests, and buyer search terms so your ads reach real prospects.',
        includes: [
          'Google Search & Local Ads',
          'Instagram & Facebook Ads',
          'City, Radius & Audience Targeting',
          'Retargeting Warm Visitors',
        ],
      },
      {
        id: 'ad-creatives-and-copy',
        title: 'Ad creatives and copy',
        description:
          'We write clear, persuasive ad headlines and design scroll-stopping posters and video ads—in English or Kannada—that make people want to click and enquire.',
        includes: [
          'Ad Headlines & Descriptions',
          'Poster & Carousel Ad Creatives',
          'Short Video & Reel Ads',
          'Kannada & English Ad Options',
        ],
      },
      {
        id: 'weekly-budget-tuning',
        title: 'Weekly budget tuning',
        description:
          'We do not just set up ads and forget them. Every week, we pause underperforming ads and shift your budget toward the keywords and creatives bringing actual enquiries.',
        includes: [
          'Weekly Performance Checks',
          'Pausing Wasted Clicks',
          'Negative Keyword Cleanup',
          'Shifting Spend to Winners',
        ],
      },
      {
        id: 'conversion-tracking-and-reports',
        title: 'Conversion tracking and reports',
        description:
          'We track which ads lead to phone calls, WhatsApp messages, and form enquiries, and share straightforward reports showing what your budget produced.',
        includes: [
          'Call & WhatsApp Ad Tracking',
          'Google & Meta Pixel Setup',
          'Cost-Per-Enquiry Tracking',
          'Clear Monthly Ad Reports',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES IT WORK',
    pillarsTitle: 'Clear Budgets, Direct Platform Payments, and Weekly Tuning.',
    pillarsSubtitle:
      'Your ad budget is paid directly to Google and Meta and is separate from our fee—so every rupee is accounted for.',
    pillars: [
      {
        title: '100% Transparent Ad Spend',
        description:
          'You pay your ad budget directly to Google and Meta—never hidden inside a bundled agency markup.',
      },
      {
        title: 'Reaches Ready-to-Buy People',
        description:
          'Target people searching on Google right now or scrolling Instagram and Facebook in your area.',
      },
      {
        title: 'Creatives That Stop the Scroll',
        description:
          'Sharp ad visuals and clear copy that explain your offer and invite immediate action.',
      },
      {
        title: 'Tuned Every Single Week',
        description:
          'Weekly budget adjustments cut wasted clicks and focus your spend on what converts.',
      },
      {
        title: 'Tracked to Real Enquiries',
        description:
          'Conversion tracking connects ad clicks directly to calls, WhatsApp chats, and bookings.',
      },
      {
        title: 'You Own Your Ad Accounts',
        description:
          'All campaigns run inside your own Google and Meta ad accounts with full visibility.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'How We Launch and Tune Your Ad Campaigns.',
    approachIntro:
      'A disciplined process designed to protect your budget and bring in qualified customer enquiries.',
    approachSteps: [
      {
        step: '01',
        title: 'Set your goal & clear budget',
        description:
          'We agree on your target audience, offer, and monthly ad budget (paid directly to the platforms).',
      },
      {
        step: '02',
        title: 'Build campaigns, creatives & tracking',
        description:
          'We create your ads, set up targeting on Google or Meta, and test conversion tracking before launch.',
      },
      {
        step: '03',
        title: 'Tune budgets weekly',
        description:
          'Every week we review results, cut weak ads, and put more budget behind the best performers.',
      },
      {
        step: '04',
        title: 'Report results in plain language',
        description:
          'You see exactly how much was spent, how many clicks came in, and how many enquiries were generated.',
      },
    ],
    approachClosing:
      'Clear budgets, weekly tuning, and ads focused on clicks that turn into real customers.',
  },

  'digital-support': {
    serviceId: 'digital-support',
    heroEyebrow: '04 · Domain, Hosting & Digital Support',
    heroTitle: 'Zero technical headaches after launch—we keep your entire digital presence running.',
    heroSubtitle:
      'We handle domain renewals, high-speed cloud hosting, SSL certificates, daily backups, and priority content or banner updates while 100% ownership stays in your business name.',
    trustNote:
      '100% Ownership Guarantee: Your domain name, website code, and cloud accounts always remain registered in your business name.',
    imageDescription: 'Cloud hosting shield with active SSL lock, automated backups, and 99.98% uptime monitor.',
    whatWeDoEyebrow: 'WHAT YOU GET',
    whatWeDoTitle: 'Complete Post-Launch Peace of Mind Under One Roof.',
    offerings: [
      {
        id: 'domain-dns-renewal',
        title: 'Domain registration, DNS & renewal protection',
        description:
          'We register and configure your domain in your business name, manage DNS records, and handle renewals proactively so your website or business email never goes offline.',
        includes: [
          '100% Client-Owned Domain',
          'DNS & Business Email Routing',
          'Proactive Renewal Alerts',
          'Subdomain & Redirect Setup',
        ],
      },
      {
        id: 'cloud-hosting-ssl-backups',
        title: 'High-speed cloud hosting, SSL & daily backups',
        description:
          'Your website runs on global edge cloud servers with active HTTPS/SSL encryption and automated daily backups—keeping pages fast and recoverable at all times.',
        includes: [
          'Global Edge CDN Hosting',
          'Active SSL / HTTPS Lock',
          'Automated Daily Backups',
          '99.98% Uptime Monitoring',
        ],
      },
      {
        id: 'priority-content-updates',
        title: 'Priority content, pricing & offer banner updates',
        description:
          'Launching a festive offer, updating prices, or adding new team members? Send us a quick WhatsApp message and we update your live pages cleanly without breaking your layout.',
        includes: [
          'Seasonal Offer Banners',
          'Service & Price List Updates',
          'New Photo & Testimonial Uploads',
          'Fast WhatsApp Turnaround',
        ],
      },
      {
        id: 'security-speed-health-checks',
        title: 'Monthly speed, security & tracking health checks',
        description:
          'We continuously check mobile load speed, security patches, broken links, and WhatsApp/call conversion triggers so your ad campaigns never hit a broken page.',
        includes: [
          'Core Web Vitals Speed Checks',
          'Security & Dependency Patching',
          'Form & WhatsApp Trigger Tests',
          'Plain-Language Health Summary',
        ],
      },
    ],
    pillarsEyebrow: 'WHY ONGOING SUPPORT MATTERS',
    pillarsTitle: 'Focus on Running Your Business While We Guard Your Online Storefront.',
    pillarsSubtitle:
      'Every technical task is handled proactively—without locking you into proprietary systems.',
    pillars: [
      {
        title: '100% Ownership Always',
        description:
          'Even when we manage hosting and renewals for your convenience, every asset belongs to you.',
      },
      {
        title: 'Zero Renewal Surprises',
        description:
          'Never lose traffic to an expired domain or a lapsed SSL security warning again.',
      },
      {
        title: 'Fast Turnaround Updates',
        description:
          'Keep your website fresh with quick updates to banners, offers, and service pages.',
      },
      {
        title: 'Protected Ad Spend',
        description:
          'Continuous uptime and form checks ensure paid clicks never land on an offline page.',
      },
      {
        title: 'Daily Cloud Backups',
        description:
          'Automated restore points protect your website files and content around the clock.',
      },
      {
        title: 'One Accountable Team',
        description:
          'The same engineers who built your site maintain and improve it month after month.',
      },
    ],
    approachEyebrow: 'OUR SUPPORT WORKFLOW',
    approachTitle: 'How We Keep Your Website Fast, Secure, and Updated.',
    approachIntro:
      'A proactive maintenance loop that prevents problems before your customers ever notice them.',
    approachSteps: [
      {
        step: '01',
        title: 'Register & lock in your name',
        description:
          'We set up your domain, SSL certificate, and cloud hosting with your business as the legal owner.',
      },
      {
        step: '02',
        title: 'Automate backups & uptime alerts',
        description:
          'We enable daily snapshots and 24/7 uptime monitoring across all key pages.',
      },
      {
        step: '03',
        title: 'Ship updates on request',
        description:
          'Message us whenever you need new banners, photos, or copy changes and we publish them promptly.',
      },
      {
        step: '04',
        title: 'Monthly speed & security audit',
        description:
          'We verify mobile PageSpeed, SSL validity, and conversion tracking every month.',
      },
    ],
    approachClosing:
      'Total technical peace of mind with 100% ownership and fast human support.',
  },
};
