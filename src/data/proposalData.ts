export type ServiceCategory = 'demand' | 'trust' | 'conversion';

export interface BranchProfile {
  id: string;
  name: string;
  area: string;
  address: string;
  hours: string;
  mapsUrl: string;
  physicalAsset: string;
}

export interface PainOrGainCard {
  index: string;
  title: string;
  summary: string;
  impactNote: string;
}

export interface AuditItem {
  index: string;
  title: string;
  detail: string;
}

export interface CompetitorEntry {
  id: string;
  name: string;
  positioning: string;
  whyTheySteal: string;
  counterStrategy: string;
}

export interface CoreService {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  category: ServiceCategory;
  classification: string;
  problemSolved: string;
  execution: string;
  commercialOutcome: string;
  connectedTo: string[];
  monthlyPricePkr: number;
  deliverableSummary: string;
}

export interface SearchPillar {
  index: string;
  title: string;
  subtitle: string;
  points: string[];
}

export interface LoyaltyPillar {
  index: string;
  title: string;
  summary: string;
  outcome: string;
}

export interface FunnelStage {
  step: string;
  label: string;
  channel: string;
  objective: string;
}

export interface RoadmapPhase {
  phase: string;
  timeframe: string;
  title: string;
  milestones: string[];
}

export interface AccountabilityPillar {
  index: string;
  title: string;
  metricFocus: string;
  description: string;
}

export interface OptionalAddon {
  index: string;
  title: string;
  scope: string;
  pricingNote: string;
}

export interface ChapterNavMeta {
  id: string;
  number: string;
  shortLabel: string;
  fullTitle: string;
}

export const AGENCY_CONFIG = {
  name: 'Rex Media',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+923102908090',
  phoneHref: 'tel:+923102908090',
  whatsappHref: 'https://wa.me/923102908090',
  websiteUrl: 'https://www.rexmedia.ae',
  websiteLabel: 'www.rexmedia.ae',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae',
} as const;

export const CLIENT_CONFIG = {
  brandName: 'Espresso',
  industry: 'Heritage Specialty Coffeehouse & Artisan Cafe Chain',
  positioning: 'Karachi Pioneer European Style Coffeehouse & All Day Kitchen',
  city: 'Karachi, Pakistan',
  websiteUrl: 'https://www.espressopk.com',
  websiteLabel: 'www.espressopk.com',
  instagramHandle: '@espressopk',
  instagramUrl: 'https://www.instagram.com/espressopk?lqvp=MTlieGFhbDg1ajd0dg==',
  subdomain: 'espresso.rexmedia.ae',
  canonicalUrl: 'https://espresso.rexmedia.ae/',
  proposalDate: 'Commercial Growth Proposal · 2026',
  branches: [
    {
      id: 'shahbaz',
      name: 'Espresso Shahbaz',
      area: 'DHA Phase 6',
      address: 'Shop 1 and 2, Plot 7C, Main Khayaban e Shahbaz, DHA Phase 6, Karachi',
      hours: '7:30 AM to 12:00 AM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Espresso+Shahbaz+DHA+Phase+6+Karachi',
      physicalAsset: 'Flagship corner glass terrace, espresso bar, and morning corporate seating',
    },
    {
      id: 'tipu',
      name: 'Espresso Tipu Sultan',
      area: 'Tipu Sultan Road',
      address: 'Plot 93, Block 7 and 8, Jinnah CHS, Tipu Sultan Road, Karachi',
      hours: '8:00 AM to 12:00 AM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Espresso+Tipu+Sultan+Karachi',
      physicalAsset: 'High visibility central artery cafe serving executives, families, and evening guests',
    },
    {
      id: 'dmc',
      name: 'Espresso Dolmen Mall Clifton',
      area: 'Clifton Block 4',
      address: 'Mezzanine Floor, The Harbour Front, Dolmen City Mall, Clifton, Karachi',
      hours: '11:00 AM to 11:00 PM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Espresso+Dolmen+Mall+Clifton+Karachi',
      physicalAsset: 'Premium retail footfall hub capturing mall shoppers, business lunches, and evening coffee',
    },
    {
      id: 'bougainvillea',
      name: 'House of Bougainvillea',
      area: 'DHA Phase 8',
      address: 'Lane 1, Zulfiqar and Al Murtaza Commercial Area, DHA Phase 8, Karachi',
      hours: '8:00 AM to 12:00 AM',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Espresso+House+of+Bougainvillea+DHA+Phase+8+Karachi',
      physicalAsset: 'Architectural courtyard destination ideal for weekend brunch, PR showcases, and creator events',
    },
  ] as BranchProfile[],
} as const;

