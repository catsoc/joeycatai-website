# 研究單元 11：網站 assurance 與發佈門檻

> Decision ID: `UNIT-11-ASSURE-01`  
> 研究日期：2026-08-15  
> 狀態：`approved with release gates`

## 1. 研究契約

| 欄位 | 內容 |
| --- | --- |
| 問題 | 把可及性、內容可信度、SEO、效能、資安、隱私、可靠性與量測設成獨立 gate，不讓「看起來完成」代替 release evidence |
| 上游 | `06` platform／claim boundary、`11` content lifecycle、`12` UX、`14` UI、`15` frontend ADR |
| 規範來源 | [WCAG 2.2](https://www.w3.org/TR/WCAG22/)、[Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)、[Google AI features](https://developers.google.com/search/docs/appearance/ai-features)、[web.dev Vitals](https://web.dev/articles/vitals)、[OWASP Secure Headers](https://owasp.org/www-project-secure-headers/)、[Taiwan PDPA Article 8](https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=8&pcode=I0050021)、[Taiwan FTC Internet Ad Principles](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000222)、[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/)、[W3C Web Sustainability](https://w3c.github.io/sustyweb/) |
| 方法限制 | 官方標準提供門檻，不會自動證明網站已通過；每個 gate 仍需在實作 change 取得 evidence |

## 2. Verification matrix

| 領域 | 發佈門檻 | 證據 | Blocker |
| --- | --- | --- | --- |
| Accessibility | 鍵盤、screen reader landmarks、focus、對比、reflow、form error、reduced motion；以 WCAG 2.2 AA 為最低檢查框架 | automated lint／axe（若可用）＋人工 320／390／1024／1440 walkthrough＋至少一輪真實任務 | 不能完成主要任務、focus 不可見、錯誤無法修復、內容只靠顏色 |
| SEO／schema | title／description／canonical／robots／sitemap 正確；JSON-LD 與頁面可見內容一致；重要文字可 crawl | build output、Search Console／Rich Results（若可用）、手動 source review | 隱藏 claim、錯誤 canonical、schema 虛構 rating／offer／organization claim |
| Performance lab | 頁面建置無 errors；控制環境檢查 LCP／INP／CLS、資產大小、render blocking；以 web.dev 的 75th percentile guidance 作目標：LCP ≤2.5s、INP ≤200ms、CLS ≤0.1 | Lighthouse／DevTools／build asset report | 首屏主內容被未優化圖片／字體阻塞；重大 layout shift；互動不可用 |
| Performance field | 若有足夠流量，觀察真實使用者 field data；沒有資料時明確寫「尚無 field evidence」 | Web Vitals／Cloudflare 或其他最小量測結果 | 不得以 lab score 宣稱真實訪客體驗已驗證 |
| Security | headers、HTTPS、CSP／frame policy、referrer／permissions policy、dependency audit；form／external link 不洩露不必要資料 | response headers、dependency lock、manual abuse review | iframe／第三方資料流未審查、表單注入、secret 入 repo、無 rollback |
| Privacy／legal | 只收 routing 所需資料；告知目的、外部平台、保存／刪除、聯絡；廣告／案例 claim 可證明且不誤導 | privacy copy、data-flow diagram、permission record、台灣法規 review | 未告知個資用途、未獲授權的客戶／結果、BMAC payout／退款未驗證卻公開收款 CTA |
| Reliability／rollback | production build 可重現；host／DNS、deploy、404、form failure、external platform outage 有回退路徑 | deploy log、smoke test、rollback rehearsal、status note | 只剩單一不可回退部署；外部平台掛掉會讓主站無法理解服務 |
| Analytics／countermetrics | 先定最小事件：入口理解、服務選擇、申請開始／完成、外部社群 click；同時追蹤不適合／退出／錯誤，不把 pageview 當成功 | event dictionary、privacy review、dashboard 或 export | 量測在未說明情況下追蹤敏感資料，或只有轉換沒有拒絕／誤導指標 |
| Browser／device | 320／390／1024／1440、keyboard、touch、主要 evergreen browsers | matrix screenshot／manual checklist | 任一主要任務在支援 viewport 失敗 |
| Sustainability／maintenance | 圖片／字體 budget、少動態、少第三方 script、可移除資產、內容 review date | build size、asset inventory、maintenance owner | 以特效增加成本但沒有任務價值；過期 claim 沒有 owner |

## 3. 特別法遵與平台風險

- [台灣個資法第 8 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?flno=8&pcode=I0050021) 的告知要求應在表單與外部平台 routing 中被具體化；「有隱私政策」不是 data flow review 的替代品。
- [公平交易委員會網路廣告原則](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000222) 與[行政院消費者保護處網路交易指引](https://cpc.ey.gov.tw/Page/960E744883E6A75D)提醒：成果、優惠、可得性、付款與限制不能用含糊或容易誤解的文字呈現。
- BMAC 的 membership／payout／Discord／webhook 能力要分別驗證；平台 vendor claim 不能轉成橘貓對台灣會員的承諾。
- 本文件提供產品與 release gate，不是法律意見；正式公開前仍需 owner 決定是否取得台灣法律／會計專業 review。

## 4. Owner decision

採用「先安全與誠實，再轉換」的 assurance order：任何重大 accessibility、privacy、claim、security、rollback blocker 都擋 release；analytics 只做最小必要量測，不以漏斗數字取代拒絕權、內容理解與社群安全。

