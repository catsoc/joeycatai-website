# 研究完成交接：網站藍圖、release contract 與 Spectra change graph

> Decision ID: `UNIT-12-HANDOFF-01`  
> 研究日期：2026-08-15  
> 狀態：`ready for decomposed implementation changes`

## 1. 交接結論

研究 change 的交付物不是一個新網站，而是一份可被後續 Spectra changes 分批驗收的決策正本：

> `commercial truth → audience task → offer boundary → evidence → journey → interface → assurance → measurement → iteration`

官方站第一版的單一主要任務是：**讓訪客理解兩條商業服務、判斷自己是否適合，並在需要時被 routing 到正確入口；橘寶教維持明確分隔的 sibling product。**

## 2. Site blueprint

| 層 | 核准內容 | 實作責任 |
| --- | --- | --- |
| Brand | A「Evidence Desk」：ink／paper／orange／cobalt；修女橘貓只作社群／內容子世界 | `implement-art-direction-and-ui-system` |
| Audience | 以決策、工作流、社群參與三種 task 分流；不以抽象身份作第一層 | `implement-site-role-and-separation` |
| Offer | 商業決策校準；AI 工作流建置與移交；各自有 completion／not-fit | `implement-offer-and-claim-registry` |
| IA | `/`、`/services`、`/about`、`/apply`、`/privacy`，community 是 sibling／外部 route | `implement-site-role-and-separation` |
| Evidence | observed／inferred／decided／permission pending 狀態；案例不可用未授權數字 | `implement-offer-and-claim-registry` |
| UX | 五個 dry-run 任務、表單錯誤／離站／平台 unavailable 路徑 | `implement-service-journey-and-forms` |
| Frontend | Astro static + typed content／claim registry；不先導入 CMS／BMAC webhook | `implement-content-foundation-and-astro-boundaries` |
| Assurance | a11y、SEO、lab／field performance、security、privacy、rollback、最小 analytics、browser、sustainability 分開 gate | `implement-release-assurance-gates` |

## 3. Decision log

| ID | 決定 | 狀態 | 追溯 |
| --- | --- | --- | --- |
| `UNIT-02-BIZ-01` | 官方站是可信度與適配 routing，不是第三個產品 | approved | `06` |
| `UNIT-02-PLATFORM-01` | BMAC 是條件式候選承載層；台灣 payout 未驗證前不公開付費 CTA；第一版外連不 iframe | approved with gate | `06` |
| `UNIT-03-AUD-01` | 第一層用 task language，不用身份／方法自我介紹 | approved | `07` |
| `UNIT-05-BRAND-01` | Evidence Desk 為商業主方向，修女橘貓為社群／內容子世界 | approved | `10` |
| `UNIT-06-IA-01` | 商業服務優先、社群 sibling 的 IA | approved | `11` |
| `UNIT-07-UX-01` | 五項 end-to-end dry run 與 error／recovery 作 UX gate | approved with validation gate | `12` |
| `UNIT-08-ART-01` | 使用 A 方向，不混搭三套視覺 | approved | `13` |
| `UNIT-09-UI-01` | evidence item、responsive matrix、WCAG AA checklist | approved with manual gate | `14` |
| `UNIT-10-FE-01` | Astro static + typed content／claim registry | approved | `15` |
| `UNIT-11-ASSURE-01` | release 先過 claim／a11y／privacy／security／rollback，再談轉換量測 | approved with release gates | `16` |

## 4. Risk register

| Risk | 影響 | 目前處理 | 觸發的下游 change |
| --- | --- | --- | --- |
| BMAC 台灣 payout 不可用或文件矛盾 | 社群無法合法／順暢收款 | 實際帳號 gate；未通過不公開 paid CTA；評估替代平台時另開 change | `evaluate-community-platform-and-payment` |
| 公開案例／成果沒有 permission | 信任與法遵風險 | claim registry 的 permission 欄位；沒有權限就只說方法／boundary | `implement-offer-and-claim-registry` |
| 服務／社群再次混成一個 funnel | 錯誤期待、社群被導流化 | sibling route、不同完成條件、五項 task test | `implement-site-role-and-separation` |
| UI 有風格但沒有 evidence | 轉成裝飾性可信度 | evidence item 必須連 source／狀態；沒有 artifact 就用 plain boundary | `implement-art-direction-and-ui-system` |
| committed spec 與 live theme behavior drift | 驗收誤判、後續維護混亂 | 獨立列為 spec drift；本 change 不偷偷加 theme switch | `resolve-committed-theme-spec-drift` |
| 一人 capacity／availability 不可公開假設 | 申請後失望、信任受損 | availability 不寫 evergreen claim；release 前 owner 更新 | `implement-site-role-and-separation` |
| 研究假說被誤當市場驗證 | 方向漂亮但不適配 | 五秒／tree／五項 task validation gate；記錄 countermetrics | `validate-commercial-site-language` |

