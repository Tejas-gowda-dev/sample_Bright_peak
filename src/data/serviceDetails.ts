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
    heroEyebrow: 'Services · Web Design & Web Development',
    heroTitle: 'Websites & Online Stores Built to Help Your Business Grow.',
    heroSubtitle:
      "You focus on running your business. We'll design and build a clean, fast website that makes people trust you right away and turns everyday visitors into real inquiries and orders.",
    whatWeDoEyebrow: 'WHAT WE DO',
    whatWeDoTitle: 'Web Solutions Built Around What Your Customers Need.',
    offerings: [
      {
        id: 'business-websites',
        title: 'Business Websites',
        description:
          'Give your business a clean, modern home online that explains what you do in simple words, builds trust immediately, and makes it effortless for people to contact you.',
        includes: [
          'Website Planning',
          'Clean UI/UX Design',
          'Mobile-Friendly Development',
          'Clear Service Pages',
          'Contact & Inquiry Forms',
          'WhatsApp Chat Button',
        ],
      },
      {
        id: 'ecommerce-websites',
        title: 'Online Stores (E-Commerce)',
        description:
          'Build an online store that makes browsing products, checking out, and managing orders smooth and stress-free for both your shoppers and your team.',
        includes: [
          'Store Design & Setup',
          'Clear Product Pages',
          'Smooth Cart & Checkout',
          'Payment Gateway Integration',
          'Order Management',
          'Mobile Shopping Speed',
        ],
      },
      {
        id: 'landing-pages',
        title: 'Landing Pages',
        description:
          'Give a specific offer, service, or ad campaign its own focused page designed to explain the benefit quickly and encourage visitors to take action.',
        includes: [
          'Focused Offer Layout',
          'Clear Headline & Copy',
          'Strong Call-to-Action',
          'Quick Lead Forms',
          'Ad-Ready Tracking',
          'Fast Mobile Load',
        ],
      },
      {
        id: 'ui-ux-design',
        title: 'UI/UX & Website Redesign',
        description:
          'Refresh an outdated or confusing website so visitors can find answers effortlessly and feel confident choosing your business over competitors.',
        includes: [
          'Easy Navigation',
          'Clean Page Layouts',
          'Mobile & Tablet Polish',
          'Readable Typography',
          'Interactive Previews',
          'Usability Fixes',
        ],
      },
      {
        id: 'web-applications',
        title: 'Custom Web Tools & Portals',
        description:
          'Build practical booking pages, customer portals, or custom dashboards that save your team hours of back-and-forth every week.',
        includes: [
          'Booking & Appointment Flows',
          'Client Portals',
          'Simple Admin Dashboards',
          'Interactive Calculators',
          'User Accounts',
          'CRM & Tool Connections',
        ],
      },
      {
        id: 'website-maintenance',
        title: 'Website Care & Support',
        description:
          'Keep your website fast, safe, and freshly updated after launch—so you never have to worry about broken pages or technical headaches.',
        includes: [
          'Regular Updates',
          'Quick Bug Fixes',
          'Speed Checks',
          'Security & Backups',
          'Text & Image Updates',
          'Friendly Human Support',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES A WEBSITE WORK',
    pillarsTitle: 'More Than Good Looks. A Website That Actually Brings Business.',
    pillarsSubtitle: 'A great website brings several simple things together so visitors feel comfortable taking the next step.',
    pillars: [
      {
        title: 'Clear, Everyday Words',
        description:
          'Visitors understand what you offer, who it is for, and why it helps them within the first few seconds.',
      },
      {
        title: 'Easy to Browse on Any Phone',
        description:
          'Most customers visit from their phone first—so every page, button, and form feels natural on small screens.',
      },
      {
        title: 'Fast & Reliable Loading',
        description:
          'Pages open quickly without lag or broken layouts, keeping impatient visitors engaged instead of clicking away.',
      },
      {
        title: 'Built Ready for Google',
        description:
          'Clean structure, proper headings, and fast speeds give your site a strong head start on Google search.',
      },
      {
        title: 'Simple Next Steps',
        description:
          'Whether it is booking a call, sending a WhatsApp message, or buying a product, taking action is always obvious.',
      },
      {
        title: 'Connected to Your Workflow',
        description:
          'Every form and inquiry links smoothly with your email, WhatsApp, or CRM so you can reply fast.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'Every Great Website Starts With Understanding Your Business.',
    approachIntro:
      'Before choosing colors or layouts, we take time to learn what your customers care about and what you want your website to achieve.',
    approachSteps: [
      {
        step: '01',
        title: 'Understand your business',
        description:
          'We listen to your goals, learn about your customers, and look at what is working or holding your current site back.',
      },
      {
        step: '02',
        title: 'Plan a clear layout',
        description:
          'We organize your pages, headlines, and contact buttons so visitors always know where to look and what to do next.',
      },
      {
        step: '03',
        title: 'Design and build',
        description:
          'We craft a clean, modern website that loads fast, looks great on mobile and desktop, and reflects your brand honestly.',
      },
      {
        step: '04',
        title: 'Launch and support',
        description:
          'We test every form and screen before going live, and stay available afterward to keep things running smoothly.',
      },
    ],
    approachClosing:
      'The result is a website you feel proud to share—and one that works hard to bring you new customers.',
  },

  seo: {
    serviceId: 'seo',
    heroEyebrow: 'Services · Search Engine Optimization',
    heroTitle: 'Show Up on Google When Real Customers Are Searching for You.',
    heroSubtitle:
      'Every day, people search Google for the exact service or product you sell. We make your website clear, fast, and easy for Google to recommend—so customers find you naturally without paying for every single click.',
    whatWeDoEyebrow: 'WHAT WE DO',
    whatWeDoTitle: 'Practical SEO Built Around Real Customer Searches.',
    offerings: [
      {
        id: 'keyword-research',
        title: 'Customer Search Research',
        description:
          'We find the exact words and questions your real customers type into Google when they are ready to buy, book, or hire—not random high-volume terms that never convert.',
        includes: [
          'Buyer Keyword Mapping',
          'Local Search Terms',
          'Competitor Gap Check',
          'Service Page Topics',
          'Customer Question Lists',
          'Priority Action Plan',
        ],
      },
      {
        id: 'local-seo',
        title: 'Local SEO & Google Maps',
        description:
          'Help nearby customers discover your store, clinic, office, or studio right on Google Maps and local search results when they look for someone close by.',
        includes: [
          'Google Business Profile Setup',
          'Google Maps Optimization',
          'Local Service Pages',
          'Review Growth Guidance',
          'Accurate Business Listings',
          'Call & Direction Tracking',
        ],
      },
      {
        id: 'on-page-seo',
        title: 'On-Page SEO & Clear Copy',
        description:
          'Improve your page titles, headings, service descriptions, and internal links so both Google and real human visitors immediately understand what each page offers.',
        includes: [
          'Page Titles & Descriptions',
          'Clean Heading Structure',
          'Helpful Service Content',
          'Image Optimization',
          'Smart Internal Links',
          'FAQ Sections',
        ],
      },
      {
        id: 'technical-seo',
        title: 'Technical Health & Site Speed',
        description:
          'Fix the behind-the-scenes issues that quietly hold rankings back—like slow pages, broken links, missing sitemaps, or mobile layout problems.',
        includes: [
          'Page Speed Improvements',
          'Mobile Usability Fixes',
          'XML Sitemap & Indexing',
          'Broken Link Cleanup',
          'Structured Schema Markup',
          'Google Search Console Setup',
        ],
      },
      {
        id: 'content-seo',
        title: 'Helpful Guides & Content',
        description:
          'Publish clear, honest articles and answers that address the questions buyers ask before choosing a business—building trust while bringing steady organic traffic.',
        includes: [
          'Topic Planning',
          'Plain-Language Guides',
          'Service Comparison Pages',
          'Answer-Ready FAQs',
          'Content Refreshes',
          'Reader-First Formatting',
        ],
      },
      {
        id: 'seo-reporting',
        title: 'Simple Monthly Progress Reports',
        description:
          'No confusing spreadsheets full of jargon. Each month you see what improved, which searches brought visitors, and what we are working on next.',
        includes: [
          'Keyword Ranking Updates',
          'Organic Traffic Growth',
          'Calls & Form Inquiries',
          'Top Performing Pages',
          'Plain-English Summary',
          'Next Month Priorities',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES SEO WORK',
    pillarsTitle: 'No Tricks. Just Clear Foundations That Keep Paying Off.',
    pillarsSubtitle: 'Good SEO is simple: make it easy for Google to trust your website and easy for visitors to get their answer.',
    pillars: [
      {
        title: 'Right Buyer Keywords',
        description:
          'We focus on searches from people actively looking to hire or buy—not empty clicks that leave in two seconds.',
      },
      {
        title: 'Helpful Human Content',
        description:
          'Pages written clearly for real people naturally perform better on Google and turn more readers into inquiries.',
      },
      {
        title: 'Strong Local Presence',
        description:
          'Showing up on Google Maps with clear details and strong reviews makes nearby customers choose you first.',
      },
      {
        title: 'Fast, Clean Website',
        description:
          'Google rewards sites that load quickly, work smoothly on mobile phones, and have zero broken paths.',
      },
      {
        title: 'Honest Trust Signals',
        description:
          'Consistent business info, clear contact details, and helpful answers tell Google your business is dependable.',
      },
      {
        title: 'Long-Term Compounding Value',
        description:
          'Unlike ads that stop the day you pause spending, strong search rankings keep bringing visitors month after month.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'Step-by-Step Search Growth You Can Actually Understand.',
    approachIntro:
      'We keep SEO transparent and practical—fixing what matters most first and building steady visibility over time.',
    approachSteps: [
      {
        step: '01',
        title: 'Check where you stand',
        description:
          'We audit your website, Google Business Profile, and current search visibility to see what is holding you back.',
      },
      {
        step: '02',
        title: 'Map what buyers search',
        description:
          'We list the exact everyday words your customers use and match them to the right pages on your site.',
      },
      {
        step: '03',
        title: 'Fix and optimize',
        description:
          'We clean up speed and technical issues, polish your pages, and publish helpful content that answers buyer questions.',
      },
      {
        step: '04',
        title: 'Track and keep growing',
        description:
          'Every month we share simple updates on your rankings and inquiries, then build on what is working best.',
      },
    ],
    approachClosing:
      'The result is steady, trustworthy Google visibility that brings qualified customers straight to your business.',
  },

  'social-media-marketing': {
    serviceId: 'social-media-marketing',
    heroEyebrow: 'Services · Social Media Marketing',
    heroTitle: 'Build a Real Presence People Recognize, Trust, and Message.',
    heroSubtitle:
      'Your social media pages are like your everyday shop window. We plan your content, create engaging posts and reels in a natural human voice, and keep your brand showing up consistently so followers turn into real customers.',
    whatWeDoEyebrow: 'WHAT WE DO',
    whatWeDoTitle: 'Consistent Social Content That Sounds Like a Real Brand.',
    offerings: [
      {
        id: 'social-strategy',
        title: 'Monthly Content Planning',
        description:
          'No last-minute scrambling for what to post. We create a clear monthly plan tied to your services, seasonal offers, and the questions your audience actually cares about.',
        includes: [
          'Platform Focus Plan',
          'Monthly Content Calendar',
          'Content Pillars & Themes',
          'Offer & Festival Planning',
          'Audience Research',
          'Clear Approval Workflow',
        ],
      },
      {
        id: 'reels-visuals',
        title: 'Posts, Carousels & Short-Form Reels',
        description:
          'Create clean, eye-catching graphics, swipeable carousels, and short videos designed to stop the scroll and show your products or work at their very best.',
        includes: [
          'Instagram & Facebook Reels',
          'Educational Carousels',
          'Brand-Matched Graphics',
          'Product & Service Spotlights',
          'Story Templates',
          'Clean Visual Consistency',
        ],
      },
      {
        id: 'captions-voice',
        title: 'Human Captions & Brand Voice',
        description:
          'Write warm, relatable captions that speak like a helpful human—not robotic corporate filler—encouraging people to save, comment, and send a message.',
        includes: [
          'Natural Copywriting',
          'Clear Hooks & Takeaways',
          'Smart Hashtag Research',
          'Strong Call-to-Action',
          'Profile Bio Optimization',
          'Link-in-Bio Cleanup',
        ],
      },
      {
        id: 'account-management',
        title: 'Scheduling & Consistent Posting',
        description:
          'Stay active week after week without taking time away from running your business. We schedule posts at the right times and keep your grid looking sharp.',
        includes: [
          'Consistent Weekly Posting',
          'Best-Time Scheduling',
          'Grid Aesthetics',
          'Highlight Covers & Setup',
          'Cross-Platform Publishing',
          'Zero Missed Weeks',
        ],
      },
      {
        id: 'community-engagement',
        title: 'Community Care & Inbox Guidance',
        description:
          'Social media works best when it is two-way. We help keep comments active and guide interested DMs smoothly toward your booking page or WhatsApp.',
        includes: [
          'Comment Replies',
          'DM Conversation Starters',
          'FAQ Quick Replies',
          'Audience Polls & Stories',
          'Customer Shoutouts',
          'Lead Handoff to Sales',
        ],
      },
      {
        id: 'social-insights',
        title: 'Clear Monthly Growth Insights',
        description:
          'See in plain words which reels, posts, and topics brought the most reach, profile visits, and messages—so every month gets smarter than the last.',
        includes: [
          'Reach & Views Summary',
          'Top Performing Posts',
          'Profile Visits & Clicks',
          'Follower Growth Tracking',
          'Audience Feedback Notes',
          'Next Month Improvements',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES SOCIAL MEDIA WORK',
    pillarsTitle: 'Real Connection Over Random Posting.',
    pillarsSubtitle: 'People follow and buy from brands that feel genuine, helpful, and easy to recognize.',
    pillars: [
      {
        title: 'Natural Human Voice',
        description:
          'People connect with people—so we write in warm, everyday language your audience actually enjoys reading.',
      },
      {
        title: 'Scroll-Stopping Visuals',
        description:
          'Clean design and well-paced reels grab attention in the first two seconds and make your brand look polished.',
      },
      {
        title: 'Showing Up Consistently',
        description:
          'Regular posting builds familiarity, so when a follower finally needs what you offer, your name comes to mind first.',
      },
      {
        title: 'Content Worth Saving',
        description:
          'Sharing useful tips, real behind-the-scenes moments, and clear answers earns organic reach without feeling pushy.',
      },
      {
        title: 'Active Community Care',
        description:
          'Replying thoughtfully to comments and messages shows customers there is a caring, responsive team behind the page.',
      },
      {
        title: 'Clear Path to Reach You',
        description:
          'Every profile, story, and post makes it effortless for interested followers to visit your website or message you.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'Simple, Organized Social Media You Never Have to Chase.',
    approachIntro:
      'We handle the planning, creation, and consistency while keeping you involved through easy monthly approvals.',
    approachSteps: [
      {
        step: '01',
        title: 'Learn your brand',
        description:
          'We get to know your tone, visual style, best-selling offers, and what makes customers love working with you.',
      },
      {
        step: '02',
        title: 'Plan the month ahead',
        description:
          'We share a clear monthly calendar of post and reel ideas so you always know what is coming next.',
      },
      {
        step: '03',
        title: 'Create and publish',
        description:
          'Once you approve, we design the visuals, edit the reels, write the captions, and publish everything on schedule.',
      },
      {
        step: '04',
        title: 'Review and refine',
        description:
          'We check what people watched, saved, and messaged about, then do more of what drives real results.',
      },
    ],
    approachClosing:
      'The result is a vibrant, trustworthy social presence that grows your reputation while you focus on your business.',
  },

  'lead-generation': {
    serviceId: 'lead-generation',
    heroEyebrow: 'Services · Lead Generation',
    heroTitle: 'A Steady Flow of Interested Customers Ready to Talk to You.',
    heroSubtitle:
      'Growing a business gets stressful when inquiries come in randomly. We build clear offer pages, targeted campaigns, and fast follow-up paths that bring qualified people straight to your phone, inbox, or WhatsApp.',
    whatWeDoEyebrow: 'WHAT WE DO',
    whatWeDoTitle: 'Practical Lead Systems Focused on Quality Inquiries.',
    offerings: [
      {
        id: 'offer-landing-pages',
        title: 'High-Converting Offer Pages',
        description:
          'Instead of sending interested buyers to a crowded homepage, we build focused pages that answer their key questions and invite them to book a call or request a quote.',
        includes: [
          'Clear Value Headline',
          'Trust & Proof Sections',
          'Short, Easy Inquiry Forms',
          'Direct WhatsApp Option',
          'Mobile-First Layout',
          'Conversion Testing',
        ],
      },
      {
        id: 'lead-funnels',
        title: 'Lead Magnets & Simple Funnels',
        description:
          'Give curious visitors a helpful reason to raise their hand—like a free consultation, property brochure, price guide, or quick audit—before they are ready to commit.',
        includes: [
          'Free Call / Demo Flows',
          'Brochure & Guide Downloads',
          'Quick Quote Calculators',
          'Thank-You Page Next Steps',
          'Email Confirmation Notes',
          'Warm-Up Touchpoints',
        ],
      },
      {
        id: 'whatsapp-capture',
        title: 'WhatsApp & Instant Call Capture',
        description:
          'Many customers prefer sending a quick message over filling out a long form. We set up clean click-to-WhatsApp and call flows that start real conversations immediately.',
        includes: [
          'Click-to-WhatsApp Flows',
          'Pre-Filled Inquiry Prompts',
          'One-Tap Mobile Call Buttons',
          'Calendar Call Booking',
          'Lead Qualification Questions',
          'Instant Team Alerts',
        ],
      },
      {
        id: 'lead-filtering',
        title: 'Better Lead Quality Filtering',
        description:
          'Save your team from chasing people who are not a fit. Smart form questions and clearer messaging attract serious buyers while politely filtering out random inquiries.',
        includes: [
          'Smart Qualification Fields',
          'Clear Pricing or Scope Cues',
          'Location & Service Filters',
          'Spam & Junk Prevention',
          'Priority Lead Tagging',
          'Cleaner Sales Calls',
        ],
      },
      {
        id: 'crm-followup',
        title: 'Lead Tracking & Fast Follow-Up',
        description:
          'Stop losing warm inquiries in messy spreadsheets or unread inboxes. Every new lead is organized neatly with instant alerts so your team replies while interest is fresh.',
        includes: [
          'Organized Lead Sheet / CRM',
          'Instant Email & Phone Alerts',
          'Auto-Reply Confirmations',
          'Follow-Up Reminders',
          'Stage Tracking',
          'Zero Missed Inquiries',
        ],
      },
      {
        id: 'lead-attribution',
        title: 'Clear Source & Cost Tracking',
        description:
          'Always know which website page, Google search, social post, or ad brought each lead—so you can put your energy and budget where the best customers come from.',
        includes: [
          'Form & Call Tracking',
          'Channel-by-Channel View',
          'Cost Per Lead Clarity',
          'Conversion Rate Checks',
          'Weekly Lead Summaries',
          'Continuous Optimization',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES LEAD GENERATION WORK',
    pillarsTitle: 'Quality Conversations Beat Empty Clicks Every Time.',
    pillarsSubtitle: 'Reliable lead generation comes down to reaching the right people and making it effortless for them to say hello.',
    pillars: [
      {
        title: 'Reaching the Right Buyers',
        description:
          'We focus on people who actually need your service and fit your ideal customer profile—not random clicks.',
      },
      {
        title: 'Clear Value Upfront',
        description:
          'When prospects immediately see how you help and what happens next, they feel comfortable sharing their details.',
      },
      {
        title: 'Zero-Friction Forms',
        description:
          'Short forms, tap-to-call buttons, and WhatsApp options remove the small annoyances that make people leave.',
      },
      {
        title: 'Fast, Friendly Follow-Up',
        description:
          'Instant alerts and neat lead organization help you reply in minutes—often winning the deal before competitors call back.',
      },
      {
        title: 'Honest Lead Tracking',
        description:
          'You always know how many real inquiries arrived, where they came from, and what each one cost.',
      },
      {
        title: 'Repeatable Month After Month',
        description:
          'Instead of hoping for referrals alone, you have a dependable system you can dial up whenever you want to grow.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'From First Click to Booked Conversation—Without the Guesswork.',
    approachIntro:
      'We build a clean, easy-to-manage path that turns interested strangers into real conversations with your team.',
    approachSteps: [
      {
        step: '01',
        title: 'Define your ideal customer',
        description:
          'We clarify who your best clients are, what problems push them to buy, and what makes a lead truly qualified for you.',
      },
      {
        step: '02',
        title: 'Build the capture path',
        description:
          'We design focused offer pages, clear forms, and WhatsApp touchpoints that make reaching out feel effortless.',
      },
      {
        step: '03',
        title: 'Connect traffic & follow-up',
        description:
          'We drive targeted visitors from search, social, or ads and route every inquiry straight to your team in real time.',
      },
      {
        step: '04',
        title: 'Improve lead quality',
        description:
          'We review which inquiries turn into actual customers and keep refining your pages and targeting for even better results.',
      },
    ],
    approachClosing:
      'The result is a calmer, more predictable pipeline of real people who genuinely want to hear from you.',
  },

  'ads-management': {
    serviceId: 'ads-management',
    heroEyebrow: 'Services · Ads Management',
    heroTitle: 'Smart Google & Meta Ads That Respect Your Budget and Drive Real Sales.',
    heroSubtitle:
      'Paid ads should feel like an investment, not a gamble. We set up, write, design, and manage your Google, Instagram, and Facebook campaigns carefully—cutting wasted spend and focusing your budget on ads that bring genuine leads and orders.',
    whatWeDoEyebrow: 'WHAT WE DO',
    whatWeDoTitle: 'Hands-On Campaign Management Built for Real Returns.',
    offerings: [
      {
        id: 'google-ads',
        title: 'Google Search & Shopping Ads',
        description:
          'Show up right at the top of Google the exact moment someone searches for what you sell—capturing high-intent buyers who are ready to call or purchase today.',
        includes: [
          'Search Campaign Setup',
          'High-Intent Keyword Lists',
          'Negative Keyword Filtering',
          'Clear Ad Copywriting',
          'Call & Location Extensions',
          'Shopping & Performance Max',
        ],
      },
      {
        id: 'meta-ads',
        title: 'Meta (Instagram & Facebook) Ads',
        description:
          'Put your brand, products, or offers in front of the right local or national audience while they scroll Instagram and Facebook—driving messages, leads, and store sales.',
        includes: [
          'Instagram Reels & Feed Ads',
          'Facebook Lead & Traffic Ads',
          'Click-to-WhatsApp Campaigns',
          'Local Radius Targeting',
          'Lookalike Audiences',
          'E-Commerce Catalog Ads',
        ],
      },
      {
        id: 'ad-creatives',
        title: 'Ad Creatives & Persuasive Copy',
        description:
          'Even the best targeting fails with boring ads. We craft clear visuals, short video hooks, and honest copy that grab attention and explain your offer fast.',
        includes: [
          'Static & Carousel Creatives',
          'Short Video Ad Concepts',
          'Benefit-First Headlines',
          'Multiple Message Angles',
          'Fresh Creative Refreshes',
          'Mobile-Sized Formats',
        ],
      },
      {
        id: 'retargeting-ads',
        title: 'Smart Retargeting Campaigns',
        description:
          'Most buyers need to see you more than once before deciding. We gently remind recent website visitors, social engagers, and cart abandoners to come back and finish.',
        includes: [
          'Website Visitor Retargeting',
          'Cart Abandonment Reminders',
          'Instagram Engager Audiences',
          'Testimonial & Proof Ads',
          'Frequency Controls',
          'Higher Conversion Rates',
        ],
      },
      {
        id: 'budget-optimization',
        title: 'Daily Monitoring & Budget Control',
        description:
          'We never "set and forget" your campaigns. We check performance regularly, pause underperforming ads quickly, and shift budget toward the winners.',
        includes: [
          'Daily Spend Checks',
          'A/B Creative Testing',
          'Audience Refinement',
          'Wasted-Click Cleanup',
          'Careful Scaling',
          'Landing Page Feedback',
        ],
      },
      {
        id: 'ads-reporting',
        title: 'Honest, Plain-English Reporting',
        description:
          'You own your ad accounts and see every number clearly: how much was spent, how many leads or sales came in, what each one cost, and what we are improving next.',
        includes: [
          'Pixel & Conversion Setup',
          'Cost Per Lead / Sale View',
          'Return on Ad Spend (ROAS)',
          'Full Ad Account Ownership',
          'Clear Weekly / Monthly Notes',
          'Zero Hidden Fees',
        ],
      },
    ],
    pillarsEyebrow: 'WHAT MAKES PAID ADS WORK',
    pillarsTitle: 'Every Rupee and Dollar Accounted For.',
    pillarsSubtitle: 'Profitable advertising is a mix of clear messaging, accurate tracking, and disciplined daily care.',
    pillars: [
      {
        title: 'Smart Budget Discipline',
        description:
          'We start lean, test carefully, cut what does not convert, and only scale campaigns that prove real returns.',
      },
      {
        title: 'Honest, Attention-Grabbing Ads',
        description:
          'Clear visuals and plain-language benefits outperform loud hype—earning clicks from people who truly want your offer.',
      },
      {
        title: 'Right Audience, Right Moment',
        description:
          'Google catches people actively searching today, while Meta introduces your brand to ideal buyers nearby or nationwide.',
      },
      {
        title: 'Matched Landing Experience',
        description:
          'We make sure the page or WhatsApp chat people land on matches the ad promise so clicks actually turn into inquiries.',
      },
      {
        title: 'Accurate Conversion Tracking',
        description:
          'Proper pixel and Google tracking ensure decisions are based on real leads and orders—never guesswork.',
      },
      {
        title: 'Full Transparency',
        description:
          'Your ad accounts stay in your name, and every report explains results in simple business terms anyone can read.',
      },
    ],
    approachEyebrow: 'OUR APPROACH',
    approachTitle: 'Calm, Methodical Ad Management Built to Scale Safely.',
    approachIntro:
      'We follow a simple four-step rhythm so your campaigns launch cleanly and keep getting more efficient over time.',
    approachSteps: [
      {
        step: '01',
        title: 'Set clear goals & budget',
        description:
          'We agree on what success looks like for you—calls, WhatsApp inquiries, store orders, or booked appointments—and set a comfortable budget.',
      },
      {
        step: '02',
        title: 'Build ads & tracking',
        description:
          'We set up proper conversion tracking, research your audience, and craft clear creatives and copy ready for approval.',
      },
      {
        step: '03',
        title: 'Launch & watch closely',
        description:
          'Once live, we monitor clicks, search terms, and lead costs closely so budget flows toward the best-performing ads.',
      },
      {
        step: '04',
        title: 'Optimize & scale winners',
        description:
          'We refresh creatives, trim wasted spend, share clear updates, and carefully scale what brings steady customers.',
      },
    ],
    approachClosing:
      'The result is paid advertising you can trust—clear numbers, zero guesswork, and steady customer growth.',
  },
};
