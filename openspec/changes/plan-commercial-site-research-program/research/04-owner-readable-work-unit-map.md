# 商業網站研究／交付單位內部清冊

- 日期：2026-08-13；2026-08-15 依 owner 決策修訂（Asia/Taipei）
- 狀態：`approved-internal-registry`
- 用途：供研究者防漏、排依賴、指定責任與驗收；本檔不是 owner 的閱讀作業，也不是網站規格、設計核准或實作清單
- 白話原則：**顧問服務和橘寶教社群先當成兩條不同產品線，分開研究；官網不是第三個產品。**

## 對話呈現規則

本清冊可以完整且很長，但不直接拿來當對話介面。與 owner 共決時，每次只呈現當下依賴鏈上的一題：使用實際產品名稱、白話證據摘要與 2–3 個互斥選項，控制在一個螢幕內；不要求閱讀完整清冊、長 glossary 或未解釋縮寫。完整證據只在 owner 要求展開時提供。

## 先改正前一版的錯誤

前一版直接問官網要做 A「顧問獲客」、B「官方正本／信任分流」或 C「社群成長」，錯在三件事：

1. 還沒有先把顧問與社群各自是什麼、賣給誰、何時開放、彼此什麼關係說清楚，就要求選網站角色。
2. A／B／C 混了「產品」、「行銷目的」與「網站功能」三個層次。B 不是第三項產品，只是我對網站功能的抽象命名，因而難以理解。
3. 原本十二個大單元把不同專業合併得太粗；勾完一格仍可能漏掉產品治理、社群安全、顧問收件、內容維護、法遵與上線營運。

因此 `UNIT-02-DEC-01` 退回 `needs-evidence`，原選項不再請 owner 作答。正確順序應是：

```text
顧問產品真相 ─┐
               ├─→ 兩產品的關係 ─→ 官網在整個商業／內容渠道中的工作
社群產品真相 ─┘
```

白話翻譯先保留一句：先前所謂「B」，其實只是「官網讓人看懂你有顧問和社群兩條線、知道差別與目前能做的下一步」。這句是否應成為網站角色，要等上圖前三題完成後再決定。

## 工作單位不是都要你回答

| 類型 | 誰負責 | 何時需要你回答 |
|---|---|---|
| `D｜方向決策` | 研究者提出證據、反證與 2–3 選項；owner 選擇 | 一次只問一題 |
| `R｜研究整理` | 研究者查第一方材料、外部來源、競品與反例 | 結論改變產品／品牌時才請 owner 判斷 |
| `A｜專業稽核` | 依官方標準、工具與人工方法驗證 | 只有 trade-off、追蹤、法遵或風險邊界需 owner 決定 |
| `H｜交接產物` | 將已核准決策變成 blueprint、spec、change graph | owner 驗收範圍，不重新回答上游問題 |

所以「完整」不等於把四十多個專業名詞變成四十多道問答。只有 `D` 一次一題；`R／A` 要自己完成並帶回可讀結論。

## 完整候選總圖

### 0. 研究治理：先確定我們怎麼知道自己沒有漏

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `G-01` | A | production、Git、草稿、舊 spec、知識庫正本誰說了算？ | provenance／permission register | 已完成 |
| `G-02` | A | 事實、推論、推薦與 owner 決定怎麼分？ | dossier／decision-log contract | 已完成 |
| `G-03` | A | 每種工作用什麼 skill／工具，不能冒充什麼專業？ | capability boundary matrix | 已完成 |
| `G-04` | D | 完整工作怎麼留在內部防漏，同時讓 owner 每次只處理一個白話決策？ | 內部清冊、對話呈現規則、依賴圖 | **已核准 `MAP-A`** |
| `G-05` | R/A | 訪談／測試找誰、樣本偏差、同意、匿名、停止與飽和怎麼管？ | research-ops protocol、recruitment／consent／bias log | 原計畫只寫市場樣本，**使用者研究營運缺漏** |

### 1. 商業與兩條產品：先知道要呈現什麼，再談網站

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `B-01` | R/D | 現在的營運型態、足夠條件、容量、收入責任與非目標是什麼？ | 90-day operating contract | 有，但全塞在「網站角色」 |
| `B-02` | D | Current portfolio 到底有哪幾條產品線？依 owner 本輪表述先以「顧問、社群」兩條為假說 | product／service portfolio map | **缺漏；應先於網站角色** |
| `B-03` | D | 顧問產品實際賣什麼結果、給誰、如何開始／結束、目前是否開放？ | consulting offer contract | **缺漏；不能只寫服務頁文案** |
| `B-04` | D | 橘寶教社群實際賣什麼場域／權益、給誰、如何加入／離開、目前容量？ | community product contract | **缺漏；不能只把它當 CTA** |
| `B-05` | D | 顧問與社群是並列獨立、同一品牌下可互相流動，還是其中一個替另一個導流？ | product relationship decision | **缺漏；造成前版 A／B／C 混亂** |
| `B-06` | R/D | 官網、Threads、轉介、BMC、LINE／Discord 與真人對話各做哪一段工作？ | channel／touchpoint ecosystem map | 有「獲客」字樣，但無獨立產物 |
| `B-07` | D | 完成 B-01～06 後，官網本身最重要的責任與不該承擔的責任是什麼？ | site-role contract、route-level jobs | **前一題太早，退回重做** |
| `B-08` | D/A | 怎樣算成功、怎樣只是虛榮數字、什麼指標反而表示傷害容量或社群？ | measurement／countermetric contract | 原本放到最後 assurance，**太晚** |

