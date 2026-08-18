# Task 1.1｜公開安全的 provenance、freeze 與 coverage map

- 查核時間：2026-08-13（Asia/Taipei）
- 狀態：`baseline-established`
- 資料原則：本檔可進入 repository；內部金額、姓名、逐字、容量數字與未公開材料位置均不寫入
- 功能：建立研究基線與依賴，不核准商業主張、IA、UX、UI、主視覺或前端方案

## 白話判決

目前至少有六種不能混用的狀態：live production、Git HEAD／`origin/main`、已提交 website spec、未提交 redesign 草稿、parked rebuild 提案，以及內部商業 source of truth。

Live production 仍提供兩種公開合作選項並外連申請表；canonical internal availability record 與此公開狀態不一致。衝突的具體內部交易與容量資料留在私密 source，不複製到 repository。

本研究完成前，既有畫面、文案、完成 tasks、screenshots 與程式改動都只作 baseline／hypothesis／反例；不得以「15/15」「build 通過」或「已上 production」代替 owner 核准。

## 1. Authority 與 provenance 層級

| Source ID | 狀態與權限 | 可決定的範圍 | 不可決定的範圍 |
|---|---|---|---|
| `OWNER-DEC-2026-08-13` | current decision；不直接作網站文案 | 研究先行、逐項共決、停止直接實作、owner 最終決策權 | 不能改寫歷史交易事實或公開私密材料 |
| `BIZ-SOT-2026-08-12` | canonical internal；exact path verified locally | current portfolio、availability、證據層級與營運邊界 | 不決定 IA、UX、UI、藝術方向；公開用語須另做 permission review |
| `SURFACE-AUDIT-2026-08-12` | non-canonical internal evidence card | 8/12 owned-surface 基線與風險假說 | 不能取代今天 live 查核或平台後台狀態 |
| `OUTCOME-EVIDENCE-2026-08-12` | non-canonical internal evidence card | 去識別化成果層級、反證與歸因限制 | 不授權公開姓名、逐字、數字或結果因果 |
| `METHOD-V2-2026-06-23` | internal；public permission unknown | 方法與品牌語言研究假說 | 不授權直接公開其中逐字或敏感敘事 |
| `CHARTER-V3-2026-01-15` | legacy internal boundary contract | 健康、足夠、scope 與價值邊界的重認輸入 | 不直接代表 current 容量、offer 或網站 copy |
| `LIVE-WEB-2026-08-13` | public observable state | 訪客現在看到、可點擊及被蒐集的內容 | 不證明商業正確、設計核准或使用者成功 |
| `GIT-HEAD-1280E90` | committed public repo state；HEAD=`origin/main` | 可重現的 committed application baseline | 尚未取得 Cloudflare deployment id，不宣稱部署 lineage 完整 |
| `WEBSITE-SPEC-COMMITTED` | committed normative technical spec | 描述目前 repo 曾接受的網站行為 | 與本輪 research-first 及 internal availability 有衝突，不能直接指揮新設計 |
| `LOCAL-REDESIGN-DRAFT` | uncommitted local-only；15/15 與 screenshots 存在 | 設計假說、技術輸入與反例 | 不等於 owner 核准、production 或可提交內容 |
| `PARKED-REBUILD-DRAFT` | parked 0/15 | 問題清單與候選驗收條件 | 本研究完成前不得 apply |
| `ACTIVE-RESEARCH-CHANGE` | current Spectra authority | 研究治理、decision log、coverage 與 handoff gates | 不直接修改 application code 或 production |

### 衝突裁決規則

1. Live 決定「現在實際發生什麼」，不決定「應該保留什麼」。
2. Canonical business source 決定 public claim 與 availability 的上限，不決定視覺或 sitemap。
3. Owner 可重開先前的網站執行建議，但不能把 internal 變 public、把 hypothesis 變 fact 或把 closed 變 open。
4. 只有 active research decision 能成為後續 design brief 的上游；草稿、舊 tasks 與 parked changes 沒有決策權。
5. 同層來源衝突時保留衝突、日期與未知，不混寫成假一致。

## 2. Live production route 清冊