export const CHAPTER_NAV: ChapterNavMeta[] = [
  { id: 'chapter-01', number: '01', shortLabel: 'Wake Up', fullTitle: 'Chapter 01 · The Urgent Wake Up' },
  { id: 'chapter-02', number: '02', shortLabel: 'Brand Audit', fullTitle: 'Chapter 02 · Brand Audit & The Revenue Leak' },
  { id: 'chapter-03', number: '03', shortLabel: 'Rivals', fullTitle: 'Chapter 03 · The Competitive Landscape' },
  { id: 'chapter-04', number: '04', shortLabel: 'Architecture', fullTitle: 'Chapter 04 · Core Growth Architecture' },
  { id: 'chapter-05', number: '05', shortLabel: 'Search & Web', fullTitle: 'Chapter 05 · Search, Reviews & Direct Website Conversion' },
  { id: 'chapter-06', number: '06', shortLabel: 'Buzz & Loyalty', fullTitle: 'Chapter 06 · Local Buzz, Campaigns & Repeat Loyalty' },
  { id: 'chapter-07', number: '07', shortLabel: '6 Month Plan', fullTitle: 'Chapter 07 · 6 Month Roadmap & 3 Pillar Accountability' },
  { id: 'chapter-08', number: '08', shortLabel: 'Investment', fullTitle: 'Chapter 08 · Investment, Deliverables & Order Your Growth' },
];

export const CHAPTER_01 = {
  eyebrow: 'Chapter 01 · The Urgent Wake Up',
  headline:
    'Karachi built its coffee culture inside your four branches, so why are louder rivals with half your heritage winning the daily morning scroll?',
  deck:
    'Espresso owns two decades of unmatched credibility across Shahbaz, Tipu Sultan, Dolmen Mall Clifton, and House of Bougainvillea. Yet static grid posts, generic artificial visuals, and quiet video channels let newer specialty bars capture younger coffee drinkers before they ever step onto your floor.',
  waitingCostsTitle: 'What Waiting Costs You Every Day',
  waitingCosts: [
    {
      index: '01',
      title: 'Prestige Diluted by Artificial & Outdated Visuals',
      summary:
        'A pioneer institution loses perceived craft authority when generic generated graphics and repetitive static grid tiles replace real espresso pulls, warm ceramics, and atmospheric room light.',
      impactNote: 'Brand equity erosion among high value DHA and Clifton guests',
    },
    {
      index: '02',
      title: 'Invisible Reels Discovery While Rivals Own Reach',
      summary:
        'Karachi coffee decisions now start inside vertical video feeds and local map packs. Without disciplined cinema Reels and craft storytelling, Espresso disappears from first choice consideration.',
      impactNote: 'Lost daily trial from university, creative, and young executive crowds',
    },
    {
      index: '03',
      title: 'Mid Afternoon Tables & Weekday Seat Leakage',
      summary:
        'Prime real estate across four high rent locations absorbs full payroll and utilities every hour, yet soft shoulder periods between 2 PM and 6 PM remain under promoted and under booked.',
      impactNote: 'Unrecovered table capacity across Shahbaz, Tipu Sultan, and Phase 8',
    },
    {
      index: '04',
      title: 'Margin Leaked to Aggregators & Discount Dependency',
      summary:
        'Relying on delivery marketplace promos or blanket bank discounts trains loyal customers to wait for markdowns while surrendering customer data and per ticket profit.',
      impactNote: 'Lower repeat margin and weaker direct ordering habits',
    },
  ] as PainOrGainCard[],
  immediateGainsTitle: 'Immediate Business Gains',
  immediateGains: [
    {
      index: '01',
      title: 'Cinema Craft Video & Authentic Feed Prestige',
      summary:
        'Replace flat static tiles and artificial graphics with tactile espresso extraction Reels, barista craft stories, and architectural films shot directly inside your four Karachi spaces.',
      impactNote: 'Instant restoration of flagship luxury coffeehouse authority',
    },
    {
      index: '02',
      title: 'Press Authority, PR & Creator Cultural Buzz',
      summary:
        'Turn House of Bougainvillea and seasonal coffee drops into Karachi cultural moments backed by curated hospitality press, tastemaker tastings, and structured creator seeding.',
      impactNote: 'Earned organic talkability rivals cannot copy with paid ads alone',
    },
    {
      index: '03',
      title: 'Top 3 Google Map & AI Search Dominance',
      summary:
        'Capture high intent local searches for specialty coffee, business meetings, and breakfast near DHA, Clifton, and Tipu Sultan across Google Maps and generative AI assistants.',
      impactNote: 'Consistent walk in discovery across all four Karachi branches',
    },
    {
      index: '04',
      title: 'Measured Performance Marketing Tied to Store Revenue',
      summary:
        'Launch hyper local paid Reels, branch radius targeting, and retargeting funnels calibrated to drive morning coffee habits, weekday brunch tables, and direct website orders.',
      impactNote: 'Clear monthly attribution from impression to branch register',
    },
  ] as PainOrGainCard[],
};

