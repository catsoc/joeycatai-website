# 市場研究第二輪：缺口、矛盾、反證與飽和判定

> Wave：`market-wave-2`  
> 研究日期：2026-08-15  
> 狀態：`saturated for decision dimensions; not a claim of exhaustive market coverage`

## 1. 第二輪方法

第二輪不是再找一批相似的 AI agency，而是針對第一輪最可能導致錯誤網站決策的問題交叉檢查：

1. 回讀直接競品首頁，檢查「診斷 → 建置 → handoff」是否真的出現在頁面，而不是只看搜尋摘要。
2. 回讀相鄰服務，檢查「商業服務／社群」是否可分開命名與治理。
3. 對 BMAC 的一般產品說明、payout、Discord、webhook 與 setup 文件做來源層級比對。
4. 對 Google、W3C、GOV.UK、NN/g 與 Cloudflare 的官方／研究資料做反向檢查，避免把 vendor claim 當標準。

## 2. Wave diff

| 決策維度 | Wave 1 觀察 | Wave 2 新證據／矛盾 | 對網站的決定 | 新增高／中維度？ |
| --- | --- | --- | --- | --- |
| 服務 fit | 直接競品多以 audit／assessment 作入口 | Aurora、Hulbon、Azyrah 都把「先看真實問題」放在工具之前；未出現需要新增的第三種服務契約 | 保留兩條服務，入口用任務與完成條件命名 | 否 |
| handoff／ownership | 交接是少數較有差異化的字 | Aurora 的 documentation/training、Build Flows 的 run/extend/trust、Hulbon 的 evidence boundary 互相印證 | 將重跑、檢查、復原與 ownership 放入證據層 | 否 |
| claims | 競品常用 hours saved、10x、24/7 | 多數是自有網站 claims，無獨立驗證；不能把數字當市場基準 | 不使用無法授權／驗證的量化成果 | 否 |
| 語言差異 | AI／automation／efficiency 高度重複 | 第二輪沒有找到一個足以取代「決策校準／工作流移交」的共同市場詞 | 保留任務語言，並在實作後測真實詞彙 | 否 |
| 服務／社群邊界 | Lagori 示範兩者可共品牌但分開描述 | BMAC 提供 memberships 與 Discord 整合，但不提供社群治理本身 | 橘寶教是 sibling product；官方站只 routing | 否 |
| BMAC 可用性 | 一般產品頁顯示 membership、shop、Discord | [specific payout list](https://help.buymeacoffee.com/en/articles/6258038-supported-countries-for-payouts-on-buy-me-a-coffee) 未列 Taiwan；[generic guide](https://help.buymeacoffee.com/en/articles/10182730-what-is-buy-me-a-coffee-and-how-does-it-work) 的「110+ countries」與之不一致 | 未完成帳號／payout verification 前不得公開付費 CTA | 否；是既有平台風險的深化 |
| assurance | 官方標準分散在 accessibility、SEO、privacy、security、analytics | 第二輪證實它們是不同專業，不應由 UI 或 SEO 代替 | handoff 建立獨立 assurance gate | 否 |

## 3. 矛盾與來源權重

| 矛盾 | 較可信的解讀 | 風險處理 |
| --- | --- | --- |
| BMAC 一般說明的國家數量 vs 特定 payout 清單未列台灣 | 國家「可使用某些功能」不等於台灣帳號「可 payout」；特定 payout 文件對本案更直接 | 把 payout eligibility 做成 release blocker；不以搜尋摘要作承諾 |
| 競品成果數字 vs 沒有第三方證據 | 只能視為定位與 proof pattern | 橘貓只公開已獲允許、可追溯的案例；其餘標為未驗證 claim |
| 大型顧問／公部門案例 vs 一人工作室 | 可借鑑服務設計原則，但無法推導 capacity、價格或成果 | 只移植結構，不移植 logo、數字與權威語氣 |
| 公開網站更新時間 vs Exa metadata | search metadata 可能不是頁面最後更新時間 | 每筆標記存取日期；不做精確市場趨勢推論 |

## 4. 飽和判定

本輪將「市場飽和」定義為：連續兩輪沒有新增高／中影響的網站決策維度，而且每個已知維度都有反證與 website mapping。這個條件已成立於本 change 的**決策維度**：

`site role → task-language audience → evidence-led offer → separate community route → conditional platform gate → upstream assurance`。

這不表示已經找完所有競品，也不表示已知道市場規模、轉換率或台灣訪客的真實用語。那些是實作後的 user validation 與營運量測，不得被本輪研究冒充。

## 5. 研究結論

- 直接競品提供的可借鑑訊號集中在「先診斷、明確 scope、可交接、可檢查」，而不是某個特定 AI 工具。
- 真正的差異化機會不是再加一個「AI agency」標籤，而是用可驗收的「決策／工作流」語言，並公開不做什麼。
- 橘寶教應保留自己的社群契約；BMAC 可列為條件式候選平台，但台灣 payout 未確認前不得把它寫成已可加入的付費服務。
- 下一個實作 change 應先做內容／routing／proof boundary，再做 UI；平台整合不是網站第一版的先決條件。

