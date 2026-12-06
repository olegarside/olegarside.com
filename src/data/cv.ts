// Single source of truth for the CV content.
// Edit text here; the page, meta tags and Schema.org markup are generated from it.

export const person = {
  name: 'Ole Garside',
  givenName: 'Ole',
  familyName: 'Garside',
  alternateName: ['Ole Gitzbrecht'], // former name, schema only
  headline: 'Senior Web Analytics & Measurement Specialist · SEO & GEO Specialist',
  headlineDetail: 'Technical SEO, content strategy & team leadership',
  shortTitle: 'Senior Web Analytics, Technical SEO & GEO',
  location: { city: 'New Westminster', region: 'BC', country: 'CA', label: 'New Westminster, BC (Greater Vancouver)' },
  email: 'mail@olegarside.com',
  linkedin: 'https://www.linkedin.com/in/ole-garside-87650976',
  github: '', // intentionally not linked (Ole, 2026-12-03)
  availability: 'Open to permanent roles in Canada, remote or hybrid in Greater Vancouver',
  workStatus: 'Authorized to work in Canada · available from January 2027',
  tools: ['GA4', 'Google Tag Manager', 'Server-Side Tagging', 'Consent Mode v2', 'BigQuery', 'Technical SEO', 'GEO', 'Content Strategy', 'Site Migrations'],
};

export const summary = [
  'I’m a senior web analytics and measurement specialist with a strong technical SEO background and 12+ years in digital marketing. I build and fix the measurement layer of websites, from GA4, Google Tag Manager and data layers to server-side tagging and consent, and I make sure the data holds up when decisions depend on it.',
  'On the SEO side, I combine technical SEO with content strategy and generative engine optimization (GEO): audits and migrations, topic and keyword strategy, and visibility in AI search such as Google AI Overviews and ChatGPT. I’ve done this in-house at Expedia Group (CarRentals.com), IG and Dreamlines, as a team lead at the agency Second Elements and as a freelancer for 50+ clients.',
  'I work best close to the data and the implementation: finding out why the numbers move, fixing the root cause with developers, marketing and editorial teams, and documenting it so it stays fixed.',
];

export const about = [
  'I’m originally from Germany and spent most of my career in Hamburg, from my first SEO job at CarRentals.com (Expedia Group) to leading teams at an agency and at Dreamlines, with a short stint at IG in London along the way.',
  'In April 2026, my wife and I moved to British Columbia with our cat, Spencer. We now live in New Westminster and are loving getting to know the West Coast.',
  'Outside of client work, I run a small home lab with Unraid, Docker, Home Assistant and Pi-hole. It’s where I test things like server-side tagging before they go anywhere near production, and where most of my side projects begin.',
];

export const highlights = [
  { value: '12+', label: 'years in digital marketing, in-house, agency-side and freelance' },
  { value: '20+', label: 'clients with GA4 & GTM setups implemented or audited, across 15+ industries' },
  { value: '700k+', label: 'data values validated with zero discrepancies in a Python ETL pipeline' },
  { value: '~60%', label: 'of a skincare brand’s organic clicks came from an advice hub I supported through content strategy and SEO' },
  { value: '~75%', label: 'of core keywords in Google’s top 10 for a new patient awareness portal' },
  { value: '~20', label: 'website relaunches guided through migrations and redirects' },
];

// "What I'm looking for" section. Roles are a search aid for recruiters, not a hard limit.
export const lookingFor = {
  text: [
    'After years of working across many clients, I want to commit to one team for the long term: own the measurement setup and organic search performance of one business, improve it step by step and see the results over time.',
    'I enjoy working closely with marketing, product, editorial and engineering teams, and I want to keep growing toward analytics engineering along the way.',
  ],
  roles: [
    { group: 'Web analytics & measurement', items: ['Senior Web Analytics Specialist', 'Digital Analytics Manager', 'Analytics Implementation Specialist', 'Measurement & Tracking Specialist', 'Marketing Analytics Engineer'] },
    { group: 'SEO & GEO', items: ['Senior Technical SEO Specialist', 'SEO Manager / SEO Lead', 'GEO & AI Search Specialist', 'SEO Content Strategist'] },
  ],
  terms: ['Permanent, full-time', 'Remote across Canada or hybrid in Greater Vancouver', 'Available from January 2027'],
};

