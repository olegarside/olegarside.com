// /llms.txt: a plain Markdown summary of this CV for AI assistants (https://llmstxt.org).
// Generated from the same data as the page, so it never drifts.
import type { APIRoute } from 'astro';
import { person, summary, focus, experience, certifications, languages } from '../data/cv';
import { caseStudies } from '../data/caseStudies';

export const GET: APIRoute = () => {
  const site = 'https://olegarside.com';
  const lines = [
    `# ${person.name}`,
    '',
    `> ${person.headline}. Based in ${person.location.label}. ${person.availability}. ${person.workStatus}.`,
    '',
    ...summary.flatMap((p) => [p, '']),
    '## Focus',
    ...focus.map((f) => `- **${f.title}:** ${f.text}`),
    '',
    '## Case studies',
    ...caseStudies.map((c) => `- [${c.title}](${site}/case-studies/${c.slug}): ${c.summary}`),
    '',
    '## Experience',
    ...experience.map((j) => `- ${j.title}, ${j.org} (${j.dates})`),
    '',
    '## Certifications',
    ...certifications.map((c) => `- ${c.name}, ${c.issuer} (${c.year})`),
    '',
    `## Languages\n${languages.map((l) => `- ${l.name} (${l.level})`).join('\n')}`,
    '',
    '## Links',
    `- [Online CV](${site}/): full experience, skills and contact`,
    `- [LinkedIn](${person.linkedin})`,
    `- Email: ${person.email}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