export const CHAPTER_02 = {
  eyebrow: 'Chapter 02 · Brand Audit & The Revenue Leak',
  title: 'Assets Already Paid For vs Specific Strategic Leaks Fixed',
  subtitle:
    'Espresso does not need a gimmick rebrand. You already own the physical architecture, roast consistency, and legacy recognition that newcomers spend years chasing. The opportunity lies in sealing four visible digital leaks.',
  strengthsTitle: 'Assets Already Paid For (Strengths to Protect)',
  strengths: [
    {
      index: 'A1',
      title: 'Four Prime Karachi Locations With Distinct Pull',
      detail:
        'Shahbaz DHA Phase 6, Tipu Sultan Road, Dolmen Mall Clifton, and House of Bougainvillea in Phase 8 anchor Karachi highest purchasing power corridors from 7:30 AM until midnight.',
    },
    {
      index: 'A2',
      title: 'Two Decades of Unmatched Heritage Trust',
      detail:
        'Espresso introduced modern European coffeehouse culture to Karachi. Corporate executives, founders, and multi generational families already associate the name with reliable hospitality.',
    },
    {
      index: 'A3',
      title: 'Full Espresso Bar Plus All Day Artisan Kitchen',
      detail:
        'Unlike narrow grab and go kiosks, Espresso commands higher average check sizes through specialty coffee, breakfast classics, pastries, and full sit down meals.',
    },
    {
      index: 'A4',
      title: 'High Intent Organic Brand Search Demand',
      detail:
        'Thousands of Karachi diners search Espresso Karachi, Espresso Shahbaz, and Espresso menu every month, creating warm demand waiting for stronger direct conversion.',
    },
  ] as AuditItem[],
  leaksTitle: 'Specific Strategic Leaks Fixed',
  leaks: [
    {
      index: 'L1',
      title: 'Generic Artificial Graphics Hurting Brand Prestige',
      detail:
        'Publishing synthetic looking graphics and flat promotional tiles underneath a flagship heritage coffeehouse brand immediately undercuts the real craft guests experience in person.',
    },
    {
      index: 'L2',
      title: 'Outdated Static Grid Format With Sparse Reels Cadence',
      detail:
        'Modern Instagram discovery rewards high retention vertical video. Heavy reliance on static grid posts caps organic reach to existing followers and stalls younger audience growth.',
    },
    {
      index: 'L3',
      title: 'Zero Structured PR, Press & Cultural Positioning',
      detail:
        'Architectural gems like House of Bougainvillea and seasonal coffee programs rarely receive organized hospitality press coverage, editorial spotlights, or tastemaker previews.',
    },
    {
      index: 'L4',
      title: 'Untracked Performance Spend & Fragmented Map Profiles',
      detail:
        'Without branch level attribution, fresh Google review velocity, and frictionless direct ordering flows, warm digital interest leaks to competitors ranking higher on Maps and Reels.',
    },
  ] as AuditItem[],
};

