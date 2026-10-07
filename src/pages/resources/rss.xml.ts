import { getCollection } from 'astro:content';
import { RESOURCES, SITE } from '@/commercial/current';

function escapeXml(value: string): string {
  return value.replace(/[<>&'\"]/g, (character) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  })[character] ?? character);
}

export async function GET() {
  const entries = (await getCollection('resources', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const items = entries
    .map((entry) => {
      const url = new URL(`/resources/${entry.id}`, SITE.url).toString();
      return `<item><title>${escapeXml(entry.data.title)}</title><description>${escapeXml(entry.data.description)}</description><link>${url}</link><guid>${url}</guid><pubDate>${entry.data.pubDate.toUTCString()}</pubDate></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8" ?><rss version="2.0"><channel><title>${escapeXml(SITE.name)}｜${escapeXml(RESOURCES.rssTitle)}</title><link>${SITE.url}/resources</link><description>${escapeXml(SITE.description)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