### 2. 兩條產品各自的受眾與需求

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `U-01` | R/D | 什麼人、在什麼情況下會需要顧問，而不是自己想、問 AI 或找別人？ | consulting audience／JTBD map | 原本把所有受眾混在一起 |
| `U-02` | R/D | 什麼人、在什麼情況下會需要橘寶教，而不是免費社群、課程或朋友？ | community audience／membership-JTBD map | **社群需求未獨立** |
| `U-03` | R | 兩群人使用的真實用語、觸發、替代行為、疑慮、拒絕理由與所需證據是什麼？ | language／objection／evidence-needs corpus | 有，但未按產品分流 |
| `U-04` | R/A | 第一方材料只看到成功者嗎？缺誰、誰容易被排除、哪些材料不能公開？ | evidence-gap／inclusive-sampling／permission report | 局部存在，未成獨立 gate |

### 3. 市場不是只看「長得像我們的網站」

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `M-01` | R | 顧問產品的直接競品、相鄰服務與「不買任何顧問」替代方案怎麼說、怎麼賣、怎麼證明？ | consulting market matrix | 有樣本門檻，未按產品拆開 |
| `M-02` | R | 付費社群／會員產品的直接競品、免費替代與離開原因是什麼？ | community market matrix | **缺漏** |
| `M-03` | R | 哪些跨產業網站在「高信任決策」「人格品牌」「社群加入」做得好；哪些不能照抄？ | benchmark／anti-pattern matrix | 有，但決策映射需重寫 |
| `M-04` | D | 綜合兩輪後，我們屬於什麼類別、和誰不同、哪些常見詞不要用？ | category／positioning decision | 被塞進品牌與競品，需獨立 |

### 4. 品牌、信任與對外宣稱

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `BR-01` | D | 李肇原、文科橘貓、修女橘貓、橘寶教、顧問產品彼此如何署名與被理解？ | founder／master／product／community brand architecture | 有品牌世界，**品牌架構不夠明確** |
| `BR-02` | D | 品牌核心、人格、敘事、語氣、繁中用詞與禁用語彙是什麼？ | brand／verbal-identity brief | 有，但與視覺需分開 |
| `BR-03` | R/D | 哪些案例、方法、經歷、數字、第三方訊號真的能降低兩種產品的風險？ | proof architecture／reputation map | **缺漏；不是放 testimonial 就算完成** |
| `BR-04` | A/D | 每項公開主張能證明到哪裡；哪些會誤導、操弄、製造 FOMO 或越過私密／客戶同意？ | claim register、ethical-persuasion／anti-dark-pattern gate | 原本散在 privacy／品牌，**未獨立** |

### 5. 真正的服務流程：網站外面也算

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `S-01` | R/D | 顧問從認識、判斷適合、候補／拒絕、開始、交付、續約到結束，前後台怎麼接？ | consulting service blueprint | 服務設計只有總稱，**未按產品拆** |
| `S-02` | R/D | 社群從認識、加入、onboarding、參與、續留、休息、衝突、退出到重返怎麼運作？ | membership lifecycle／community governance blueprint | **重大缺漏** |
| `S-03` | D/A | 轉介、fit、申請、候補、拒絕、回覆時間與資料蒐集怎麼做才不製造假名額？ | intake／qualification／waitlist／decline contract | **重大缺漏** |
| `S-04` | D/A | 問題、退款／爭議、無回覆、服務失敗、社群傷害、moderation 與 escalation 怎麼處理？ | support／recovery／moderation／safety protocol | **重大缺漏** |
| `S-05` | R/D | 訪客跨官網、外部平台與真人服務，五個代表性任務能否從頭完成而不迷路？ | end-to-end journey、task scripts、failure paths | 有，但要建立在 S-01～04 後 |