export const CHAPTER_03 = {
  eyebrow: 'Chapter 03 · The Competitive Landscape',
  title: 'Five Direct Karachi Rivals Stealing Attention Today',
  subtitle:
    'While Espresso anchored the market first, five agile competitors now compete daily for morning rituals, weekend brunch seats, and Instagram Reels mindshare across DHA, Clifton, and Tipu Sultan.',
  competitors: [
    {
      id: 'drop',
      name: 'Drop Coffee Bar',
      positioning: 'Fast paced, youth centric specialty bar built for Instagram culture around DHA Phase 8',
      whyTheySteal:
        'High volume vertical Reels, viral iced Spanish Latte aesthetics, and constant social momentum pull younger coffee drinkers into daily habit loops.',
      counterStrategy:
        'Match their Reels cadence with superior cinema craft and showcase House of Bougainvillea Phase 8 as the elevated, spacious destination where real coffee culture lives.',
    },
    {
      id: 'melbrew',
      name: 'Melbrew',
      positioning: 'Melbourne inspired specialty roaster focused on microfoam precision and bean origin science',
      whyTheySteal:
        'Authority driven barista storytelling and extraction close ups win discerning coffee purists who equate visible technical craft with superior taste.',
      counterStrategy:
        'Launch tactile behind the bar extraction Reels highlighting Espresso roast discipline, calibrated espresso pulls, and barista mastery without pretentious jargon.',
    },
    {
      id: 'floc',
      name: 'FLOC (For the Love of Coffee)',
      positioning: 'Specialty coffeehouse paired with high ticket DHA sit down brunch and viral local inventions',
      whyTheySteal:
        'Signature talking point beverages and polished food photography turn casual coffee runs into high margin weekend brunch outings.',
      counterStrategy:
        'Pair Espresso all day kitchen signatures with quarterly PR led seasonal releases and creator brunch tables that drive repeat weekend reservations.',
    },
    {
      id: 'cbtl',
      name: 'The Coffee Bean and Tea Leaf',
      positioning: 'Global commercial coffee franchise capturing mall traffic, corporate meetings, and blended drinks',
      whyTheySteal:
        'Predictable franchise promotions, aggressive local search visibility, and prominent mall placement intercept undecided shoppers and corporate groups.',
      counterStrategy:
        'Dominate Dolmen Mall Clifton and Shahbaz Google Maps searches with sharper photography, faster review velocity, and authentic local heritage hospitality.',
    },
    {
      id: 'secondcup',
      name: 'Second Cup Coffee',
      positioning: 'Multi branch cafe chain competing on convenience, remote work tables, and delivery presence',
      whyTheySteal:
        'Frequent promotional bundles and wide delivery app coverage capture weekday office orders and routine neighborhood caffeine stops.',
      counterStrategy:
        'Deploy geo targeted weekday morning performance campaigns within 3 km of each Espresso branch and convert office workers into direct repeat guests.',
    },
  ] as CompetitorEntry[],
};

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'video-reels',
    index: '01',
    title: 'Artisan Reels & Cinema Video Production',
    shortLabel: 'Cinema Reels',
    category: 'demand',
    classification: 'Demand & Video Production',
    problemSolved:
      'Eliminates outdated static grid dependence and artificial visuals by putting real espresso crema, steam, pouring craft, and room atmosphere on screen.',
    execution:
      'Monthly on site production across all four Karachi branches delivering 12 to 16 vertical cinema Reels, sound designed extraction macros, and seasonal hero cuts.',
    commercialOutcome:
      'Expands non follower Karachi reach, restores flagship visual prestige, and fuels high converting paid media creatives.',
    connectedTo: ['art-direction', 'pr-creators', 'performance-ads'],
    monthlyPricePkr: 145000,
    deliverableSummary: '12 to 16 shot on site vertical cinema Reels per month with color grading and espresso sound design',
  },
  {
    id: 'art-direction',
    index: '02',
    title: 'Editorial Art Direction & Feed Restoration',
    shortLabel: 'Art Direction',
    category: 'demand',
    classification: 'Brand Prestige & Social Curation',
    problemSolved:
      'Replaces generic AI graphics and disjointed promos with a cohesive, museum grade visual identity worthy of Karachi pioneer coffeehouse.',
    execution:
      'Monthly editorial grid calendar, real photography direction, refined typography templates, story sequences, and strict zero artificial imagery quality control.',
    commercialOutcome:
      'Protects pricing power so guests choose Espresso for taste and atmosphere rather than waiting for discounts.',
    connectedTo: ['video-reels', 'pr-creators', 'website-conversion'],
    monthlyPricePkr: 85000,
    deliverableSummary: 'Complete monthly visual grid curation, editorial photography direction, and daily Story architecture',
  },
  {
    id: 'pr-creators',
    index: '03',
    title: 'PR, Hospitality Press & Creator Seeding',
    shortLabel: 'PR & Press',
    category: 'demand',
    classification: 'Earned Authority & Cultural Buzz',
    problemSolved:
      'Closes the visibility gap where newer bars dominate Karachi conversation despite having a fraction of Espresso physical beauty and history.',
    execution:
      'Curated Karachi press placements, lifestyle magazine features, structured House of Bougainvillea tastemaker tables, and vetted local creator partnerships.',
    commercialOutcome:
      'Generates high trust earned media, cultural prestige, and organic word of mouth spikes around seasonal launches.',
    connectedTo: ['video-reels', 'art-direction', 'maps-authority'],
    monthlyPricePkr: 95000,
    deliverableSummary: 'Monthly hospitality PR pitching, lifestyle press placements, and curated Karachi creator tastings',
  },
  {
    id: 'performance-ads',
    index: '04',
    title: 'Performance Marketing & Local Paid Acquisition',
    shortLabel: 'Performance Ads',
    category: 'conversion',
    classification: 'Paid Media & Branch Footfall',
    problemSolved:
      'Stops wasted boosted posts by engineering radius targeted Meta and Google campaigns built for morning commuters, lunch meetings, and weekend tables.',
    execution:
      'Full funnel ad management within 3 km to 5 km of Shahbaz, Tipu Sultan, Clifton, and Phase 8 with dynamic creative testing and warm retargeting.',
    commercialOutcome:
      'Lifts off peak weekday occupancy and drives measurable store visits, catering inquiries, and direct orders.',
    connectedTo: ['video-reels', 'website-conversion', 'analytics-attribution'],
    monthlyPricePkr: 110000,
    deliverableSummary: 'Full funnel Meta and Google local acquisition campaigns with weekly creative testing (ad spend separate)',
  },
  {
    id: 'maps-authority',
    index: '05',
    title: 'Google Business Profile & 4 Branch Map Authority',
    shortLabel: '4 Branch Maps',
    category: 'trust',
    classification: 'Local Search & Review Velocity',
    problemSolved:
      'Fixes inconsistent hours, dated photos, and slow review responses across Shahbaz, Tipu Sultan, Dolmen Mall Clifton, and House of Bougainvillea.',
    execution:
      'Complete optimization of all 4 Google Business profiles, weekly geo tagged menu photos, structured QR review velocity loops, and 24 hour owner responses.',
    commercialOutcome:
      'Secures Top 3 local map pack rankings for coffee, cafe, and breakfast queries across Karachi prime neighborhoods.',
    connectedTo: ['pr-creators', 'seo-geo', 'analytics-attribution'],
    monthlyPricePkr: 65000,
    deliverableSummary: 'Active management of all 4 Karachi Google Business profiles, weekly visual updates, and review systems',
  },
  {
    id: 'seo-geo',
    index: '06',
    title: 'Technical SEO & Generative AI Search (GEO)',
    shortLabel: 'SEO & AI GEO',
    category: 'trust',
    classification: 'Organic Discovery & AI Citations',
    problemSolved:
      'Ensures Espresso appears first when Karachi locals or travelers ask Google, ChatGPT, or Gemini for the best coffeehouse, brunch, or meeting cafe.',
    execution:
      'Schema.org restaurant and menu markup, branch specific landing pages, local hospitality citations, and structured Q and A content tuned for AI search engines.',
    commercialOutcome:
      'Builds compounding non paid discovery that lowers acquisition costs every quarter.',
    connectedTo: ['maps-authority', 'website-conversion', 'analytics-attribution'],
    monthlyPricePkr: 75000,
    deliverableSummary: 'Branch level local SEO, Restaurant schema architecture, and Generative AI Search visibility care',
  },
  {
    id: 'website-conversion',
    index: '07',
    title: 'Website Conversion Care & Direct Ordering UX',
    shortLabel: 'Direct Web UX',
    category: 'conversion',
    classification: 'Direct Margin & Digital Flagship',
    problemSolved:
      'Prevents high intent visitors on espressopk.com from bouncing to high commission aggregators due to slow pages or clunky mobile menus.',
    execution:
      'Mobile first speed optimization, crisp visual menu presentation, one tap WhatsApp catering and table inquiry routing, and direct order conversion tracking.',
    commercialOutcome:
      'Captures direct high margin orders, corporate coffee box inquiries, and first party guest data.',
    connectedTo: ['art-direction', 'performance-ads', 'seo-geo', 'analytics-attribution'],
    monthlyPricePkr: 70000,
    deliverableSummary: 'Ongoing espressopk.com conversion optimization, fast mobile menu updates, and direct inquiry funnels',
  },
  {
    id: 'analytics-attribution',
    index: '08',
    title: 'Analytics, Branch Attribution & Executive Reporting',
    shortLabel: 'Attribution',
    category: 'conversion',
    classification: 'Commercial Intelligence & ROI',
    problemSolved:
      'Replaces vanity likes and vague agency PDFs with transparent branch by branch commercial reporting connected to real walk ins and inquiries.',
    execution:
      'GA4, Meta Conversions API, UTM tracked QR table codes, Google Maps direction taps, and a monthly executive scorecard reviewed with leadership.',
    commercialOutcome:
      'Gives Espresso founders clear proof of what drives revenue across every branch so budgets scale with confidence.',
    connectedTo: ['performance-ads', 'maps-authority', 'seo-geo', 'website-conversion'],
    monthlyPricePkr: 55000,
    deliverableSummary: 'End to end GA4 and Conversions API tracking, branch map attribution, and monthly leadership scorecard',
  },
];

