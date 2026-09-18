import { getCollection } from 'astro:content';
import { SITE } from '@/site.config';

export async function GET() {
  const entries = (await getCollection('resources', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## 官方頁面',
    `- [服務](${SITE.url}/services): 固定範圍的獨立顧問合作。`,
    `- [關於](${SITE.url}/about): 品牌方法、原則與工作邊界。`,
    `- [申請合作](${SITE.url}/apply): 先說明問題、材料與限制。`,
    '',
    '## 公開資源',
    ...entries.map((entry) => `- [${entry.data.title}](${SITE.url}/resources/${entry.id}): ${entry.data.description}`),
  ];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