### 6. 資訊、內容與 UX

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `C-01` | R/D | 訪客先需要回答哪些問題，資訊如何分類、命名、導覽與被找到？ | IA／navigation／findability model | 原本與文案綁在一起 |
| `C-02` | D | 每頁有什麼任務、證據與更新來源；顧問和社群內容怎麼分？ | content strategy／model／page-thesis map | 原本混在同一單元 |
| `C-03` | R/D | Headline、服務命名、CTA、表單與錯誤訊息如何用真實繁中說人話？ | copy／microcopy system | 原本混在同一單元 |
| `C-04` | A | 誰負責核對、批准、更新、到期與下架；舊內容被搜尋／AI 摘要時怎麼避免持續誤導？ | content governance／lifecycle／ownership matrix | **重大缺漏** |
| `UX-01` | R/D | 用什麼研究、prototype 與可用性測試證明人看得懂、做得到，而不是只覺得漂亮？ | UX research／usability plan and findings | 原本有 dry run，research ops 不足 |
| `UX-02` | A/D | 身心障礙、手機、低數位熟悉度、認知負荷與不想被追蹤的人能否使用？ | inclusive／cognitive／accessibility requirements | 原本放在後段；**必須從內容與流程開始** |

### 7. 主視覺、介面與資產

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `V-01` | D | 品牌與頁面命題要變成哪一種藝術方向、hero、構圖、節奏與 signature？ | 3 個 art-direction directions＋比較矩陣 | 有，順序正確但依賴需補 |
| `V-02` | D/A | 字體、色彩、攝影、插畫、icon 與 AI 圖像如何形成識別；來源、授權、alt、生成 provenance 怎麼管？ | visual identity／asset／rights strategy | **資產權利與生成來源缺漏** |
| `V-03` | D/A | 點擊、表單、導覽、focus、loading、success、empty、error 與 motion 如何回應？ | interaction/state/motion spec | 原本塞在 UI |
| `V-04` | D/A | color、type、grid、spacing、components 與 320／390／1024／1440 如何一致又不是模板？ | UI system／responsive brief | 有 |

### 8. 前端、品質、法遵與上線營運

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `T-01` | D/A | Astro 元件、semantic HTML、content data、CSS、progressive enhancement 與瀏覽器支援怎麼設計？ | frontend architecture ADR | 有 |
| `T-02` | A | 設計如何被精確做進 code；文字變長、資料缺漏、狀態與 viewport 如何測？ | design-to-code／visual／content QA matrix | **只有概念，未獨立** |
| `Q-01` | A | WCAG 2.2、鍵盤、focus、對比、縮放、reflow、表單與真實輔助科技如何驗？ | accessibility conformance plan／report | 有總稱，需獨立且貫穿 |
| `Q-02` | A | Crawl、canonical、metadata、structured data、搜尋意圖與 AI answer surface 如何建立又不製造垃圾內容？ | content＋technical SEO／discoverability contract | 原本和所有 assurance 混在一起 |
| `Q-03` | A | LCP／INP／CLS、字型、圖片、JS、cache 與 field／lab evidence 如何分？ | performance budget／lab＋field plan | 有總稱，工具目前有缺口 |
| `Q-04` | A/D | 表單、外部平台、analytics 蒐集什麼；告知、同意、保存、刪除與最小化怎麼做？ | privacy／data-flow／consent contract | 有總稱，**必須獨立決策** |
| `Q-05` | A/D | 台灣消保、通訊交易、退款／爭議、網路廣告、個資、著作權、社群條款與顧問聲明需要什麼？ | legal issue／terms／claims matrix；必要時交專業人士複核 | 有「法遵」兩字，**實質缺漏** |
| `Q-06` | A | Dependencies、headers、secrets、forms、spam／abuse、供應鏈與第三方服務如何防護？ | security／abuse／third-party risk register | 有總稱，需獨立 |
| `Q-07` | A | `www`／apex、DNS、404、外部表單、deploy、rollback、logs、故障與復原如何驗？ | reliability／DNS／observability／incident／rollback runbook | 有總稱，現況仍有 live gap |
| `Q-08` | A/D | 只量必要事件；qualified task、錯配、容量傷害與社群留存怎麼量，實驗何時不值得做？ | analytics／experiment／data-minimization plan | 原本太晚且未分產品 |
| `Q-09` | A | 真機／跨瀏覽器、視覺回歸、內容正確、link／form、打印／分享與 404 怎麼驗？ | release QA matrix | **缺漏** |
| `Q-10` | A/D | 網站的能源／資源成本、內容與 dependency 維護、owner 時間、審查週期與退役怎麼控制？ | sustainability／maintenance／ownership contract | 永續有名稱，維護責任不足 |

### 9. 研究完成後的交接

| ID | 類型 | 白話問題／工作 | 必須留下的產物 | 舊計畫狀態 |
|---|---|---|---|---|
| `H-01` | H | 商業、社群、品牌、UX、視覺、技術與法遵互相衝突時，哪個決策優先？ | approved website blueprint／conflict register | 有，但依賴前面補齊 |
| `H-02` | H | 怎麼拆成可以單獨實作、驗收、rollback、commit 與上線的 changes？ | traced Spectra change graph／release contract | 有 |