export const CHAPTER_04 = {
  eyebrow: 'Chapter 04 · Core Growth Architecture',
  title: 'Interactive 2D Commercial Growth System for Espresso',
  subtitle:
    'Explore how eight tightly connected monthly disciplines reinforce one another around Espresso core brand prestige. Select any station, filter by commercial layer, or expand the blueprint to inspect problem, execution, and commercial outcome.',
};

export const CHAPTER_05 = {
  eyebrow: 'Chapter 05 · Search, Reviews & Direct Website Conversion',
  title: 'Own Every High Intent Coffee Search Across Karachi',
  subtitle:
    'Social reels spark desire, while search and direct web conversion harvest it. When a guest looks for coffee near DHA, Clifton, or Tipu Sultan, Espresso must appear first with unmistakable visual credibility.',
  pillars: [
    {
      index: '01',
      title: 'Local Map Profiles & Review Velocity',
      subtitle: 'All Four Karachi Branches Operating as High Trust Storefronts',
      points: [
        'Synchronized branch hours, menus, patio photography, and direct call buttons across Shahbaz, Tipu Sultan, Dolmen Mall Clifton, and House of Bougainvillea.',
        'Frictionless table tent and receipt QR review prompts designed to generate steady 5 star hospitality feedback with natural keyword mentions.',
        'Thoughtful 24 hour owner replies that reinforce Espresso warm European service standard to every prospective diner checking reviews.',
      ],
    },
    {
      index: '02',
      title: 'Technical SEO & Generative AI Search (GEO)',
      subtitle: 'Structured Authority for Google & Modern AI Recommendations',
      points: [
        'Dedicated branch landing pages optimized for DHA Phase 6 coffeehouse, Tipu Sultan meeting cafe, Clifton mall espresso, and Phase 8 courtyard brunch.',
        'Complete CafeOrCoffeeShop and Menu JSON LD structured data so search engines and AI assistants accurately cite Espresso hours, dishes, and atmosphere.',
        'Consistent local press citations and hospitality directory profiles strengthening domain authority without paid dependency.',
      ],
    },
    {
      index: '03',
      title: 'Website Conversion Care & Direct Ordering',
      subtitle: 'Turning espressopk.com Into a Margin Protecting Revenue Engine',
      points: [
        'Sub 2 second mobile menu browsing with high appetite photography replacing outdated text lists or slow PDF downloads.',
        'Clear one tap paths for branch directions, corporate coffee catering requests, and direct order checkout without aggregator commission drag.',
        'Continuous conversion rate optimization monitoring drop off points and refining seasonal landing cards each month.',
      ],
    },
  ] as SearchPillar[],
};

