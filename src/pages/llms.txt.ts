import { getCollection } from 'astro:content';
import { LLMS, SITE } from '@/commercial/current';

export async function GET() {
  const entries = (await getCollection('resources', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `## ${LLMS.factsHeading}`,
    ...LLMS.facts.map(([label, value]) => `- ${label}: ${value}`),
    '',
    `## ${LLMS.claudeUsageHeading}`,
    ...LLMS.claudeUsage.map(([label, value]) => `- ${label}: ${value}`),
    '',
    `## ${LLMS.pagesHeading}`,
    ...LLMS.links.map(([label, href, description]) => `- [${label}](${SITE.url}${href}): ${description}`),
    '',
    `## ${LLMS.resourcesHeading}`,
    ...entries.map((entry) => `- [${entry.data.title}](${SITE.url}/resources/${entry.id}): ${entry.data.description}`),
  ];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