// Current resume versions (PDF, 2 pages, Letter). Replace the files in /public/resume to update.
export const resumes = [
  { label: 'Web Analytics & Measurement', file: '/resume/Ole_Garside_Resume_Measurement_Analytics.pdf' },
  { label: 'Technical SEO & Optimization', file: '/resume/Ole_Garside_Resume_Technical_SEO.pdf' },
];

export const focus = [
  {
    title: 'Analytics Implementation & Tracking',
    text: 'GA4 and Google Tag Manager implementation, data layer design, server-side tagging, Consent Mode v2 and CMP integration. Tracking that survives relaunches and is documented for whoever comes next.',
  },
  {
    title: 'Technical SEO & GEO',
    text: 'Technical audits and prioritized action plans covering crawlability, indexing, migrations, redirects, Core Web Vitals, structured data and hreflang, with implementation support for development teams. Generative engine optimization (GEO) for Google AI Overviews, AI Mode, ChatGPT and Perplexity, with AI referral traffic measured in GA4.',
  },
  {
    title: 'SEO Content Strategy',
    text: 'Topic and keyword research, search intent mapping, hub-and-spoke structures and internal linking, writer briefings and editorial planning. Content that answers real questions and earns its place in search and AI answers.',
  },
  {
    title: 'Analytics Engineering',
    text: 'GA4 data in BigQuery, SQL, dashboards in Data Studio, automation with n8n, and a Python ETL pipeline for survey data. Next, I plan to deepen my data engineering skills, with a focus on dbt and Python.',
  },
];

// Grouped by depth of experience (confirm with Ole before moving items between levels).
export const skills = [
  {
    group: 'Core expertise',
    note: 'Many years of hands-on project work',
    items: ['Google Analytics 4', 'Google Tag Manager', 'Data layer design', 'Server-side tagging', 'Consent Mode v2 & CMPs (Usercentrics, OneTrust, ConsentManager)', 'GDPR opt-in consent (relevant to Quebec Law 25 & PIPEDA)', 'Tracking audits & debugging', 'E-commerce & conversion tracking', 'Technical SEO audits', 'Screaming Frog', 'Site migrations & redirects', 'Hreflang & international SEO', 'Structured data', 'SEO content strategy', 'Keyword & topic research', 'Search intent mapping', 'Content briefs & editorial planning', 'GEO (generative engine optimization)', 'Data Studio dashboards', 'Google Search Console', 'Team leadership & training'],
  },
  {
    group: 'Working knowledge',
    note: 'Used regularly in projects',
    items: ['SQL', 'Google BigQuery', 'Supermetrics', 'n8n', 'Piwik PRO', 'Meta, TikTok & Google Ads tracking', 'AI referral tracking in GA4', 'AI crawler access & llms.txt', 'Core Web Vitals', 'Log file analysis', 'Link building', 'SEO split testing', 'A/B testing (Optimizely)', 'LLM-based content automation', 'Search Console API', 'Sistrix', 'Ahrefs', 'Semrush', 'HTML', 'JavaScript (reading & debugging)', 'Docker', 'Linux', 'Shopify, Shopware, WooCommerce, WordPress, TYPO3'],
  },
  {
    group: 'Currently developing',
    note: 'Focused learning toward analytics engineering',
    items: ['Python', 'dbt', 'Data modelling (Kimball)', 'Supabase (PostgreSQL)'],
  },
];