export const CHAPTER_06 = {
  eyebrow: 'Chapter 06 · Local Buzz, Campaigns & Repeat Loyalty',
  title: 'Stop Margin Eroding Discounts & Build Cultural Pull',
  subtitle:
    'Deep bank promos rent one time bargain hunters. Prestige video production, earned PR, and rhythmic loyalty rituals build guests who visit three mornings a week at full menu margin.',
  pillars: [
    {
      index: '01',
      title: 'Zero Artificial Visuals · 100 Percent Real Coffee Craft',
      summary:
        'Every Reel and photograph is captured inside Espresso real rooms: brass portafilters locking, golden tiger stripe crema pouring, pastries emerging warm, and natural light across House of Bougainvillea.',
      outcome: 'Restores emotional luxury and justifies full menu pricing across all four locations.',
    },
    {
      index: '02',
      title: 'Seasonal Drops, PR & Cultural Moments',
      summary:
        'Transform quarterly single origin pours, iced summer rituals, and weekend brunch menus into press worthy Karachi moments seeded with culinary editors and tasteful local creators.',
      outcome: 'Creates recurring spikes in earned visibility without slashing beverage margins.',
    },
    {
      index: '03',
      title: 'Habit Driven Repeat Loyalty & Corporate Rituals',
      summary:
        'Launch weekday morning coffee club rhythms, mid afternoon pairing invitations, and executive office coffee boxes promoted via geo fenced retargeting instead of blanket discounts.',
      outcome: 'Increases visit frequency per guest and fills soft weekday shoulder hours.',
    },
  ] as LoyaltyPillar[],
  funnelTitle: '4 Stage Commercial Performance Funnel',
  funnelStages: [
    {
      step: '01',
      label: 'Discover',
      channel: 'Cinema Reels · PR Press · Local Paid Reach',
      objective: 'Stop the Karachi scroll with unmistakable coffee craft and architectural beauty within 5 km of each branch.',
    },
    {
      step: '02',
      label: 'Consider',
      channel: 'Curated Feed · Google Maps · AI Search (GEO)',
      objective: 'Validate prestige through cohesive visual curation, verified 5 star branch reviews, and press authority.',
    },
    {
      step: '03',
      label: 'Visit or Enquire',
      channel: 'Map Directions · Direct Web · Corporate WhatsApp',
      objective: 'Convert warm intent into Shahbaz, Tipu Sultan, Clifton, and Phase 8 table visits or direct corporate catering orders.',
    },
    {
      step: '04',
      label: 'Measure & Optimise',
      channel: 'GA4 · Conversions API · Branch Scorecard',
      objective: 'Track real direction taps, inquiry conversions, and creative winners weekly to compound ROI every month.',
    },
  ] as FunnelStage[],
};

