// Single source of truth for the CV content.
// Edit text here; the page, meta tags and Schema.org markup are generated from it.

export const person = {
  name: 'Ole Garside',
  givenName: 'Ole',
  familyName: 'Garside',
  alternateName: ['Ole Gitzbrecht'], // former name, schema only
  headline: 'Measurement & Analytics Specialist · Technical SEO & GEO',
  shortTitle: 'Measurement, Technical SEO & GEO',
  location: { city: 'New Westminster', region: 'BC', country: 'CA', label: 'New Westminster, BC (Greater Vancouver)' },
  email: 'mail@olegarside.com',
  linkedin: 'https://www.linkedin.com/in/ole-garside-87650976',
  github: '', // intentionally not linked (Ole, 2026-12-03)
  availability: 'Open to in-house roles in Canada, remote or hybrid in Greater Vancouver',
  workStatus: 'Authorized to work in Canada, looking for a new challenge from 2027',
  tools: ['GA4', 'Google Tag Manager', 'Server-Side Tagging', 'Consent Mode v2', 'Technical SEO', 'GEO', 'BigQuery', 'Site Migrations'],
};

export const summary = [
  'I work where tracking and technical SEO meet. I build and debug the measurement layer of websites, from GA4 and Google Tag Manager to data layers, server-side tagging and privacy-first consent. And I make sure search engines and AI assistants can crawl, understand and recommend what gets built.',
  'I’ve spent 12+ years in digital marketing, about ten of them in SEO: in-house at Expedia Group (CarRentals.com), IG and Dreamlines, and agency-side at the digital marketing agency Second Elements, where I led a team of 5–7 SEO specialists. Along the way, I’ve guided around 20 website relaunches through migrations and redirects and grown a pharma brand’s organic traffic fivefold to about 1 million sessions a year. I validate SEO changes with split tests rather than opinions.',
  'I enjoy owning systems end to end: finding out why the numbers move and fixing the root cause myself.',
];

// {age} is replaced with the current age (computed at build time and refreshed in the browser).
export const birthDate = '1989-09-27';
export function ageOn(d: Date = new Date()) {
  const [y, m, day] = birthDate.split('-').map(Number);
  let a = d.getFullYear() - y;
  if (d.getMonth() + 1 < m || (d.getMonth() + 1 === m && d.getDate() < day)) a--;
  return a;
}

export const about = [
  'I’m {age} and originally from Germany. I spent most of my career in Hamburg, from my first SEO job at CarRentals.com (Expedia Group) to leading teams at an agency and at Dreamlines, with a short stint at IG in London along the way.',
  'In April 2026, my wife and I moved to British Columbia with our cat, Spencer. We now live in New Westminster and are loving getting to know the West Coast.',
  'Outside of client work, I run a small home lab with Unraid, Docker, Home Assistant and Pi-hole. It’s where I test things like server-side tagging before they go anywhere near production, and where most of my side projects begin.',
];

export const highlights = [
  { value: '20', label: 'clients with GA4 & GTM setups implemented or audited, across 12 industries' },
  { value: '5×', label: 'organic growth for a pharma brand, to ~1 million sessions per year' },
  { value: '35/41', label: 'tracked keywords in Google’s top 10 for a patient awareness portal, 12 of them #1' },
  { value: '~300', label: 'people trained in SEO and analytics through courses and client workshops' },
];

// Current resume versions (PDF, 2 pages, Letter). Replace the files in /public/resume to update.
export const resumes = [
  { label: 'Measurement & Analytics', file: '/resume/Ole_Garside_Resume_Measurement_Analytics.pdf' },
  { label: 'Technical SEO & Optimization', file: '/resume/Ole_Garside_Resume_Technical_SEO.pdf' },
];

export const focus = [
  {
    title: 'Measurement & Tracking',
    text: 'GA4 and Google Tag Manager implementation, data layer design, server-side tagging, Consent Mode v2 and CMP integration. Tracking that survives relaunches and is documented for the next person.',
  },
  {
    title: 'Technical SEO & GEO',
    text: 'Audits, crawlability and indexing, migrations and redirects, Core Web Vitals, structured data and hreflang. Generative engine optimization (GEO) for Google AI Overviews, AI Mode, ChatGPT and Perplexity, with AI referral traffic measured in GA4. Changes backed by data, ideally from a split test.',
  },
  {
    title: 'Analytics Engineering',
    text: 'GA4 data in BigQuery, SQL, dashboards in Data Studio, automation with n8n. Currently expanding into dbt-based data models built on the same tracking I implement.',
  },
];