| 請求 | 2026-08-13 唯讀結果 | Provenance 判讀 |
|---|---|---|
| `/` | 200；canonical `/`；呈現兩種合作選項並導向申請 | Live 核心字串可在 HEAD `1280e90` 找到；未呈現 canonical internal portfolio 的正確 public path |
| `/services` | 200；canonical `/services`；公開說明兩種服務並邀請申請 | Public offer posture 與 internal availability record 不一致 |
| `/about` | 200；canonical `/about` | 已上線不等於 brand／founder narrative 已核准 |
| `/apply` | 200；canonical `/apply`；顯示開放申請、外連 Google Form、承諾回覆時程 | Observable collection route；是否保留必須晚於商業角色與 service design 決策 |
| `/privacy` | 200；canonical `/privacy`；揭露現有第三方資料處理 | 只證明 current notice 存在；最後內容取決於核准的 collection routes |
| `/contact` | 301，`Location: /apply` | 與 repo redirect 規則一致 |
| 不存在路由 | 404；自訂錯誤頁 | Source 與 live 均存在 |
| `/robots.txt` | 200；Allow all，指向 sitemap | Technical SEO baseline |
| `/sitemap-index.xml`、`/sitemap-0.xml` | 200；列五個 canonical routes | Current indexable inventory |
| apex domain | DNS／HTTPS 解析失敗 | 可達性缺口仍存在 |

### Production 已知／未知

- 已知：live 核心文字與 HEAD `1280e90` 相符；working tree redesign 的文字不同，因此 local draft 不是 production。
- 未知：Cloudflare deployment id、部署時間、build log、last-known-good deployment、field analytics 與真實任務成功率。

## 3. Repository freeze snapshot

- Branch：`agent/align-site-current-service-model`
- HEAD：`1280e90c7bdbfcca4b025570e10404e7221546a8`
- `origin/main`：同為 `1280e90`
- Branch upstream 比 HEAD 少一個 commit，因此 status 顯示 `[ahead 1]`
- 既有 staged change：一個已完成舊 change 的 task checkbox
- 既有 tracked application drift：QA script、共用 components／layout、五個核心 pages、site config 與 global CSS
- 既有 untracked application draft：四個 UI components
- 既有 untracked visual evidence：20 張四種 viewport screenshots
- 另有大批 tooling／agent-instruction drift，provenance 未在本 task 證實
- 本研究不得回退、整理、提交或混入上述既有變更

Application／deployment target fingerprint（task 1.1 寫入前）：

- targets：26 files
- aggregate SHA-256：`EE301C1B9C0393FB2B1214CBB8AB802FCAF442B1EFB2E59AEE673F4EE38742D3`

## 4. Publication gate

| 資料類型 | Repository 可保存 | Public website 可使用 |
|---|---|---|
| Live routes、status、canonical、public wording | 可以，附日期 | 可以引用現況，不代表繼續發布已核准 |
| Source ID、canonical／working／legacy 狀態 | 可以 | 不作對外內容 |
| Internal portfolio 的最小狀態結論 | 只存經 permission review 的抽象結論 | 必須有 owner 核准與 current verification |
| 金額、容量、會員或交易數字 | 不存 | 每一項另核 source、定義、期間與公開授權 |
| 客戶姓名、逐字、聊天、案例 artifact | 不存 | 只在明確授權後以最小必要或去識別化版本使用 |
| 心理、家庭、健康或其他敏感敘事 | 不存 | 本網站研究預設排除 |
| 未提交視覺、生成圖與 screenshots | 只作 local evidence | 資產來源、授權、alt 與設計決策通過後才可發布 |

## 5. 開放式專業 coverage map

`H` 會直接改變網站角色、公開承諾、主要旅程、視覺方向、發布風險或成敗；`M` 會明顯改變理解、品質、成本或維護。新增高／中影響項目必須插入研究單元；只有能證明沒有網站因果路徑時才能排除。