export const CHAPTER_07 = {
  eyebrow: 'Chapter 07 · 6 Month Roadmap & 3 Pillar Accountability',
  title: 'Structured Execution With Zero Agency Guesswork',
  subtitle:
    'Every 60 day window carries concrete production milestones, clear commercial owners, and executive reporting linked directly to branch visibility and sales.',
  phases: [
    {
      phase: 'Phase 01',
      timeframe: 'Months 1 to 2',
      title: 'Foundation, Brand Prestige Reset & Tracking',
      milestones: [
        'Complete visual feed reset retiring outdated static filler and artificial graphics across @espressopk.',
        'First two flagship cinema shoot days covering Shahbaz, Tipu Sultan, Dolmen Mall Clifton, and House of Bougainvillea.',
        'Full Google Business Profile overhaul across all 4 branches plus GA4, Meta Conversions API, and QR review deployment.',
        'Launch hyper local morning and weekday performance campaigns with clean conversion tracking.',
      ],
    },
    {
      phase: 'Phase 02',
      timeframe: 'Months 3 to 4',
      title: 'Local Dominance, PR Velocity & Search Authority',
      milestones: [
        'Roll out first curated Karachi PR showcase and tastemaker brunch morning at House of Bougainvillea.',
        'Publish branch level SEO and Generative AI Search (GEO) architecture across espressopk.com.',
        'Scale top performing cinema Reels into radius targeted paid funnels targeting corporate hubs and university corridors.',
        'Optimize direct website menu UX and launch weekday corporate coffee catering lead capture.',
      ],
    },
    {
      phase: 'Phase 03',
      timeframe: 'Months 5 to 6',
      title: 'Scale, Repeat Loyalty & Margin Expansion',
      milestones: [
        'Activate seasonal blend drop campaigns supported by earned press, creator reels, and warm audience retargeting.',
        'Expand mid afternoon seating and repeat guest loyalty flows to lift weekday off peak branch revenue.',
        'Double down on winning creative formats and highest ROAS branch corridors identified in executive scorecards.',
        'Deliver comprehensive 6 month commercial growth review and next phase expansion blueprint.',
      ],
    },
  ] as RoadmapPhase[],
  accountabilityTitle: '3 Pillar Commercial Accountability Framework',
  accountabilityPillars: [
    {
      index: '01',
      title: 'Attention',
      metricFocus: 'Qualified Karachi Video Views · Non Follower Reach · Press Clips',
      description:
        'Measured exclusively among high value Karachi audiences within branch catchment zones rather than empty global impressions.',
    },
    {
      index: '02',
      title: 'Discovery',
      metricFocus: 'Top 3 Google Map Ranks · Direction Taps · Review Velocity · AI Citations',
      description:
        'Tracks how often active coffee seekers find Espresso first on Maps, Search, and AI assistants across all four branches.',
    },
    {
      index: '03',
      title: 'Commercial Outcomes Tied to Real Sales',
      metricFocus: 'Branch Footfall Lift · Direct Web Orders · Corporate Catering Value · ROAS',
      description:
        'Every creative sprint and paid rupee is judged against real table demand, shoulder hour recovery, and margin preserving orders.',
    },
  ] as AccountabilityPillar[],
};