## 5. Release contract

### 必須先過

- [ ] `src/site.config.ts`、page copy、claim registry 對同一份 offer／boundary；沒有未核准 availability、結果或平台承諾。
- [ ] 320／390／1024／1440 與 keyboard／reduced-motion walkthrough 完成；五項 UX task 沒有 blocker。
- [ ] `npm run verify` 通過，且 build output、404、robots、sitemap、canonical／JSON-LD 人工檢查通過。
- [ ] accessibility、security headers、form data flow、privacy／legal copy、external platform link 已有 evidence。
- [ ] 申請錯誤、form／hosting failure、BMAC unavailable 與 rollback 路徑已乾跑。
- [ ] release note 清楚列出尚未驗證的 field performance、真實搜尋語言、社群留存與 payout 狀態。

### 不得以此作為完成證明

頁面漂亮、Lighthouse 單次分數高、搜尋結果出現、BMAC 能建立 creator page、表單能送出、或有人按過 CTA，都不能單獨證明商業成功、訪客理解、台灣可收款或社群健康。

## 6. 可獨立驗收的 Spectra change graph

| 下游 change | 上游決策 | Scope | 依賴 | 驗收與 rollback |
| --- | --- | --- | --- | --- |
| `implement-site-role-and-separation` | `UNIT-02-BIZ-01`、`UNIT-03-AUD-01`、`UNIT-06-IA-01` | route／nav／homepage service-community separation、not-fit copy | 先有 blueprint、availability policy | 5 個 walkthrough；rollback 到現有 route map |
| `implement-offer-and-claim-registry` | `UNIT-02-BIZ-02`、`UNIT-06-IA-01`、`UNIT-11-ASSURE-01` | typed service、boundary、claim／permission／review data | site-role decisions | schema／copy audit；撤掉無 permission claim |
| `implement-service-journey-and-forms` | `UNIT-03-AUD-01`、`UNIT-07-UX-01` | apply task、form states、error／recovery、data minimization | offer registry、assurance | keyboard／form failure dry run；回退到原 form |
| `implement-art-direction-and-ui-system` | `UNIT-05-BRAND-01`、`UNIT-08-ART-01`、`UNIT-09-UI-01` | A visual direction、tokens、components、responsive states | service／UX scope | visual + WCAG checklist；回退到 plain tokens |
| `implement-content-foundation-and-astro-boundaries` | `UNIT-10-FE-01` | Astro typed content／component boundary／tests | approved IA／UI | `npm run verify` + route smoke；回退 config-backed pages |
| `implement-release-assurance-gates` | `UNIT-11-ASSURE-01` | a11y、SEO、performance、security、privacy、rollback、minimal analytics | all user-facing changes | verification matrix；未過就不 deploy |
| `evaluate-community-platform-and-payment` | `UNIT-02-PLATFORM-01` | BMAC payout、refund／cancel、Discord、data export、fallback platform research | owner permission、實際 account access | pass 才能開付費 CTA；fail 則移除 CTA／開替代方案 |
| `resolve-committed-theme-spec-drift` | `UNIT-10-FE-01`、`UNIT-11-ASSURE-01` | separately decide whether spec or live behavior wins | current-state audit | `spectra validate` + route behavior check；不與本 change 偷綁 |
| `validate-commercial-site-language` | `UNIT-03-AUD-01`、`UNIT-07-UX-01`、`09` market saturation | five-second／tree／task test、countermetrics、copy revision | deployed candidate、招募 permission | 若不理解則回到 language／IA decision |

## 7. Coverage audit 與完成宣告

| 研究單元 | artifact | 是否有 decision／反證／下游映射 |
| --- | --- | --- |
| provenance／coverage | `00` | yes |
| contract／decision log | `01` | yes |
| tools／skills | `02` | yes |
| business／site role | `06` | yes |
| audience／JTBD | `07` | yes |
| market waves | `08`、`09` | yes；維度飽和，不宣稱 exhaustive |
| brand world | `10` | yes |
| IA／content | `11` | yes |
| service UX | `12` | yes |
| art direction | `13` | yes，使用 frontend-design，無 code |
| UI system | `14` | yes |
| frontend architecture | `15` | yes，npm baseline |
| assurance | `16` | yes |
| handoff | `17` | yes，change graph／rollback |

本研究 change 可宣告完成的條件是：上列每一單元都有 evidence boundary、owner decision 或明確 validation gate；下游工作不再需要猜測網站角色、產品分界、藝術方向或 release blocker。這不等於下游網站實作已完成；那必須由各自的 Spectra change 驗收。