| 研究單元 | 納入的專業／實務 | Impact | 對網站決策的因果路徑 |
|---|---|---:|---|
| 1 治理與 provenance | source-of-truth、research epistemology、evidence governance、publication permission、research ethics、change governance | H | 決定哪些資料可信、能否公開，以及研究與實作是否污染 |
| 2 商業目標與網站角色 | business model、portfolio architecture、offer／availability、capacity、unit economics、pricing、contract boundary、sales／intake operations、acquisition／channel fit、positioning | H | 決定網站服務誰、完成什麼、是否獲客、公開什麼與 CTA 狀態 |
| 3 受眾與真實語言 | segmentation、JTBD、trigger research、customer／search language、user research、behavioral science、cognitive psychology | H | 決定 hero 問題、服務命名、理解門檻、疑慮與優先證據 |
| 4 市場與替代方案 | direct competitor、adjacent service、alternative behavior、category research、cross-industry benchmark、source quality、counterevidence | H | 決定類別基線、同質化詞彙、差異、proof 與不可照抄處 |
| 5 品牌策略與品牌世界 | brand strategy、founder brand、community／membership architecture、narrative、trust／reputation、risk communication、anti-dark-pattern | H | 決定人格、承諾、品牌／本人／社群關係、信任方式與禁用語彙 |
| 6 IA、內容與文案 | information architecture、content strategy、content model、content design、plain language、copywriting、editorial governance、content lifecycle、繁中語用、localization、content SEO | H／M | 決定 sitemap、nav、頁面任務、訊息順序、CTA、證據位置與更新責任 |
| 7 服務設計與 UX | service design、customer journey、task design、usability、cognitive load、forms、failure／recovery paths、inclusive research | H | 決定訪客能否跨頁與跨平台完成理解、判斷、加入、拒絕與後續服務 |
| 8 藝術指導與主視覺 | visual identity、art direction、hero thesis、graphic design、composition、typography、color theory、photography、illustration、image rights | H | 決定品牌世界如何變成可辨識而非模板化的視覺與資產策略 |
| 9 UI 與互動 | UI system、design tokens、interaction design、microcopy、motion、responsive／mobile、focus、component states、inclusive design | H／M | 把核准 UX 與藝術方向轉成可操作、可讀、跨尺寸一致的介面 |
| 10 前端與 design-to-code | frontend architecture、Astro、semantic HTML、CSS architecture、typed content、asset／font loading、browser compatibility、performance、progressive enhancement、testability | H／M | 決定設計能否被精確、快速、可維護與可回退地實作 |
| 11 Website assurance | WCAG、technical SEO、structured data、privacy、data minimization、legal／claims、security、supply chain、DNS、third-party integration、reliability、observability、analytics、measurement、QA、cross-browser、sustainability | H／M | 決定是否可安全發布、可被找到、可量測、可復原且不誤導 |
| 12 Handoff 與營運 | content operations、maintenance、deployment、rollback、release gates、change decomposition、incident review、decision traceability | H | 決定一人公司能否長期更新與驗收，而不再次出現 spec／live／business drift |

## 6. Baseline 排除項目

| 項目 | 目前排除理由 | 重開條件 |
|---|---|---|
| CMS／database／會員後台 | Current public site 是小型 static surface，尚無 runtime task | Static source 被證明造成 high-impact drift 或出現多人編輯／會員任務 |
| 多語系 | 尚無第二語言受眾、搜尋或交易證據 | 出現可驗證的非繁中需求 |
| 站內電商／付款 | Current purchase 與 limited services 不需要先建 checkout | Owner 核准站內交易且法規、退款、稅務與維護 gate 完整 |
| 登入／個人化／推薦 | 無 current visitor task，會增加個資與維護 | 有既有外部平台無法完成的必要會員任務 |
| 即時聊天／chatbot | 與非即時及資料最小化邊界不符 | 有核准 task、值班責任、資料與 failure governance |
| Ad pixel／session replay／person-level tracking | 與最小量測與精品容量不符 | 有必要實驗、consent、保存及移除條件 |
| WebGL／3D／遊戲化 | 無不可替代的資訊或任務功能 | 核准的品牌／UX 方向證明必要性 |
| 大型 design-system package | Current site 規模不足以支持依賴成本 | 跨產品共享或元件狀態複雜度有證據超過 local system |

## 7. Task 1.1 驗收

- [x] Production、Git HEAD、committed spec、uncommitted draft、parked proposal、internal sources 與 current owner decision 已分層。
- [x] Live routes、canonical、redirect、404、sitemap、external form 與 apex failure 已於 2026-08-13 唯讀重查。
- [x] Source IDs、canonical scope、privacy 與 publication gate 已建立，私密內容未寫入 repository。
- [x] 高／中影響專業均有 `discipline → website decision → research unit` 因果路徑。
- [x] 低影響項目保留可驗證的重開條件。
- [x] 既有 application／tooling 變更已凍結且未被覆寫、整理或提交。
- [x] 完成後 application／deployment fingerprint 與寫入前相同：26 targets，aggregate SHA-256 仍為 `EE301C1B9C0393FB2B1214CBB8AB802FCAF442B1EFB2E59AEE673F4EE38742D3`。