export const CHAPTER_08 = {
  eyebrow: 'Chapter 08 · Investment, Monthly Deliverables & Order Your Growth',
  title: 'Transparent Commercial Investment for All Four Branches',
  subtitle:
    'One unified senior Rex Media growth team covering cinema video production, editorial prestige, PR, local search, performance marketing, and branch attribution.',
  currency: 'PKR',
  totalMonthlyPkr: 700000,
  formattedTotal: 'PKR 700,000',
  retainerNote: 'Monthly agency retainer covering all 8 core services across all 4 Karachi branches · Paid media ad spend billed directly and separately',
  optionalAddonsTitle: 'Optional Custom Add Ons (Custom Quotation Required)',
  optionalAddons: [
    {
      index: 'A1',
      title: 'Full Architectural & Menu Master Photography Library',
      scope: 'Dedicated multi day still photography archive covering every beverage, kitchen dish, pastry, and interior angle across all four branches.',
      pricingNote: 'Custom quotation required',
    },
    {
      index: 'A2',
      title: 'Corporate Coffee Catering & Office Subscription Portal',
      scope: 'Dedicated B2B ordering portal and outbound executive outreach targeting Karachi banks, headquarters, and creative agencies.',
      pricingNote: 'Custom quotation required',
    },
    {
      index: 'A3',
      title: 'New Branch Launch & Citywide PR Event Production',
      scope: 'Turnkey launch film, VIP media night, influencer curation, and high reach launch takeover for future branch openings.',
      pricingNote: 'Custom quotation required',
    },
  ] as OptionalAddon[],
  clientResponsibilitiesTitle: 'Client Responsibilities for Rapid Momentum',
  clientResponsibilities: [
    'Grant scheduled off peak filming access across Shahbaz, Tipu Sultan, Dolmen Mall Clifton, and House of Bougainvillea with barista and kitchen coordination.',
    'Share timely updates on seasonal menus, new bean roasts, store hours, and upcoming branch initiatives at least 14 days ahead of launch.',
    'Provide admin access to Meta Business Manager, Google Business Profiles, Google Analytics, and espressopk.com alongside timely 48 hour content approvals.',
    'Fund direct paid advertising budgets inside Espresso own Meta and Google ad accounts for 100 percent spend transparency.',
  ],
  bookingSummaryTitle: 'Order Your Growth Booking Summary',
  bookingSummaryBody:
    'Ready to restore Espresso visual authority, elevate PR visibility, and turn all four Karachi branches into a compounding direct revenue engine? Confirm your kickoff scope directly with Rex Media.',
};

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}