export const skills = [
  {
    group: 'Privacy, Consent & Tracking',
    items: ['Google Analytics 4', 'Google Tag Manager', 'Data layer design', 'Server-side tagging', 'Consent Mode v2', 'CMPs (Usercentrics, OneTrust, ConsentManager)', 'GDPR opt-in (transferable to Quebec Law 25 & PIPEDA)', 'Piwik PRO', 'E-commerce & conversion tracking', 'Meta, TikTok & Google Ads tracking'],
  },
  {
    group: 'Data, Automation & Reporting',
    items: ['SQL', 'Google BigQuery', 'Supabase (PostgreSQL)', 'n8n', 'Data Studio (formerly Looker Studio)', 'Supermetrics', 'Google Search Console incl. API', 'Data warehousing (Kimball)'],
  },
  {
    group: 'Technical SEO & GEO',
    items: ['Site audits', 'Crawlability & indexability', 'Site migrations & redirects', 'Core Web Vitals', 'Structured data', 'Hreflang & international SEO', 'Log file analysis', 'GEO (generative engine optimization)', 'AI Overviews & AI Mode visibility', 'AI crawler access & llms.txt', 'AI referral tracking in GA4', 'Screaming Frog', 'Sistrix', 'Ahrefs'],
  },
  {
    group: 'Experimentation & Optimization',
    items: ['SEO split testing', 'A/B testing (Optimizely, Google Optimize)', 'Before/after impact analysis'],
  },
  {
    group: 'Technical Foundations',
    items: ['HTML', 'JavaScript (reading & debugging)', 'Docker', 'Linux', 'Shopify', 'Shopware', 'WooCommerce', 'WordPress', 'TYPO3', 'LLM-based content automation'],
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
      'Implemented and audited GA4 and Google Tag Manager setups for 20 clients across 12 industries, including Consent Mode v2 with CMP integration, data layer design, e-commerce tracking and server-side tagging. Led Universal Analytics-to-GA4 migrations and kept tracking intact through relaunches.',
      'Built GDPR-compliant tracking from scratch for several subsidiaries of a leading German technology group, plus actionable Data Studio dashboards for stakeholders.',
      'Built 20-page Data Studio dashboards for 12 portals of a B2B media group in the automotive and mobility industry; integrated Meta, LinkedIn and Brevo data via Supermetrics and added a BigQuery-backed benchmark dashboard.',
      'Led content strategy, technical SEO and link building for two patient awareness portals on rare autoimmune diseases; as of 2026, one portal ranks in the top 10 for 35 of 41 tracked keywords, 12 of them at #1.',
      'Analyzed client visibility in AI search (Google AI Overviews, AI Mode, ChatGPT, Perplexity) and turned the findings into actionable technical SEO and content measures to improve generative engine optimization (GEO); tracked the resulting AI referral traffic in GA4.',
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
      'Built AI-driven content automation that generated ~20,000 destination and route landing pages, combining ChatGPT with live port, ship and itinerary data from the in-house API.',
      'Ran SEO split tests comparing groups of similar landing pages against control groups in GA4 and Google Search Console; the AI-generated pages outperformed the existing content on click-through rate.',
      'Set up content operations (editorial calendar, workflows, reporting) across marketing, design and tech teams.',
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
      'Led a team of 5–7 SEO specialists as functional lead, was involved in hiring decisions and stood in for the Director of Organic Search when needed.',
      'As the agency’s tracking expert, built and led its analytics service: tracking setups, GDPR integration when the regulation took effect in 2018, GA4 migrations and training.',
      'For the largest client, a dermatology pharma brand, led the organic strategy and continued it as a freelancer: organic sessions grew from under 200,000 (2019) to ~1 million per year (2022), with a further +48% year over year in early 2023.',
      'Managed SEO for ~20 B2B, B2C and e-commerce clients, delivering a technical SEO audit almost every month and guiding client relaunches.',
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
      'Handled the technical optimization of the multilingual sites (hreflang, internationalization) and developed the international SEO strategy.',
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