// logo: path under /public/logos; empty → monogram fallback. url: company website; empty → no link.
export const experience = [
  {
    title: 'Web Analytics, Tracking & SEO Specialist (Freelance)',
    org: 'Ole Garside',
    url: 'https://garside.digital',
    logo: '/logos/ole-garside.svg',
    place: 'Hamburg, Germany / New Westminster, BC (remote)',
    start: '2021-01',
    dates: 'Jan 2021 – Present',
    note: 'Part-time Dec 2023 – Nov 2024',
    bullets: [
      'Implemented and audited GA4 and Google Tag Manager setups for 20+ clients across 15+ industries, directly and through six partner agencies, working with marketing, development and business teams to define measurement requirements and resolve data quality issues. This includes Consent Mode v2 with CMP integration, data layer design, e-commerce tracking and server-side tagging. Led Universal Analytics-to-GA4 migrations and kept tracking intact through relaunches.',
      'Built privacy-conscious tracking aligned with GDPR requirements from scratch for several subsidiaries of a large technology group, plus Data Studio dashboards designed around the questions their teams ask every week.',
      'Developed an LLM-assisted Python ETL pipeline and filterable Excel analysis for two B2B market research studies (~500 respondents, ~2,500 raw data columns): every figure traceable to the raw response, zero discrepancies across 700,000+ validated values.',
      'Refined and maintain an existing GA4 tracking framework with a B2B publisher and a partner agency across around ten trade magazine sites and shops, including Consent Mode v2 and feature-level event tracking. Optimized, implemented and scaled the publisher’s reporting concepts into 20+ page reports per magazine and benchmark dashboards combining ~10 data sources; troubleshoot and optimize the existing Supermetrics and BigQuery integrations.',
      'Worked with a partner agency on content strategy, technical SEO and link building for two patient awareness portals on rare diseases; the newer portal roughly quadrupled its organic sessions in two years and ranks in Google’s top 10 for about three in four of its core keywords. Also audited and optimized its GA4 and consent tracking and implemented a cross-channel performance dashboard.',
      'Analyzed client visibility in AI search (Google AI Overviews, AI Mode, ChatGPT, Perplexity) and translated the findings into actionable technical SEO and content recommendations for generative engine optimization (GEO); tracked the resulting AI referral traffic in GA4.',
      'Ran 10 client workshops on GA4, Google Tag Manager, Data Studio and SEO; taught ~15 SEO courses (~300 participants) as a lecturer for ecomex (2021–2023).',
    ],
  },
  {
    title: 'Global Team Lead Content',
    org: 'Dreamlines',
    url: 'https://www.dreamlines.de',
    logo: '/logos/dreamlines.webp',
    orgNote: 'online cruise booking platform',
    place: 'Hamburg, Germany',
    start: '2023-12',
    dates: 'Dec 2023 – Nov 2024',
    bullets: [
      'Led an international team of 6 editors, SEO specialists and copywriters across 5 markets (DE, FR, UK, US, AU).',
      'Led the development of AI-driven content automation that generated ~20,000 destination and route landing pages, combining ChatGPT with live port, ship and itinerary data from the in-house API.',
      'Ran SEO split tests comparing groups of similar landing pages against control groups in GA4 and Google Search Console; the AI-generated pages outperformed the existing content on click-through rate.',
      'Established content operations (editorial calendar, workflows, reporting) in collaboration with marketing, design and tech teams.',
    ],
  },
  {
    title: 'Team Lead, Digital Marketing – Organic',
    org: 'Second Elements',
    url: 'https://www.second-elements.de',
    logo: '/logos/second-elements.webp',
    orgNote: 'digital marketing agency',
    place: 'Hamburg, Germany',
    start: '2016-09',
    dates: 'Sep 2016 – Dec 2020',
    note: 'Team Lead (Jun 2019 – Dec 2020) · Senior Consultant (Jan – Jun 2019) · SEO Account Manager (Sep 2016 – Dec 2018)',
    bullets: [
      'Led a team of 5–7 SEO specialists, helped make hiring decisions and stood in for the Director of Organic Search when needed.',
      'As the agency’s tracking expert, built and led its analytics service: tracking setups, GDPR compliance when the regulation came into force in 2018, GA4 migrations and training.',
      'For the largest client, several brands of an international skincare group, led the organic strategy and kept it going as a freelancer until 2023: led content planning, keyword research, writer briefings, production coordination and SEO optimization for an advice hub that grew to ~200 articles and accounted for ~60% of one brand site’s organic clicks. Guided the SEO work for a major CMS and URL migration in collaboration with the client’s technical teams, with organic traffic holding steady.',
      'Managed SEO for ~20 B2B, B2C and e-commerce clients, delivering technical SEO audits and prioritized action plans almost every month and supporting client teams through relaunches.',
    ],
  },
  {
    title: 'SEO Manager',
    org: 'IG Group',
    collapsed: true,
    url: 'https://www.ig.com',
    logo: '/logos/ig.webp',
    place: 'London, UK',
    start: '2017-01',
    dates: 'Jan 2017 – Mar 2017',
    bullets: ['Owned on-page optimization and content strategy for the German site of a global online trading provider.'],
  },
  {
    title: 'SEO Analyst / Junior SEO Manager',
    org: 'CarRentals.com (Expedia Group)',
    collapsed: true,
    url: 'https://www.carrentals.com',
    logo: '/logos/carrentals.webp',
    place: 'Hamburg, Germany',
    start: '2014-08',
    dates: 'Aug 2014 – Aug 2016',
    bullets: [
      'Advised on the relaunch of 15,000 landing pages across 10 international markets, including the UK, France, Spain, Italy and Poland.',
      'Developed technical SEO recommendations for the multilingual sites (hreflang, internationalization) and contributed to the international SEO strategy.',
    ],
  },
];

