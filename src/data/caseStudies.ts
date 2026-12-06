// Case studies: one entry per project. The homepage cards, the detail pages under /case-studies/,
// their Schema.org markup and /llms.txt are all generated from this file.
// No client approvals exist (Ole, 2026-12-05): keep every client fully anonymous and all numbers rough.
// No industries narrower than needed, no countries, exact dates, search volumes or tool vendors that identify a client.
// Canadian English (-ize, colour, centre).

export type Table = { caption: string; head: string[]; rows: string[][]; note?: string };
export type Bars = { caption: string; items: { label: string; value: number; display: string; before?: number; beforeDisplay?: string }[]; legend?: [string, string]; note?: string };
export type Block = {
  heading: string;
  paragraphs?: string[];
  steps?: { title: string; text: string }[];
  list?: string[];
  table?: Table;
  bars?: Bars;
  after?: string[];
};
export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  client: string;
  period: string;
  role: string;
  tools: string[];
  summary: string;
  metrics: { value: string; label: string }[];
  blocks: Block[];
  method: string;
  published: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'market-research-data-pipeline',
    title: 'Traceable market research analysis in Python and Excel',
    kicker: 'Analytics engineering · Data quality',
    client: 'Large industrial technology company',
    period: '2026',
    role: 'Question mapping, Python ETL pipeline, Excel analysis with a central filter panel, quality assurance',
    tools: ['Python', 'Excel', 'LLM-assisted development'],
    summary: 'Earlier AI-assisted analyses had produced figures that did not hold up when recalculated. I built a Python pipeline that maps every raw data column to its question and calculates each result on the correct base. The client now filters both studies by target group in Excel themselves.',
    metrics: [
      { value: '~500', label: 'respondents across two B2B market research studies' },
      { value: '~2,500', label: 'raw data columns mapped to their questions' },
      { value: '0', label: 'discrepancies across 700,000+ validated raw values' },
    ],
    blocks: [
      {
        heading: 'Challenge',
        paragraphs: [
          'Two B2B surveys were meant to show how purchasing decisions are made, who is involved and which criteria matter when choosing a provider. One study surveyed end customers, the other the planners and consultants who advise them. Both used complex follow-up and matrix questions, which left a few thousand raw data columns.',
          'The client had already tried AI-based analyses. Some results looked plausible but did not match when checked against Excel formulas. Two requirements were therefore non-negotiable: every figure must be traceable back to the raw response, and the client must be able to filter the results by target group in Excel themselves. Both studies also had to be comparable later on.',
        ],
      },
      {
        heading: 'Approach',
        steps: [
          { title: 'Link the questionnaire to the raw data', text: 'A documented question mapping assigns every raw data column to its question, question type and attributes. Checking it against the original questionnaire uncovered errors in the existing question index, such as missing splits and an open question recorded as single choice.' },
          { title: 'Calculate results by question type', text: 'A Python pipeline keeps raw values, mapping, calculation and presentation separate. Multiple choice, ratings, matrix questions and free text are each analyzed in the way that fits them. Answer options nobody picked stay visible.' },
          { title: 'Use the right base for every question', text: 'For follow-up questions, only respondents who actually saw the question according to the survey logic count. This matters: ten mentions out of a base of 20 is 50%, but out of a few hundred respondents it is only about 3%.' },
          { title: 'Excel built for the client', text: 'Every question gets its own sheet with count, base and share, plus the answers at respondent level. A central filter panel applies to all question sheets and combines filters such as age, industry, company size and job function.' },
          { title: 'Perspective as its own dimension', text: 'Every answer is tagged with whose view it reflects: end customers about themselves, advisers about themselves, or advisers about their customers. In later comparisons it stays clear what a number is based on.' },
          { title: 'Clean up provider names', text: 'Around 240 spellings of spontaneously named providers were consolidated into about 160 clean names. Only unambiguous variants were merged, the mapping is documented, and every mention and linked answer was preserved.' },
        ],
      },
      {
        heading: 'Quality assurance',
        paragraphs: ['Every figure was recalculated independently from the raw data. The pipeline stops as soon as a mandatory check fails.'],
        list: [
          'More than 700,000 raw values and tens of thousands of free-text cells checked against the source export',
          'All result tables recalculated for the full sample, single filters and combinations of up to seven filters',
          'Hundreds of routing and linkage checks for follow-up questions, using a second, independent read path',
          '<strong>Zero discrepancies</strong> in every check',
        ],
        after: ['A formula test also exposed a classic Excel trap: <code>COUNTIFS</code> treats “Example Ltd” and “example ltd” as the same value and reads a label like “&gt; 60” as a comparison. Unique numeric answer codes per column solved it, while the answer texts stayed readable for the client.'],
      },
      {
        heading: 'Result',
        paragraphs: [
          'The client received an Excel workbook for each study in which they can analyze the full sample and any target group across all questions themselves, with count, base and share visible for every result. Python handles the reproducible processing, Excel the client-facing presentation, and the shared segmentation makes both studies directly comparable.',
        ],
      },
      {
        heading: 'How AI was used',
        paragraphs: [
          'I built the pipeline with the help of an LLM. Unlike the client’s earlier AI-based analyses, the AI helped write the code, not calculate the results. Every figure is computed deterministically in Python and Excel and automatically validated against the raw data, combining the speed of AI with the reliability of traditional data processing.',
        ],
      },
    ],
    method: 'The client is not named and details that could identify the client, the studies or the providers mentioned have been left out. Numbers are rounded.',
    published: '2026-12-06',
  },
  {
    slug: 'b2b-publisher-tracking-reporting',
    title: 'Unified tracking and reporting for a group of B2B trade magazines',
    kicker: 'Measurement · Reporting',
    client: 'B2B trade publisher with around ten magazine websites and online shops',
    period: '2023 – present',
    role: 'Tracking concept and ongoing implementation with a partner agency; designed and built the benchmark dashboards; advised on the BigQuery setup',
    tools: ['GA4', 'Consent Mode v2', 'BigQuery', 'Supermetrics', 'Data Studio'],
    summary: 'Around ten trade magazines, each with its own modules, and data spread across many tools. I own the tracking framework that measures all of them the same way, and built the reports and benchmark dashboards that editorial and ad sales teams use to steer their portals.',
    metrics: [
      { value: '~10', label: 'magazine sites and shops on one GA4 tracking standard' },
      { value: '20+', label: 'report pages per magazine, each answering one team question' },
      { value: '~10', label: 'data sources combined in one benchmark dashboard' },
      { value: 'Millions', label: 'of page views a year on the largest portal' },
    ],
    blocks: [
      {
        heading: 'Challenge',
        paragraphs: [
          'The publisher runs a group of trade magazines with their own websites, newsletters, web push and social media channels. Data was spread across many tools, and every website had its own modules, such as advertorials, directories, events, podcasts or job boards.',
          'The goal was tracking that works the same way across all magazines and respects privacy rules. On top of it, editorial and ad sales teams needed to see reliably which content, channels and ad formats work, and compare the portals with each other.',
        ],
      },
      {
        heading: 'Tracking concept and implementation',
        steps: [
          { title: 'One tracking framework', text: 'A shared GA4 standard for all magazines and shops, with content groups and consistent naming for events and parameters.' },
          { title: 'Google Consent Mode v2', text: 'Implemented so that tracking and advertising correctly respect each visitor’s consent.' },
          { title: 'Event tracking for every module', text: 'Clicks on headlines, teasers, advertorials, job listings and events; on-site search including click-through rate on results; scroll depth; social sharing; newsletter sign-ups and podcast subscriptions.' },
          { title: 'AI traffic made visible', text: 'Visits from AI assistants such as ChatGPT, Perplexity, Gemini, Claude and Copilot are reported as their own channel.' },
          { title: 'Ongoing implementation', text: 'New modules, websites, analyses and reports are added and documented as the publisher’s needs evolve.' },
        ],
      },
      {
        heading: 'Reporting for every magazine',
        paragraphs: ['Every magazine gets a report of 20+ pages covering four weeks, compared with the previous year. Each page answers a concrete question from editorial or sales.'],
        table: {
          caption: 'What the magazine reports answer',
          head: ['Area', 'Example questions'],
          rows: [
            ['Reach', 'Where do readers of the top articles come from? Which content groups perform best?'],
            ['Advertising', 'How often are banners served and clicked? Where do the readers of an advertorial come from?'],
            ['Modules', 'Which teasers, events, jobs and directory listings get clicked?'],
            ['Search', 'What do users search for on the site, and which results do they click?'],
            ['Google', 'How many clicks come from Search, Discover and News, and for which terms?'],
            ['Channels', 'How do newsletters, web push, podcasts and social media perform?'],
            ['AI', 'How many users arrive via AI assistants, and on which pages?'],
          ],
        },
        after: ['The reports surface insights that would be invisible without clean tracking. For one news-focused magazine, Google Discover brought in about twice as many clicks as classic Google Search, and visits from AI assistants grew several times over within a year.'],
      },
      {
        heading: 'Benchmark dashboard',
        paragraphs: [
          'I designed and built the benchmark dashboards. They bring the data from all channels together in one place: GA4 data flows into BigQuery through the native export, and Supermetrics pulls in the other sources. The publisher set up the connections with its own accounts, with our advice and support.',
          'For each portal, the dashboard shows totals and averages per month, week and day: website reach and reach of individual sections, clicks from Google Search, Discover and News, newsletter and push performance, and social media reach. This creates benchmarks that editorial and sales can measure new numbers against, and lets the portals be compared over long periods.',
        ],
      },
    ],
    method: 'The publisher, its magazines, advertisers and domains are not named. Numbers are rounded, and audience growth in the reports is the editorial teams’ achievement, so it is not claimed here.',
    published: '2026-12-06',
  },
  {
    slug: 'health-awareness-portal',
    title: 'Launching a health awareness portal: SEO and measurement',
    kicker: 'SEO · Measurement',
    client: 'Pharmaceutical company, patient awareness portal for a rare disease',
    period: '2022 – present',
    role: 'Content strategy and keyword research (with a partner agency), SEO for the launch, ongoing content optimization, link building, tracking and reporting',
    tools: ['Google Search Console', 'GA4', 'Screaming Frog', 'Sistrix', 'Ahrefs', 'Searchmetrics', 'Consent management platform', 'Data Studio'],
    summary: 'A brand-new domain competing with clinics, health insurers and large health portals for a small set of search terms. Organic sessions roughly quadrupled in two years and most core terms now rank on page one. Fixing the tracking then showed which channel really works.',
    metrics: [
      { value: '~4×', label: 'organic sessions, launch year vs. two years later' },
      { value: '3 in 4', label: 'tracked core keywords in Google’s top 10' },
      { value: '60+', label: 'editorial backlinks from trade journals and news sites' },
      { value: '~3×', label: 'conversion rate of organic visitors vs. paid search' },
    ],
    blocks: [
      {
        heading: 'Challenge',
        paragraphs: [
          'The portal was built from scratch to reach patients and their families with clear information on symptoms, diagnosis, treatment and daily life, and to raise awareness of the disease.',
          'For a rare disease, search volume is small. Clinics, health insurers and large health portals with a lot of authority compete for the few relevant terms. A new domain had to earn that visibility first.',
        ],
      },
      {
        heading: 'Approach',
        steps: [
          { title: 'Content strategy', text: 'Defined the topic areas together with a partner agency: symptoms, treatment, daily life and patient stories.' },
          { title: 'Keyword research', text: 'Mapped terms from broad symptom and disease queries to the long tail, such as work, nutrition, family planning and exercise, and assigned them to pages.' },
          { title: 'Technical launch', text: 'Handled the SEO side of the launch, from site structure to indexing.' },
          { title: 'Content optimization after launch', text: 'Continuously sharpened existing pages based on rankings and search queries, and added first-hand patient stories.' },
          { title: 'Sustainable link building', text: 'Built more than 60 links from relevant trade journals and news sites through partnerships over several years. This was the strongest lever for the new domain’s authority.' },
        ],
      },
      {
        heading: 'Results in search',
        paragraphs: [
          'Organic sessions roughly quadrupled from the launch year to two years later. Visibility grew most on the queries with the highest volume: the most important symptom query climbed from the bottom of page one to the top spots, a broad symptom term that large health portals compete for moved from page two into the top 5, and the name of the disease itself now sits at the edge of page one.',
          'Roughly three out of four tracked core keywords now rank in Google’s top 10, up from about half when ranking tracking began. Around 80% of ranking pages average a top 10 position, and patient stories reach the top spots at times with above-average click-through rates.',
        ],
      },
      {
        heading: 'Measurement and reporting',
        paragraphs: ['Later, the focus shifted to reliable data. An analysis revealed several fundamental tracking errors that distorted the numbers and in part did not respect privacy rules.'],
        list: [
          '<strong>Tracking audit:</strong> analytics fired at times without consent, file downloads were counted twice, and events that fired too early created sessions without a landing page. A bug in the consent banner delayed tracking after opt-in. All issues were identified and fixed.',
          '<strong>Consent and privacy:</strong> optimized the consent banner and made all tracking points privacy-compliant.',
          '<strong>Campaign tracking:</strong> wrote cross-channel tracking concepts for new campaigns, with event tracking for downloads, app clicks, newsletter sign-ups and videos.',
          '<strong>Website performance dashboard:</strong> combines GA4, Search Console, Google Ads and crawl data to show campaign impact by channel, page and conversion. A tracking history documents every fix so numbers can be read correctly over time.',
        ],
        after: ['Clean data showed which channel delivers the most valuable visitors: organic visitors downloaded the portal’s key resource about three times as often as visitors from paid search, and stayed on the site longer.'],
      },
    ],
    method: 'The disease, company and domain are not named, and keywords are described rather than quoted. Numbers are rounded. Consent handling was corrected during the project, so session counts before and after are not fully like for like; Search Console data, which does not depend on consent, supports the trend.',
    published: '2026-12-06',
  },
  {
    slug: 'skincare-advice-hub',
    title: 'Building a skincare advice hub into a brand’s biggest organic channel',
    kicker: 'SEO strategy · Content',
    client: 'International skincare brand, consumer website for one European market',
    period: '2019 – 2023',
    role: 'SEO strategy, keyword and topic research, content concept, SEO audits, relaunch support, link building, coordination with the tech team',
    tools: ['Google Search Console', 'Universal Analytics', 'Screaming Frog', 'Semrush', 'Sistrix', 'Searchmetrics (now Conductor)', 'Ahrefs'],
    summary: 'A product-heavy brand website reached almost only existing fans through Google. We built an advice hub on common skin concerns, matched every page to one search intent and worked products in without a hard sell. It grew into the brand’s largest organic channel.',
    metrics: [
      { value: '~200', label: 'advice articles built from a handful of pages' },
      { value: '~60%', label: 'of all organic clicks on the domain' },
      { value: '+40%', label: 'organic clicks to the hub in just over a year' },
      { value: '~4%', label: 'of organic hub visitors clicked through to buy online or find a retailer' },
    ],
    blocks: [
      {
        heading: 'Challenge',
        paragraphs: [
          'The brand website was strongly product-focused and mainly reached people through Google who already knew the brand. There was hardly any advice content: a handful of standalone pages brought in only a small amount of organic traffic.',
          'The goal was to reach people with specific skin concerns while they were still researching. The advice hub was meant to grow visibility and organic traffic and to feature the products credibly, without a hard sell.',
        ],
      },
      {
        heading: 'Approach',
        steps: [
          { title: 'Keyword and topic research', text: 'Mapped search demand around skin concerns and grouped it into topic clusters such as acne, eczema, redness, dry skin and sun protection.' },
          { title: 'One search intent per page', text: 'Defined for every topic what users really want to know (symptoms, causes, treatment, home remedies, body area) and aligned each article to exactly that.' },
          { title: 'Hub-and-spoke structure', text: 'Topic hubs with sub-pages on symptoms, causes and treatment, connected through breadcrumbs and internal links.' },
          { title: 'Content production', text: 'Grew the hub to around 200 in-depth advice articles with images and some videos.' },
          { title: 'Templates and CTAs with the tech team', text: 'Designed landing pages so products and calls to action are clearly visible without breaking the advice character: product links on every advice page, a newsletter module on most and cross-selling on many.' },
          { title: 'Regular SEO audits with action plans', text: 'Detailed technical and content audits at regular intervals, each turned into a prioritized action plan. Between audits, crawls combined with Google Search Console and Google Analytics data flagged pages with potential.' },
          { title: 'Link profile', text: 'Cleaned up and strengthened the domain’s backlink profile and built new, relevant links to support the advice content.' },
          { title: 'Relaunches and a CMS migration', text: 'Supported several relaunches on the SEO side, including a major one with a change of CMS and a new URL structure: redirect mapping, crawl checks and layout feedback. Organic clicks held steady through the migration. The site ran on a central CMS shared by several country sites, and this market’s advice hub was the exception, so every template change needed close alignment with the central team.' },
        ],
      },
      {
        heading: 'Results',
        paragraphs: [
          'The advice content grew from a handful of pages to the domain’s largest section, with nearly 60% of all organic clicks. In the final year alone, organic clicks to the hub rose by about 40% and Google impressions by more than half. The number of pages ranking in the top 10 grew by about half as well, and the hub’s strongest articles each brought in tens of thousands of clicks a year.',
          'The whole domain benefited too: organic sessions were up by about 40% year over year, and the hub’s bounce rate dropped sharply as the new modules went live. Most hub visitors were new to the brand.',
          'The hub also led to sales: about 4% of organic visitors to advice pages clicked “Buy online” or through to a retailer, and in the sun protection cluster it was closer to 7%.',
        ],
      },
      {
        heading: 'Growth by topic cluster',
        paragraphs: ['The largest clusters carried the volume, while the newly built topics grew fastest.'],
        bars: {
          caption: 'Organic clicks by cluster, indexed (largest cluster in the final year = 100)',
          legend: ['Before', 'After'],
          items: [
            { label: 'Largest cluster', value: 100, display: '100', before: 78, beforeDisplay: '~80' },
            { label: 'Second cluster', value: 80, display: '~80', before: 67, beforeDisplay: '~65' },
            { label: 'Third cluster', value: 74, display: '~75', before: 65, beforeDisplay: '~65' },
            { label: 'Sun protection', value: 24, display: '~25', before: 9, beforeDisplay: '~10' },
            { label: 'Dry skin', value: 16, display: '~15', before: 8, beforeDisplay: '~10' },
            { label: 'Newly built topics', value: 16, display: '~15', before: 0.5, beforeDisplay: '~0' },
          ],
          note: 'Rounded and indexed to protect client data. The starting point includes old advice URLs that had already been redirected to the hub, so the migration does not overstate growth.',
        },
      },
    ],
    method: 'The brand, market and domain are not named. Absolute traffic numbers are left out on purpose, and all figures are rounded. Analytics values end with the sunset of Universal Analytics in 2023.',
    published: '2026-12-06',
  },
];
