import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
const publicPages = [
  'index.html',
  'services.html',
  'resources.html',
  'resources/decision-before-tool.html',
  'about.html',
  'apply.html',
  'privacy.html',
];
const forbiddenIdentity = ['李肇原', '"@type":"Person"', '"founder"', 'legalName'];

for (const file of publicPages) {
  const html = await readFile(resolve(dist, file), 'utf8');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${file}: exactly one h1`);
  assert.equal((html.match(/<link rel="canonical"/g) ?? []).length, 1, `${file}: exactly one canonical`);
  assert.equal((html.match(/<meta name="description"/g) ?? []).length, 1, `${file}: exactly one description`);
  assert.ok(html.includes('https://www.joeycatai.com'), `${file}: canonical host`);
  assert.ok(html.includes('mailto:catsoc@joeycatai.com'), `${file}: verified domain contact`);
  assert.equal(html.includes('hello@joeycatai.com'), false, `${file}: retired placeholder contact`);
  const remoteSubresources = [
    ...html.matchAll(/<(?:script|img|source)\b[^>]+(?:src|srcset)=["'](https?:\/\/[^"']+)["']/gi),
    ...html.matchAll(/<link\b(?=[^>]*rel=["'](?:stylesheet|icon|preload|modulepreload)["'])[^>]+href=["'](https?:\/\/[^"']+)["']/gi),
  ].map((match) => match[1]);
  assert.deepEqual(remoteSubresources, [], `${file}: no unlisted remote subresources`);
  assert.equal(/<(?:a|script|img|source|link)\b[^>]+(?:href|src)=["']\s*(?:javascript|vbscript|data:text\/html):/i.test(html), false, `${file}: no executable URL scheme`);
  const executableScripts = [...html.matchAll(/<script\b([^>]*)>/gi)]
    .map((match) => match[1])
    .filter((attributes) => !/type=["']application\/ld\+json["']/i.test(attributes));
  assert.equal(executableScripts.every((attributes) => /\bsrc=["'][^"']+["']/i.test(attributes)), true, `${file}: executable scripts are external`);
  assert.equal(/<style\b/i.test(html), false, `${file}: styles are external`);
  for (const term of forbiddenIdentity) assert.equal(html.includes(term), false, `${file}: forbidden identity ${term}`);

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]));
  assert.ok(schemas.length > 0, `${file}: JSON-LD exists`);
  assert.equal(schemas.some((schema) => schema['@graph']?.some((item) => item['@type'] === 'Organization' && item.name === '文科橘貓')), true, `${file}: brand organization schema`);
  assert.equal(schemas.some((schema) => JSON.stringify(schema).includes('"@type":"Review"')), false, `${file}: no fabricated Review schema`);
  assert.equal(schemas.some((schema) => JSON.stringify(schema).includes('"@type":"AggregateRating"')), false, `${file}: no fabricated rating schema`);
  if (file.startsWith('resources/decision-before-tool')) {
    assert.equal(schemas.some((schema) => schema['@graph']?.some((item) => item['@type'] === 'Article')), true, `${file}: article schema`);
  }
}

const migratedContent = new Map([
  ['index.html', ['把 Claude 放進你的真實工作，做到你能自己營運。', '查看完整範圍']],
  ['services.html', ['先決定要處理的問題，再決定合作大小。']],
  ['about.html', ['把 Claude 導入真實工作，讓人而不是顧問握住運營權。']],
  ['apply.html', ['不用先搶時段。先讓問題、材料與邊界對得上。']],
  ['resources.html', ['把研究中的問題，整理成可以回來查的工作紙。']],
  ['resources/decision-before-tool.html', ['如果這個問題也在你的工作裡出現，可以從合作範圍開始看。']],
  ['privacy.html', ['網站部署在 Cloudflare Pages。', '本站目前未載入 Cloudflare Web Analytics']],
  ['404.html', ['這個網址的頁面不存在，或已經移動。']],
]);
for (const [file, expectedStrings] of migratedContent) {
  const html = await readFile(resolve(dist, file), 'utf8');
  for (const value of expectedStrings) {
    assert.ok(html.includes(value), `${file}: active content pack output ${value}`);
  }
}

const privacy = await readFile(resolve(dist, 'privacy.html'), 'utf8');
assert.equal(privacy.includes('網站部署在 Cloudflare Workers'), false, 'privacy deployment wording is current');

const homepage = await readFile(resolve(dist, 'index.html'), 'utf8');
for (const expected of [
  '通話逐字稿、服務方案、顧客旅程、筆記與工作流程',
  '找出真正卡住決策的缺口',
  '定下一個最小、可觀察的驗證',
]) {
  assert.ok(homepage.includes(expected), `index.html: current advisory work ${expected}`);
}
assert.equal(homepage.includes('讓方法真的能移交'), false, 'index.html: unproven transfer is not presented as evidence');
for (const expected of [
  'AI 應用導入｜給一人公司與已有主業的知識工作者',
  '把 Claude 放進你的真實工作，做到你能自己營運',
  'Skill、harness 或 plugin',
  '自行啟動、判斷、修正與維護',
]) {
  assert.ok(homepage.includes(expected), `index.html: AI adoption core ${expected}`);
}

const about = await readFile(resolve(dist, 'about.html'), 'utf8');
for (const expected of [
  '現在實際在做什麼',
  '文科橘貓協助一人公司與已有主業的知識工作者導入 Claude，從真實工作共建到本人能自行上手營運',
  '一人公司與已有主業的知識工作者',
  '協助你把 Claude 導入主業，直到能自己上手營運',
  'AI 導入診斷',
  '共建與實測',
  'Claude 營運核心',
  '自主運營目標',
  '完整移交與長期獨立重跑仍須逐案驗證',
]) {
  assert.ok(about.includes(expected), `about.html: startup review disclosure ${expected}`);
}
assert.ok(about.indexOf('現在實際在做什麼') < about.indexOf('WHY THIS WORK'), 'about.html: current work appears before brand story');
assert.equal(about.includes('把顧問現場反覆發生的判斷，做成能重跑、能移交的 AI 協作工作流'), false, 'about.html: unproven transfer headline is absent');
for (const expected of [
  '協助你把 Claude 導入主業，直到能自己上手營運',
  '一人公司與已有主業的知識工作者',
  'AI 導入診斷',
  'Claude 營運核心',
  '教學設計、思考與研究、驗證到執行，以及 harness、Skill 或 plugin 實作',
  '自主運營目標',
  '完整移交與長期獨立重跑仍須逐案驗證',
]) {
  assert.ok(about.includes(expected), `about.html: AI adoption core ${expected}`);
}
for (const unsupportedClaim of ['有限公司', '成立於', '獲得募資', 'API 用量']) {
  assert.equal(about.includes(unsupportedClaim), false, `about.html: unsupported claim ${unsupportedClaim}`);
}

for (const expected of [
  'Joey Lee',
  '台灣｜獨立顧問服務',
  '協助一人公司與已有主業的知識工作者導入 AI；以 Claude 共建真實工作流程，目標是讓本人能自行上手營運',
  '2025 年 2 月設立並開始營運',
  '經營者確認月份；未提供確切核准日',
  '自行營運，未接受外部募資',
  '協助一人公司與已有主業的知識工作者導入 AI；以 Claude 共建真實工作流程，目標是讓本人能自行上手營運',
  '是文科橘貓教學設計、研究驗證、執行與 harness／Skill／plugin 實作的營運核心',
  '原文公開描述：曾接受 Claude Design、Google Sheets 與 Codex 等 AI 工具的手把手導入指導；完整內容與語境以原文為準',
  '原文公開描述：文科橘貓會先梳理需求，再依個別情境共建工作流；完整內容與語境以原文為準',
  '原文公開推薦文科橘貓的 AI 使用方式，並描述其著重可實作、可延續的方法；完整內容與語境以原文為準',
  '原文在分享以 Claude Code 輔助非程式工作的脈絡中，公開推薦文科橘貓的工作坊與入門指導；完整內容與語境以原文為準',
  '原文描述：把文科橘貓教授的 AI 自學方法用於手寫筆記與月度回顧，並保留不完全接受 AI 建議的判斷；完整內容與語境以原文為準',
  '原文公開致謝一對一諮詢，內容涵蓋接案商業模式、產品與生涯方向；完整內容與語境以原文為準，不能作為現行定價依據',
  '原文描述：原本想詢問 Claude Code，經交流後先回到重要問題與底層邏輯，再選擇 AI 工具；完整內容與語境以原文為準',
  '原文描述：共同試用學術 Skill，梳理讀文獻與研究計畫工作流中的判斷節點；完整內容與語境以原文為準，不代表正式導入驗收',
  '原文公開感謝文科橘貓理解整體狀況、共同找出符合價值觀的專業服務改善與變現方向；完整內容與語境以原文為準',
  '原文描述：企業 AI 諮詢後，更清楚工作修整、分工與資料文件分類；完整內容與語境以原文為準，不代表全面導入完成',
  '這些連結只證明第三方曾公開描述上述服務互動或學習經驗；不代表量化成效、目前客戶關係或完整移交已經獲得驗證',
  '公開營運紀錄',
  '公開頁於 2026-10-10 查核時顯示 24 members、59 篇會員限定貼文與 US$20／月主要會員層；這是平台公開快照，不等於已對帳營收或顧問客戶數',
  '公開商品頁於 2026-10-10 查核時顯示 US$250、12 people bought this，另列會員價 US$100；只證明該商品頁與公開購買計數存在，不代表目前仍開放、每筆實收或續購',
  '公開頁於 2026-10-10 查核時顯示 510 名成員與 3 個記事本；這是免費公開社群快照，不是付費會員、客戶或轉換率',
  '2025 年 6 月公開活動公告列「文科橘貓的 AI 工作室」主理人為 Felo AI 應用與實戰導讀老師；只證明曾有該公開講座安排',
  '2026 年 1 月公開 Podcast 節目標題與說明以文科橘貓身分介紹 AI 應用、知識管理與商業模式；只證明公開受訪',
  '這些紀錄只證明公開商品、社群、活動或受訪頁面存在；不等於已對帳營收、目前顧問客戶、轉換率或服務成效',
]) {
  assert.ok(about.includes(expected), `about.html: truthful review fact ${expected}`);
}
const expectedThirdPartyThreadsPosts = [
  'https://www.threads.com/@avon_hsiao/post/DaQUYWaCUfU',
  'https://www.threads.com/@xushengfu/post/DbI2rO5k2-m',
  'https://www.threads.com/@mplus_brand/post/Dcz6xnCESdt',
  'https://www.threads.com/@hi_gin_yung/post/DXmduH9E45-',
  'https://www.threads.com/@janesbooknote/post/DXMqoawkvNj',
  'https://www.threads.com/@murmuemail/post/DW8ilabD0lA',
  'https://www.threads.com/@solvebysmile/post/DWLkhCMDp2R',
  'https://www.threads.com/@__i.change/post/DUTaR3jEqve',
  'https://www.threads.com/@annhealthy_diet/post/Da-RrmkkxDJ',
  'https://www.threads.com/@harukasama_31/post/DVyufNMATzn',
];
const thirdPartyThreadsPosts = [
  ...about.matchAll(/href="(https:\/\/www\.threads\.com\/@[^"/]+\/post\/[^"/?#]+)"/g),
].map((match) => match[1]);
assert.deepEqual(thirdPartyThreadsPosts, expectedThirdPartyThreadsPosts, 'about.html: exact verified third-party Threads main-post index');
const thirdPartyThreadsAccounts = thirdPartyThreadsPosts.map((href) => new URL(href).pathname.split('/')[1]);
assert.equal(new Set(thirdPartyThreadsAccounts).size, 10, 'about.html: ten distinct third-party Threads publishing accounts');
assert.equal(thirdPartyThreadsPosts.some((href) => href.includes('/@cat__soc/')), false, 'about.html: evidence posts are third-party publications');
for (const href of [
  'https://buymeacoffee.com/cat_soc',
  'https://buymeacoffee.com/cat_soc/e/451749',
  'https://openchat.line.me/tw/cover/QjD8wevf2hQ4FgxQ9FAVkcAZyjlVMTM6_tyFqDP2EPPVyPV3L542exliF-8',
  'https://www.dcard.tw/f/yzu/p/259113093',
  'https://open.spotify.com/episode/1JHhwt9WL27tjPzPrPGdob',
]) {
  assert.ok(about.includes(`href="${href}"`), `about.html: public operating record ${href}`);
}
assert.equal(about.includes('商業登記辦理中'), false, 'about.html: stale registration status is absent');
for (const staleRegistrationCopy of [
  '這不是公司登記或法人設立日期',
  '設立登記已完成（經營者於 2026-10-10 確認）',
]) {
  assert.equal(about.includes(staleRegistrationCopy), false, `about.html: stale registration copy ${staleRegistrationCopy}`);
}
for (const unsupportedInference of ['24 位付費客戶', '510 位客戶', '12 位現行客戶', '已對帳營收為']) {
  assert.equal(about.includes(unsupportedInference), false, `about.html: unsupported operating inference ${unsupportedInference}`);
}

const sitemap = await readFile(resolve(dist, 'sitemap-0.xml'), 'utf8');
assert.ok(sitemap.includes('https://www.joeycatai.com/resources/decision-before-tool'));
assert.equal(sitemap.includes('/contact'), false);

const resourceIndex = await readFile(resolve(dist, 'resources.html'), 'utf8');
assert.ok(resourceIndex.includes('在找工具以前，先把要決定的事寫成一句話'));
assert.equal(resourceIndex.includes('草稿：如何判斷一個流程值得自動化'), false);
assert.equal(resourceIndex.includes('src/content/resources/'), false);
assert.equal(resourceIndex.includes('frontmatter'), false);
assert.ok(resourceIndex.includes('每篇內容都保留日期、範圍與可追查的依據'));

const rss = await readFile(resolve(dist, 'resources/rss.xml'), 'utf8');
assert.ok(rss.includes('<rss'));
assert.equal(rss.includes('草稿：如何判斷一個流程值得自動化'), false);

const llms = await readFile(resolve(dist, 'llms.txt'), 'utf8');
for (const expected of [
  '## 營運事實',
  '- 經營者: Joey Lee',
  '- 營運地與型態: 台灣｜獨立顧問服務',
  '- 目前營運: 協助一人公司與已有主業的知識工作者導入 AI；以 Claude 共建真實工作流程，目標是讓本人能自行上手營運。',
  '- 設立與開始營運: 2025 年 2 月設立並開始營運（經營者確認月份；未提供確切核准日）',
  '- 資金狀態: 自行營運，未接受外部募資',
  '- 聯絡: catsoc@joeycatai.com',
  '## Claude 使用範圍',
  '- Claude 的角色: 是文科橘貓教學設計、研究驗證、執行與 harness／Skill／plugin 實作的營運核心。',
  '- 服務目標: 協助一人公司與已有主業的知識工作者完成 AI 應用導入，能自行啟動、判斷、修正與維護工作流程。',
  '- 證據邊界: 自主營運是服務目標與驗收方向；完整移交、長期獨立重跑與跨客戶產品化仍須逐案驗證。',
  '- Claude 協助: 處理去識別化材料、來源比對、研究、反證、教學設計、工作流測試與實作。',
  '- 人工責任: 重要商業決策、來源判讀、個資處理與對外內容均由人檢查與決定。',
]) {
  assert.ok(llms.includes(expected), `llms.txt: review fact ${expected}`);
}
assert.equal(llms.includes('商業登記辦理中'), false, 'llms.txt: stale registration status is absent');
for (const staleRegistrationCopy of [
  '非公司登記或法人設立日期',
  '設立登記已完成（經營者於 2026-10-10 確認）',
]) {
  assert.equal(llms.includes(staleRegistrationCopy), false, `llms.txt: stale registration copy ${staleRegistrationCopy}`);
}

const robots = await readFile(resolve(dist, 'robots.txt'), 'utf8');
for (const crawler of ['ClaudeBot', 'Claude-User', 'Claude-SearchBot']) {
  const group = new RegExp(`User-agent: ${crawler}\\r?\\nAllow: /\\r?\\nDisallow: /contact`);
  assert.match(robots, group, `robots.txt: explicit public access for ${crawler}`);
}

const assetsIgnore = await readFile(resolve(dist, '.assetsignore'), 'utf8');
assert.ok(assetsIgnore.includes('_headers') && assetsIgnore.includes('_redirects'));

const redirects = await readFile(resolve(dist, '_redirects'), 'utf8');
const redirectRules = redirects
  .split(/\r?\n/)
  .map((line) => line.trim().replace(/\s+/g, ' '))
  .filter(Boolean);
const expectedLegacyRedirects = [
  '/contact /apply 301',
  '/contact/ /apply 301',
  '/contact.html /apply 301',
  '/projects /about 301',
  '/projects/ /about 301',
  '/projects/joeycatai-website / 301',
  '/projects/joeycatai-website/ / 301',
  '/blog /resources 301',
  '/blog/ /resources 301',
  '/tags /resources 301',
  '/tags/ /resources 301',
  '/rss.xml /resources/rss.xml 301',
];
for (const rule of expectedLegacyRedirects) {
  assert.ok(redirectRules.includes(rule), `_redirects missing: ${rule}`);
}

await assert.rejects(readFile(resolve(dist, 'contact.html')), { code: 'ENOENT' });

console.log(`PASS: ${publicPages.length} public pages have brand-only identity, canonical, metadata, and JSON-LD; sitemap/RSS/draft/legacy redirect checks passed.`);