// Recommendations from colleagues or clients (e.g. from LinkedIn). The section stays hidden while this list is empty.
// Only add real quotes with the person's permission. Example:
// { quote: 'Ole rebuilt our tracking …', name: 'Jane Doe', role: 'Head of Marketing, Example Inc.', url: 'https://www.linkedin.com/in/…' }
export const recommendations: { quote: string; name: string; role: string; url?: string }[] = [
  { quote: 'Especially when it comes to tricky tracking issues, complex analytics analyses and anything SEO, he is a true specialist.', name: 'Vivien-Sara Billhardt', role: 'Client · Web analytics & SEO consulting' },
  { quote: 'Thanks to Ole Garside, we rebuilt our analytics setup from the ground up. We’re completely happy with the result, and working together was great.', name: 'Sirko Polster', role: 'Client · Google Analytics 4 setup' },
  { quote: '… Especially with technical problems, Ole Garside impressed us with his know-how and actionable recommendations …', name: 'Christine Sudbrink', role: 'Client · SEO consulting' },
  { quote: 'I’m very grateful to have had Ole as my SEO lecturer. … I learned a great deal and can only recommend him!', name: 'Julia Engelhard', role: 'Course participant · SEO training' },
];
export const recommendationsSource = { label: 'garside.digital', url: 'https://garside.digital' };

export const certifications = [
  { name: 'Google Analytics Certification', issuer: 'Google', year: '2026', logo: '/logos/google.webp', url: 'https://skillshop.credential.net/8b62561a-dced-4505-97c1-1eaa2f4342b3#acc.UksZQw3c' },
  { name: 'Google Ads Measurement Certification', issuer: 'Google', year: '2026', logo: '/logos/google.webp', url: 'https://skillshop.credential.net/b087847f-f36c-4934-a40e-ed189de622e0#acc.mMf9gqJo' },
  { name: 'Data Engineer Associate', issuer: 'DataCamp', year: '2026', logo: '/logos/datacamp.svg', url: 'https://www.datacamp.com/certificate/DEA0012848023658' },
  { name: 'Ryte Expert Badge', issuer: 'Ryte', year: '2021', logo: '/logos/ryte.webp', url: 'https://de.ryte.com/' },
];

export const education = [
  { name: 'B.A. Business Management (Marketing, Brands and Media)', school: 'Europäische Medien- und Business-Akademie, Hamburg', year: '2014' },
  { name: 'State-Certified Business Economist (Tourism)', school: 'Vocational college, Wittmund, Germany', year: '2011' },
  { name: 'State-Certified Assistant for Business Informatics', school: 'Vocational college, Papenburg, Germany', year: '2008' },
];

export const languages = [
  { name: 'English', level: 'fluent', code: 'en' },
  { name: 'German', level: 'native', code: 'de' },
];