## 第一輪明確新增的缺漏

原十二單元不是全錯；錯在太粗。這次新增或要求獨立成產物的高影響工作至少包括：

- 內部完整工作清冊、對話決策呈現規則與 research operations。
- 顧問、社群各自的產品 contract，以及兩者的關係。
- 社群 membership lifecycle、governance、moderation、safety 與退出。
- 顧問的 intake、qualification、waitlist、decline、service recovery 與收尾。
- 信任／案例／證據架構、逐項 claim substantiation 與倫理轉換。
- 內容 governance、到期／下架、搜尋與 AI 摘要造成的舊資訊風險。
- 量測與 countermetrics 前移，避免把 raw leads／會員數當成功。
- Image／font／illustration／生成素材的授權與 provenance。
- 台灣個資、消保、通訊交易、網路廣告、條款／退款／爭議與 IP。
- Spam／abuse／第三方供應鏈、DNS／observability／incident／rollback。
- Design-to-code、跨瀏覽器、visual/content regression 與 release QA。
- Accessibility 不只在最後驗收，而是從受眾、內容、流程、視覺到 code 貫穿。

## 研究依據與邊界

第一輪 field survey 使用 Exa 做 17 個不同角度的查詢，檢視 136 筆結果、去重為 135 個 URL。大量網站公司文章只有行銷利益、沒有跨學科或實作證據，已降權；以下來源用來證明「專業工作不能只剩 UI／前端」，不直接替 joeycatAI 決定答案：

- [New Zealand Digital Service Design Standard](https://www.digital.govt.nz/standards-and-guidance/digital-service-design-standard)：把 user needs、security／privacy、inclusive／ethical、full lifetime、interdisciplinary team 與 data stewardship 視為同一服務品質系統。
- [Australian Digital Government multidisciplinary teams](https://www.digital.gov.au/policy/digital-experience/toolkit/managing-teams/multidisciplinary-teams)：數位服務需要 product、research 與多種專業從 discovery 到 live；不是最後才找設計或技術補洞。
- [Home Office UCD role standard](https://design.homeoffice.gov.uk/design-and-content/professional-standards/designer-role-standard)：明確分開 user research、service design、content design、interaction design、frontend、product／business／delivery，且 live 仍需研究、analytics 與維護。
- [B.C. content governance and life cycles](https://www2.gov.bc.ca/gov/content/governments/services-for-government/service-experience-digital-delivery/web-content-development-guides/web-style-guide/content-design/governance)：要求 inventory、owner、approval、review、maintenance 與 removal；發布不是內容工作的終點。
- [W3C Accessibility, Usability and Inclusion](https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/) 與 [involving users](https://www.w3.org/WAI/test-evaluate/involving-users/)：標準符合、可用性與包容性互相關聯但不能互相代替，仍要讓障礙者參與評估。
- [Mozilla Community Playbook](https://wiki.mozilla.org/Participation/Community_Playbook)：社群產品需要 governance、roles、rules、onboarding、participation pathways、retention、conflict resolution 與休息機制，不能只做一個加入頁。
- [FTC dark-pattern report](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)：conversion 與 consent 需要檢查操弄、隱藏資訊與不對稱選擇。
- [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)：網站需要明確 audience、primary focus、第一手專業、信任來源與真正幫助；SEO 不應反過來決定內容。
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)：安全需要可驗證控制，不是 build 通過或有 HTTPS 就結案。
- [W3C Web Sustainability Guidelines](https://www.w3.org/TR/web-sustainability-guidelines/)：永續包含設計、內容、開發、hosting 與生命週期，不只是壓縮圖片。
- 台灣 [個人資料保護法](https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=I0050021)、[電子商務消費者保護綱領](https://cpc.ey.gov.tw/Page/960E744883E6A75D)、[通訊交易解除權例外](https://cpc.ey.gov.tw/Page/1D52E592E7C79A99) 與 [公平會網路廣告處理原則](https://law.ftc.gov.tw/law/LawContent.aspx?id=GL000222)：個資、交易揭露、退款／爭議與對外宣稱需要各自查核。此研究只識別議題，不取代台灣律師的個案法律意見。

## 已核准決策

2026-08-15，owner 核准 `MAP-A`，並補充呈現條件：完整專業 coverage 留在本內部清冊；白話總圖不再以長文件要求 owner 閱讀，而是在對話中一次只呈現當下一題。`MAP-B` 與 `MAP-C` 不採用。完整決策紀錄見 `research/05-map-a-decision.md`。

下一步不是回到網站 A／B／C，而是做 `B-02`：釐清「顧問、橘寶教社群」兩條產品線的 current portfolio map。
