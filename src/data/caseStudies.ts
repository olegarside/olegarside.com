// Case studies: one entry per project. The homepage cards, the detail pages under /case-studies/,
// their Schema.org markup and /llms.txt are all generated from this file.
// No client approvals exist (Ole, 2026-12-05): keep every client fully anonymous and all numbers rough.
// No industries narrower than needed, no countries, exact dates, search volumes or tool vendors that identify a client.
// Canadian English (-ize, colour, centre).

export type Table = { caption: string; head: string[]; rows: string[][]; note?: string };
export type Bars = { caption: string; items: { label: string; value: number; display: string; before?: number; beforeDisplay?: string }[]; legend?: [string, string]; note?: string };
export type Flow = { caption: string; stages: { title: string; items: string[] }[]; note?: string };
export type Block = {
  heading: string;
  paragraphs?: string[];
  steps?: { title: string; text: string }[];
  list?: string[];
  table?: Table;
  bars?: Bars;
  flow?: Flow;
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

const all: CaseStudy[] = [
  {
    slug: 'b2b-publisher-tracking-reporting',
    title: 'One GA4 measurement standard and scalable reporting for ~10 trade magazine sites',
    kicker: 'Web analytics · Reporting',
    client: 'B2B trade publisher with around ten magazine websites and online shops',
    period: '2023 – present',
    role: 'Refinement and ongoing implementation of an existing tracking framework with the client and a partner agency; dashboard optimization, implementation and scaling; BigQuery and Supermetrics integration support',
    tools: ['GA4', 'Google Tag Manager', 'Consent Mode v2', 'BigQuery', 'Supermetrics', 'Data Studio'],
    summary: 'Around ten trade magazines, each with its own features, and data scattered across a long list of tools. Working with the publisher and a partner agency, I refined the existing tracking framework to establish consistent measurement across the sites. I optimized, implemented and scaled the publisher’s reporting and benchmark dashboard concepts for its editorial and ad sales teams.',
    metrics: [
      { value: '~10', label: 'magazine sites and shops on one GA4 tracking standard' },
      { value: '20+', label: 'report pages per magazine, each answering a real team question' },
      { value: '~10', label: 'data sources combined in one benchmark dashboard' },
      { value: 'Millions', label: 'of page views a year on the largest site' },
    ],
    blocks: [
      {
        heading: 'The challenge',
        paragraphs: [
          'The publisher runs a group of trade magazines, each with its own website, newsletter, web push and social channels. Data was scattered across many tools, and every site had its own features, from advertorials and directories to events, podcasts and job boards.',
          'The goal was tracking that works the same way on every site and respects privacy rules. On that foundation, the editorial and ad sales teams needed a reliable view of which content, channels and ad formats work, and a way to compare the sites with each other.',
        ],
      },
      {
        heading: 'Measurement and reporting architecture',
        paragraphs: ['A simplified view of how data moves from the magazine sites to the teams who use it. Names of sites, tools and data sources that could identify the client are left out.'],
        flow: {
          caption: 'From consented page interaction to team reporting',
          stages: [
            { title: 'Collect', items: ['~10 magazine sites and shops', 'One shared Google Tag Manager framework', 'Consent Mode v2 on every site', 'Standard content groups, events and parameters'] },
            { title: 'Store', items: ['GA4 with one event schema across all sites', 'Native GA4 export to BigQuery', 'Other sources loaded via Supermetrics: Google Search, Discover & News, newsletter, web push, social'] },
            { title: 'Report', items: ['Data Studio report of 20+ pages per magazine', 'Benchmark dashboard combining ~10 data sources', 'Month, week and day views per site and section'] },
            { title: 'Use', items: ['Editorial teams: content, channels, AI referrals', 'Ad sales: banners, advertorials, listings', 'Site-to-site benchmarks over long periods'] },
          ],
          note: 'Quality checks run across the whole chain: connector health checks, error analysis for failed imports and documentation of every new event.',
        },
      },
      {
        heading: 'Tracking optimization and implementation',
        steps: [
          { title: 'One tracking framework', text: 'Refined the existing GA4 and Google Tag Manager framework with the publisher and a partner agency, standardizing content groups, events and parameter names across the magazines and shops.' },
          { title: 'Google Consent Mode v2', text: 'Set up so that analytics and advertising respect each visitor’s consent choice.' },
          { title: 'Event tracking for every feature', text: 'Clicks on headlines, teasers, advertorials, job listings and events; on-site search, including how often results get clicked; scroll depth; social sharing; newsletter sign-ups and podcast subscriptions.' },
          { title: 'AI traffic made visible', text: 'Visits from AI assistants such as ChatGPT, Perplexity, Gemini, Claude and Copilot show up as their own channel.' },
          { title: 'Ongoing implementation', text: 'New features, websites, analyses and reports are added and documented as the publisher’s needs change.' },
        ],
      },
      {
        heading: 'Reports for every magazine',
        paragraphs: ['Based on the publisher’s reporting concept, I refined the reports, implemented them and scaled them across the magazines. Each magazine gets a report of 20+ pages covering four weeks, compared with the same period last year. Every page answers a specific question from the editorial or sales team.'],
        table: {
          caption: 'Questions the magazine reports answer',
          head: ['Area', 'Example questions'],
          rows: [
            ['Reach', 'Where do readers of the top articles come from? Which content groups perform best?'],
            ['Advertising', 'How often are banners shown and clicked? Where do an advertorial’s readers come from?'],
            ['Site features', 'Which teasers, events, jobs and directory listings get clicked?'],
            ['On-site search', 'What are people searching for on the site, and which results do they click?'],
            ['Google', 'How many clicks come from Search, Discover and News, and for which terms?'],
            ['Channels', 'How are newsletters, web push, podcasts and social media performing?'],
            ['AI', 'How many people arrive through AI assistants, and which pages do they land on?'],
          ],
        },
      },
      {
        heading: 'Benchmark dashboard and data pipeline',
        paragraphs: [
          'The publisher developed the benchmark dashboard concept and initially set up BigQuery and Supermetrics. I refined the concept, implemented the dashboards and scaled the reporting across its magazine brands. GA4 data flows into BigQuery through the native export, and Supermetrics brings in the other sources. My ongoing role includes optimizing the existing connections, troubleshooting import issues and supporting the rollout across the brands.',
          'For each site, the dashboard shows totals and averages by month, week and day: reach for the site and its sections, clicks from Google Search, Discover and News, newsletter and push performance, and social reach. That gives the editorial and sales teams benchmarks to measure new numbers against and lets them compare the sites over long periods.',
        ],
        list: [
          '<strong>Regular connector health checks:</strong> making sure every data source keeps loading into BigQuery completely and on schedule.',
          '<strong>Error analysis:</strong> tracking down failed or incomplete imports and fixing the root cause.',
          '<strong>Import optimization:</strong> fine-tuning existing data imports into BigQuery and adapting the integrations as reporting expands across brands, keeping data consistent and efficient to query.',
        ],
      },
    ],
    method: 'The publisher, its magazines, advertisers and domains aren’t named, and all numbers are rounded. Audience growth shown in the reports is the editorial teams’ achievement, so I don’t claim it here.',
    published: '2026-12-06',
  },
  {
    slug: 'market-research-data-pipeline',
    title: 'A traceable Python data pipeline for B2B market research, with zero discrepancies',
    kicker: 'Analytics engineering · Data quality',
    client: 'Large industrial technology company',
    period: '2026',
    role: 'Question mapping, Python ETL pipeline, Excel analysis with a central filter panel, quality assurance',
    tools: ['Python', 'Excel', 'LLM-assisted development'],
    summary: 'The client’s earlier AI-assisted analyses produced figures that didn’t hold up when someone recalculated them. Using LLM-assisted development, I built a Python pipeline that maps every raw data column to its question and calculates each result on the right base. Now the client can slice both studies by target group in Excel on their own.',
    metrics: [
      { value: '~500', label: 'respondents across two B2B market research studies' },
      { value: '~2,500', label: 'raw data columns mapped to their questions' },
      { value: '0', label: 'discrepancies across 700,000+ validated raw values' },
    ],
    blocks: [
      {
        heading: 'The challenge',
        paragraphs: [
          'Two B2B surveys set out to show how purchasing decisions get made, who’s involved and which criteria matter when choosing a provider. One study surveyed end customers, the other the planners and consultants who advise them. Both relied heavily on follow-up and matrix questions, which left a few thousand raw data columns to make sense of.',
          'The client had already tried AI-based analyses. Some results looked plausible, but they didn’t match when checked against Excel formulas. That made two requirements non-negotiable: every figure had to be traceable back to the raw response, and the client needed to be able to filter results by target group in Excel themselves. The two studies also had to be comparable down the road.',
        ],
      },
      {
        heading: 'How I approached it',
        steps: [
          { title: 'Link the questionnaire to the raw data', text: 'A documented question mapping ties every raw data column to its question, question type and attributes. Checking it against the original questionnaire turned up errors in the existing question index, such as missing splits and an open-ended question that had been recorded as single choice.' },
          { title: 'Calculate results by question type', text: 'The Python pipeline keeps raw values, mapping, calculation and presentation separate. Multiple choice, ratings, matrix questions and open-ended answers are each handled the way they should be, and answer options nobody picked stay visible.' },
          { title: 'Use the right base for every question', text: 'For follow-up questions, only respondents who actually saw the question count. It sounds like a detail, but it changes everything: ten mentions out of 20 eligible respondents is 50%, while ten out of a few hundred is about 3%.' },
          { title: 'Build the Excel workbook for the client', text: 'Each question gets its own sheet with count, base and share, plus the answers at respondent level. One central filter panel drives every sheet and lets the client combine filters such as age, industry, company size and job function.' },
          { title: 'Treat perspective as its own dimension', text: 'Every answer is tagged with whose view it reflects: end customers about themselves, advisers about themselves, or advisers about their customers. That way, it’s always clear what a number is based on when the studies are compared.' },
          { title: 'Clean up provider names', text: 'Around 240 different spellings of providers named in open-ended answers were consolidated into about 160 clean names. Only clear-cut variants were merged, the mapping is documented, and every mention and linked answer was kept.' },
        ],
      },
      {
        heading: 'Quality assurance',
        paragraphs: ['Every figure was recalculated independently from the raw data, and the pipeline stops as soon as a mandatory check fails.'],
        list: [
          'More than 700,000 raw values and tens of thousands of open-ended answers checked against the source export',
          'All result tables recalculated for the full sample, for single filters and for combinations of up to seven filters',
          'Hundreds of routing and linkage checks for follow-up questions, using a second, independent way of reading the data',
          '<strong>Zero discrepancies</strong> in every check',
        ],
        after: ['A formula test also caught a classic Excel trap: <code>COUNTIFS</code> treats “Example Ltd” and “example ltd” as the same value and reads a label like “&gt; 60” as a comparison. Switching to unique numeric answer codes per column fixed it, while the answer text stayed readable for the client.'],
      },
      {
        heading: 'The result',
        paragraphs: [
          'The client got an Excel workbook for each study and can now analyze the full sample or any target group across every question on their own, with count, base and share shown for each result. Python takes care of the reproducible processing and Excel of the client-facing view, and the shared segmentation makes the two studies directly comparable.',
        ],
      },
      {
        heading: 'How I used AI',
        paragraphs: [
          'I built the pipeline with help from an LLM. The difference from the client’s earlier AI-based analyses is that the AI helped write the code, not calculate the results. Every figure is computed deterministically in Python and Excel and checked automatically against the raw data, so the project gets the speed of AI with the reliability of traditional data processing.',
        ],
      },
    ],
    method: 'The client isn’t named, and I’ve left out anything that could identify the client, the studies or the providers mentioned. All numbers are rounded.',
    published: '2026-12-06',
  },
  {
    slug: 'health-awareness-portal',
    title: 'Launching a health awareness portal into Google’s top 10 for ~75% of core keywords',
    kicker: 'SEO · Web analytics',
    client: 'Pharmaceutical company, patient awareness portal for a rare disease',
    period: '2022 – present',
    role: 'Content strategy and keyword research with a partner agency, technical SEO launch support, ongoing content optimization, link building, tracking and reporting',
    tools: ['Google Search Console', 'GA4', 'Screaming Frog', 'Sistrix', 'Ahrefs', 'Searchmetrics', 'Consent management platform', 'Data Studio'],
    summary: 'A brand-new domain up against clinics, health insurers and big health portals for a small set of search terms. Measured without cookies, organic search visits grew by about 75% within a year and a half, and most of the core terms for the disease now rank on page one. Working with a partner agency, I supported this growth through content strategy, technical SEO and ongoing optimization. Improvements to tracking also made it possible to assess channel performance more reliably.',
    metrics: [
      { value: '~1.75×', label: 'organic search visits within 18 months, measured without cookies' },
      { value: '~75%', label: 'of tracked core keywords in Google’s top 10' },
      { value: '60+', label: 'editorial backlinks from trade journals and news sites' },
      { value: '~3×', label: 'conversion rate of organic visitors vs. paid search' },
    ],
    blocks: [
      {
        heading: 'The challenge',
        paragraphs: [
          'The portal was built from scratch to give patients and their families clear information on symptoms, diagnosis, treatment and everyday life, and to raise awareness of the disease.',
          'With a rare disease, search volume is small, and clinics, health insurers and big health portals with plenty of authority compete for the few terms that matter. As a new domain, the portal had to earn its visibility first.',
        ],
      },
      {
        heading: 'How I approached it',
        steps: [
          { title: 'Content strategy', text: 'Worked with a partner agency to define the main topic areas: symptoms, treatment, everyday life and patient stories.' },
          { title: 'Keyword research', text: 'Mapped search terms from broad symptom and disease queries down to the long tail, such as work, nutrition, family planning and exercise, and matched them to pages.' },
          { title: 'Technical launch', text: 'Provided SEO requirements and launch support, from site structure to indexing, in collaboration with the project team.' },
          { title: 'Content optimization after launch', text: 'Identified content optimization opportunities based on rankings and search queries, and incorporated first-hand patient stories into the content strategy.' },
          { title: 'Sustainable link building', text: 'Link-building efforts through partnerships over several years resulted in more than 60 links from relevant trade journals and news sites. For a new domain, this was the biggest lever for building authority.' },
        ],
      },
      {
        heading: 'Results in search',
        paragraphs: [
          'A cookieless analytics tool that doesn’t depend on consent shows organic search visits growing by about 75% from the portal’s first autumn to the first half of its third year. Search Console clicks then held roughly at that level for another year. Visibility grew most on the highest-volume queries. The most important symptom query climbed from the bottom of page one to the top spots, a broad symptom term that big health portals compete for moved from page two into the top five, and the name of the disease itself now sits right at the edge of page one.',
          'About three in four tracked core keywords now rank in Google’s top 10, up from roughly half when rank tracking began. Around 80% of ranking pages sit in the top 10 on average, and patient stories sometimes reach the very top with above-average click-through rates.',
        ],
        bars: {
          caption: 'Organic search visits per quarter, indexed (months 7–9 after launch = 100)',
          items: [
            { label: 'Months 7–9', value: 100, display: '100' },
            { label: 'Months 10–12', value: 114, display: '114' },
            { label: 'Months 13–15', value: 129, display: '129' },
            { label: 'Months 16–18', value: 119, display: '119' },
            { label: 'Months 19–21', value: 122, display: '122' },
            { label: 'Months 22–24', value: 176, display: '176' },
            { label: 'Months 25–27', value: 173, display: '173' },
          ],
          note: 'Source: cookieless analytics, which counts visits regardless of consent choices. Actual visit counts aren’t shown. Earlier months aren’t available in this tool.',
        },
      },
      {
        heading: 'Tracking and reporting',
        paragraphs: ['More recently, the focus has shifted to data quality. An analysis uncovered several basic tracking errors that skewed the numbers, and some of them weren’t privacy-compliant.'],
        list: [
          '<strong>Tracking audit:</strong> analytics sometimes fired without consent, file downloads were counted twice, and events that fired too early created sessions without a landing page. A bug in the consent banner also delayed tracking after people opted in. I identified these issues through the audit and worked on resolving them, including direct fixes in the tracking setup.',
          '<strong>Cookieless comparison:</strong> compared GA4 with a cookieless analytics tool day by day. Consent-based GA4 captured only about a quarter of organic visits, so channel numbers in GA4 have to be read as a sample, not a total.',
          '<strong>Consent and privacy:</strong> optimized consent handling in the tracking setup and addressed issues with the consent banner in collaboration with the project team.',
          '<strong>Campaign tracking:</strong> wrote cross-channel tracking plans for new campaigns, with event tracking for downloads, app clicks, newsletter sign-ups and videos.',
          '<strong>Website performance dashboard:</strong> brings together GA4, Search Console, Google Ads and crawl data to show campaign impact by channel, page and conversion. A tracking log records every fix, so the numbers can be read correctly over time.',
        ],
        after: ['With clean data, it became clear which channel brings the most valuable visitors: people arriving from organic search downloaded the portal’s key resource about three times as often as visitors from paid search, and they stayed on the site longer.'],
      },
    ],
    method: 'The disease, company and domain aren’t named, and keywords are described rather than quoted. All numbers are rounded or indexed. The growth trend comes from cookieless analytics and Search Console, which don’t depend on consent. GA4 session counts changed when consent handling was corrected, so they aren’t used for the trend.',
    published: '2026-12-06',
  },
  {
    slug: 'skincare-advice-hub',
    title: 'SEO and content strategy behind a skincare brand’s largest organic channel',
    kicker: 'SEO strategy · Content',
    client: 'International skincare group with several brands; this case covers one brand’s consumer website in one European market',
    period: '2019 – 2023',
    role: 'SEO strategy, keyword and topic research, content planning, writer briefings, production coordination, SEO optimization, technical audits and action plans, relaunch support, link building and collaboration with the tech team',
    tools: ['Google Search Console', 'Universal Analytics', 'Screaming Frog', 'Semrush', 'Sistrix', 'Searchmetrics (now Conductor)', 'Ahrefs'],
    summary: 'The brand’s product-heavy website mostly reached existing fans through Google. Working with the client, writers and technical teams, I led the SEO and content strategy for an advice hub around common skin concerns. My role covered content planning, writer briefings, production coordination and SEO optimization, with a focus on matching search intent and integrating products naturally. The hub grew into the brand’s largest organic channel.',
    metrics: [
      { value: '~200', label: 'advice articles, grown from a handful of pages' },
      { value: '~60%', label: 'of all organic clicks on the domain' },
      { value: '+40%', label: 'organic clicks to the hub in just over a year' },
      { value: '~4%', label: 'of organic hub visitors clicked through to buy online or find a retailer' },
    ],
    blocks: [
      {
        heading: 'The challenge',
        paragraphs: [
          'The brand website was very product-focused, and most of its Google traffic came from people who already knew the brand. There was hardly any advice content: just a handful of standalone pages bringing in a small amount of organic traffic.',
          'The goal was to reach people with specific skin concerns while they were still researching. The advice hub needed to grow visibility and organic traffic, and to feature the products in a credible way without a hard sell.',
        ],
      },
      {
        heading: 'How I approached it',
        steps: [
          { title: 'Keyword and topic research', text: 'Mapped search demand around common skin concerns and grouped it into topic clusters, from large, established conditions to seasonal and niche topics.' },
          { title: 'One search intent per page', text: 'Identified the search intent behind each topic (symptoms, causes, treatment, home remedies, where on the body) and translated it into detailed briefs for writers, so each article addressed a distinct user need.' },
          { title: 'Hub-and-spoke structure', text: 'Planned topic hubs with sub-pages on symptoms, causes and treatment, and defined internal linking and breadcrumb requirements for the technical team.' },
          { title: 'Content planning and production coordination', text: 'Planned and coordinated the expansion of the hub to around 200 in-depth advice articles with images and some videos. Writers produced the articles based on my briefs, and I focused on SEO optimization.' },
          { title: 'Templates and calls to action with the tech team', text: 'Defined SEO and content requirements for landing page templates and worked with the tech team to make products and calls to action easy to find without taking away from the advice: product links on every advice page, a newsletter sign-up on most and cross-selling on many.' },
          { title: 'Regular SEO audits with action plans', text: 'Ran detailed technical and content audits at regular intervals and turned each one into a prioritized action plan. In between, crawls combined with Google Search Console and Google Analytics data flagged pages with untapped potential.' },
          { title: 'Link profile', text: 'Reviewed and optimized the domain’s backlink profile and supported link-building efforts to strengthen the advice content.' },
          { title: 'Relaunches and a CMS migration', text: 'Supported several relaunches on the SEO side, including a major one with a new CMS and a new URL structure: redirect mapping, crawl checks and layout feedback. Organic clicks held steady through the migration. The site ran on a central CMS shared by several country sites, and this market’s advice hub was the exception, so every template change needed close coordination with the central team.' },
        ],
      },
      {
        heading: 'Results',
        paragraphs: [
          'The advice content grew from a handful of pages into the domain’s largest section, bringing in nearly 60% of all organic clicks. In the last year alone, organic clicks to the hub rose by about 40% and Google impressions by more than half. The number of pages ranking in the top 10 grew by about half too, and the strongest articles each brought in tens of thousands of clicks a year.',
          'The whole domain benefited as well: organic sessions were up about 40% year over year, and the hub’s bounce rate dropped sharply once the new page modules went live. Most hub visitors were new to the brand.',
          'The hub also generated purchase-related clicks: about 4% of organic visitors to the advice pages clicked “Buy online” or through to a retailer, and in the best-performing cluster it was closer to 7%.',
        ],
      },
      {
        heading: 'Growth by topic cluster',
        paragraphs: ['The large, established clusters carried most of the volume, while the newer topics grew fastest.'],
        bars: {
          caption: 'Organic clicks by topic cluster, indexed (largest cluster in the final year = 100)',
          legend: ['Before', 'After'],
          items: [
            { label: 'Established cluster A', value: 100, display: '100', before: 78, beforeDisplay: '~80' },
            { label: 'Established cluster B', value: 80, display: '~80', before: 67, beforeDisplay: '~65' },
            { label: 'Established cluster C', value: 74, display: '~75', before: 65, beforeDisplay: '~65' },
            { label: 'Seasonal cluster', value: 24, display: '~25', before: 9, beforeDisplay: '~10' },
            { label: 'Expanded cluster', value: 16, display: '~15', before: 8, beforeDisplay: '~10' },
            { label: 'Newly built clusters', value: 16, display: '~15', before: 0.5, beforeDisplay: '~0' },
          ],
          note: 'Rounded and indexed to protect client data. The starting point includes old advice URLs that already redirected to the hub, so the migration doesn’t inflate the growth.',
        },
      },
    ],
    method: 'The brand, market and domain aren’t named. Absolute traffic numbers are left out on purpose, and all figures are rounded. Analytics data ends with the sunset of Universal Analytics in 2023.',
    published: '2026-12-06',
  },
];

// Display order: SEO + analytics projects first (positioning since 2026-12-07).
const order = ['health-awareness-portal', 'skincare-advice-hub', 'b2b-publisher-tracking-reporting', 'market-research-data-pipeline'];
export const caseStudies: CaseStudy[] = [...all].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
