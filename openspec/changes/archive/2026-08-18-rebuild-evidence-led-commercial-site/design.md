## Context

### 現況與證據層級

本變更以 `C:\notes20260216\content\20-Business\服務目錄\20260812-目前商業模式一頁圖.md` 為 2026-08 現行營運 source of truth，並以其證據卡、公開商品面稽核與 `C:\notes20260216\content\00-core\30-方法論\獨特方法.md` 補足成果、限制與品牌方法。舊銷售頁、舊定位、舊 GitHub 工作坊、既有網站規格及未提交改版都只能是候選素材，不能凌駕 current source of truth。

現行公開與商業狀態是：

- S．橘寶教訂閱：已收費、持續交付、目前可公開加入；它是關係／判斷／身份場域，不是強制導向顧問案的免費漏斗。
- A．商業決策與證據回看：三位固定月顧問已證明方法採用與外部行動；尚未證明可歸因營收或同版 offer outcome fit，目前不公開擴客。
- W．雅方經營者 AI 共研：單客 retained-job fit 已成立；尚未證明跨客 offer fit，不可包裝成人人可買的標準服務。
- B／C：是工作流營運化與工具實戰能力引擎，不是兩個已公開販售的 current SKU。

`redesign-commercial-site-journey-and-interface` 草稿在本機 `npm run verify` 為 0 errors／0 warnings，並通過 1440×900、1024×768、390×844、320×800 的基本無水平溢位、唯一 H1／main／footer、鍵盤焦點、mobile menu 與 reduced-motion QA。這只證明工程骨架可運作。視覺截圖顯示它仍是深藍、白底、超大窄體字、卡片與括號的通用顧問／SaaS 語彙；缺少品牌世界、真人／真實工件、會員場域與可辨識資產。更重要的是主要路徑仍把訪客送往公開申請 A／B，與商業正本衝突。

### 外部市場初步取樣

2026-08-12 第一輪直接競品與相鄰樣本已揭露下列模式：

| 樣本 | 對外用語與旅程 | 可學之處 | 反證／不可照抄 |
|---|---|---|---|
| [AgentJE](https://agentje.com/) | 從一個卡點開始，保留人的判斷，留下交接文件；CONSULT／BUILD／TEACH／ENABLE 分流 | 邊界、人工責任與「示意案例」揭露清楚 | 同樣缺真客戶公開證據；不能把合成工件當成交或成效 |
| [Tradex](https://www.tradex-tech.com/) | 中小企業流程健檢 → PoC → 上線陪跑；價格、產業、免費工具與成效數字齊全 | 高辨識場景、方案梯度與 CTA 降低決策成本 | 頁面同時寫「實際案例」與未來替換真實案例，證據透明度需另核；橘貓也不以公開擴客為當前目標 |
| [Readie](https://www.readie.ai/) | 不換系統、不改習慣，從 LINE 與一件重複工作開始；明碼健檢／建置／陪伴 | 用具體日常行為取代技術術語 | 「讓 AI 成為你」辨識強但語義抽象；橘貓的核心不只 AI 導入 |
| [Lurnatic](https://lurnatic.com/) | 健診 → 落地 → 人才；以 17 年現場管理經驗建立可信度 | 創辦者經歷與服務承諾直接相連 | 「不賣概念／不是 PPT」已是同質化類別話術，不能當獨特定位 |
| [solo.tw](https://www.solo.tw/) | 數位工具、工作坊、陪跑、私人家教與免費健檢形成完整價格梯 | 購買入口、價格與受眾層級清楚 | 多產品、高轉換漏斗不符合限額精品與生活邊界；不應照搬產品數量 |
| [博紳品牌策略](https://www.jbbc.com.tw/strategy/) | 企業主／行銷者分流，從內外訪談、市場調查到品牌體驗 | 把研究方法、合作角色與策略步驟公開 | 頁面資訊密度高；完整方法展示不必然等於訪客能快速做決定 |

第一輪已出現的類別同質化詞彙包括「真正落地」「不是只賣工具」「從一條流程開始」「陪完整段路」「不是 PPT」。後續文案研究必須區分：客戶真的會使用的搜尋／辨識詞、競品已佔滿的通用承諾、橘貓能以真實證據擁有的語句。

### 官方標準基線

- [GOV.UK Service Standard](https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use)：從使用者要完成的整體事情出發，跨線上／線下旅程並以真實使用者反覆測試；不能只驗頁面元件。
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)：以 AA 為發佈下限，包含 reflow、焦點、target size、標籤、錯誤協助與一致導覽；自動掃描不能取代人工鍵盤、縮放與認知理解測試。
- [Google Search Essentials](https://developers.google.com/search/docs/essentials) 與 [people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)：使用受眾會搜尋的詞、提供原創與可核專業證據；不得用大量泛文或 AI 改寫製造搜尋表面。
- [Core Web Vitals](https://web.dev/articles/vitals)：production 以 75 百分位 LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1 為良好目標；lab 只能用來防回歸，不能冒充 field data。
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)：以可商用的安全驗證要求檢查輸入、外部連結、headers、第三方腳本與部署；靜態站仍有供應鏈、表單與設定風險。
- [個人資料保護法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021) 第 5、8、11 條：蒐集須與目的有合理關聯且不逾越必要範圍；須告知蒐集者、目的、資料類別、利用期間／地區／對象／方式、權利及不提供的影響，並處理更正、停止與刪除。
- [W3C Web Sustainability Guidelines](https://www.w3.org/TR/web-sustainability-guidelines/) 是 2026 Draft Note，不作合規宣稱；只把精簡資產、避免不必要第三方腳本與可量測資源使用列為設計約束。

## Goals / Non-Goals

**Goals:**

- 讓網站忠實呈現 current S／A／W 商業實況、品牌、方法、證據與公開狀態，不擴大未成立產品。
- 讓第一次到站者能在最少推理下知道「這是什麼、與我何干、目前能做什麼、為什麼可信、何時不適合」。
- 建立具有文科橘貓來源的視覺語言，不再依賴換色後仍可套給任何 AI 顧問的模板。
- 以開放式 field scan 覆蓋所有高／中影響學科；新發現可以加入，不把初始清單當上限。
- 把內容、視覺、互動、工程、法遵與商業成效放進同一個可驗證 release contract。
- 保持可回退、低維護與最小追蹤，符合一人精品實踐的容量與「摸魚才能快樂」邊界。

**Non-Goals:**

- 不為了看起來完整而捏造客戶名稱、logo、推薦、營收歸因、轉型成效或跨客 PMF。
- 不把橘寶教、Threads、創作、關係活動與生活全部漏斗化，也不以流量最大化當成功定義。
- 不因競品公開價格、免費健檢或大量方案就照搬；公開狀態由 current business truth 決定。
- 不把「所有相關學科」解讀成無限加入與此站無可觀察關係的理論；低影響項目必須寫出排除依據。
- 不預設新增 CMS、資料庫、會員系統、GA4、廣告像素、聊天機器人或大型動畫。
- 不讀取或公開諮商、家庭、EMDR 等私密內容；案例只用有授權且最小必要的商業材料。

## Decisions

### 用可追溯證據契約取代文案印象

建立最小 `claim` 契約，每個實質公開主張至少包含：

- `claim_id`
- `public_text`
- `source_of_truth`
- `evidence_status`: `established`／`current-hypothesis`／`pending`
- `public_permission`: `allowed`／`anonymized-only`／`private`
- `last_verified`
- `page_role`
- `counterevidence_or_limit`

只有 `established + allowed` 可作無保留主張；`current-hypothesis` 若公開，必須就地標示限制；`pending` 與 `private` 不得進入公開頁、metadata 或 JSON-LD。實作優先使用 typed local data／content，而不是新建後台。

替代方案「直接把知識庫全文接到網站」被拒絕：內部文件包含工作假說、歷史內容與不可公開材料，且更新位置不等於發布授權。

### 用四層市場樣本與兩輪飽和規則完成 field scan

競品研究固定包含：

1. 直接競品：台灣 AI 導入、工作流、知識管理與個人顧問。
2. 相鄰專業服務：品牌策略、商業決策、服務設計、精品顧問與一人事業。
3. 替代方案：內部自己做、只上課／買模板、買單一工具、找大型 SI、維持現況。
4. 跨產業標竿：能示範信任、複雜服務說明、個人品牌或社群入口的優秀網站。

每個樣本記錄網址、截圖日期、頁面角色、目標客群原話、主承諾、場景、證據形式、CTA、價格／狀態、IA、視覺語法、風險與可反證之處。至少兩輪獨立來源掃描均未增加新的高／中影響領域，且所有高／中領域皆已映射到規格或有理由排除，才可稱盤點飽和；不能宣稱形上意義的「世界上全部學科都找完」。

替代方案「只選 Pentagram／IDEO 等靈感網站」被拒絕：它無法回答台灣訪客實際看到哪些承諾、價格、證據與替代選項。

### 用六個品質域保持開放式學科覆蓋

下表是第一版最低覆蓋，不是封閉清單：

| 品質域 | 必查學科／實務 | 對網站的直接影響 |
|---|---|---|
| 商業真實性 | 商業模式、產品／服務設計、定價與可購買狀態、單位經濟、容量管理、銷售、PMF／channel fit | 決定網站能承諾什麼、CTA 能開到哪裡、哪些內容只能當能力證據 |
| 市場與信任 | 顧客研究、JTBD、類別研究、競品／替代方案、定位、品牌策略、聲譽、社會證明、風險溝通 | 決定訪客如何辨識自己、為何相信、為何選擇或不選擇 |
| 內容與語言 | 資訊架構、content design、copywriting、plain language、編輯治理、敘事、證據寫作、繁中語用、跨文化語境、內容生命週期 | 決定頁序、命名、可讀性、搜尋詞、更新與過期主張處理 |
| 體驗與視覺 | service design、UX research、usability、interaction design、visual identity、art direction、typography、color、grid、motion、responsive、inclusive／cognitive accessibility | 決定理解成本、任務成功、品牌辨識、手機品質與輔助科技可用性 |
| 工程與風險 | semantic HTML、frontend architecture、design system、cross-browser、performance、SEO、structured data、security、privacy／consent、legal claims、reliability、observability、rollback、supply chain、web sustainability | 決定載入、索引、法遵、安全、故障恢復、可回退與長期維護成本 |
| 學習與營運 | analytics、qualitative feedback、task testing、experimentation、QA automation、manual QA、content ops、versioning、governance、incident review | 決定如何知道改版有效、如何防回歸、何時更新或撤回主張 |

每個領域必須落到 `影響 → 外部依據 → 競品／替代觀察 → 反例 → 網站決策 → 驗收 → production 證據`。只有低影響且與本網站沒有合理作用路徑者，才能以文字記錄排除。

### 用 current availability 驅動顧客旅程

不再以「首頁 → 兩種合作 → 申請 A／B」作唯一漏斗。網站至少支援三條不互相偷渡的旅程：

- S 旅程：辨識橘寶教是什麼與不什麼 → 看 current 會員權益、邊界與公開證據 → 前往唯一正式加入面。
- A 旅程：辨識商業決策／證據回看的工作 → 看適配、方法、限制與匿名化成果階梯 → 若 `limited/open` 才進有限 fit；若 `full/closed` 則清楚結束或選擇非推銷性的通知入口。
- W／B 能力旅程：理解經營者 AI 共研與工作流營運化做過什麼、尚未成立什麼 → 不出現標準購買 CTA；只有 owner 明確重新開放後才改狀態。

頁面結構以任務決定，不以舊路由綁死。預設保留 `/`、`/about`、`/services`（可改名為合作方式但保留 URL）、`/apply`（改為 current availability／加入路由）、`/privacy` 與必要的證據內容。舊 `/contact` 維持可預期 redirect。所有外部表單與加入連結必須顯示目的地、用途與資料處理邊界。

替代方案「所有流量都導向一次諮詢」被拒絕：它與 current availability、訂閱獨立價值及限額容量衝突。

### 用內容先行的 IA 與原型驗證，而非先做高保真畫面

先完成 page inventory、每頁唯一工作、受眾問題、進場／離場條件與 CTA 狀態，再做低保真內容原型。用至少五個代表任務做 moderated 或自我旁白式測試：

1. 第一次來的人能否在 10 秒內說出網站處理的不是單一 AI 工具教學。
2. 想加入橘寶教的人能否找到權益、邊界與正式入口。
3. 想找顧問的人能否判斷目前是否開放、自己是否適合，以及不能期待什麼。
4. 想核對可信度的人能否區分真實證據、匿名模式、假說與限制。
5. 手機／鍵盤使用者能否完成同一任務而不迷路或誤送資料。

替代方案「先把所有資訊塞上頁，再靠視覺層級解決」被拒絕：資訊完整不等於任務清楚，且目前長頁已顯示掃讀與密度問題。

### 用三方向視覺探索找出文科橘貓的品牌世界

視覺探索在寫正式元件前先產出三個使用真實文案的首頁首屏＋證據段＋手機稿，每個方向都定義色彩、繁中文字體、版面、圖像／工件策略與一個 signature：

- 方向 A：社會學田野／證據桌——原始材料、反證、決策 lineage 與邊註成為資訊結構，不做仿報紙裝飾。
- 方向 B：修女橘貓的清醒研究室——克制的儀式感、橘貓觀察印記與留白，避免宗教 cosplay 或可愛吉祥物搶走專業。
- 方向 C：一人精品實踐的工作檯——把真實 decision card、workflow artifact、會員場域與「留得下來」的交付做成主視覺。

依「品牌來源、非競品同質化、繁中可讀、證據承載、手機表現、資產成本」評分後只選一個方向。必須保留一個可說明理由的美學風險；其餘裝飾從簡。現有橘色括號只有在它承載 fact／hypothesis／counterevidence 等真實資訊時才保留，不能只當裝飾。

替代方案「沿用目前深藍 SaaS 風再換字體」被拒絕；它無法解決品牌辨識與真實證據缺席。

### 用真實工件與分層揭露建立信任

信任順序是：可核身份與聯絡 → 清楚 current status → 方法與限制 → 已授權、去識別化工件／見證 → 可觀察成果與反證。任何數字必須附期間、樣本、來源與不能代表什麼；沒有授權就用「工作模式示意」並明示不是客戶案例。

可用資產候選包括已建立的 Instagram／Threads 見證網站資料索引、去識別化 decision lineage、工作流移交 gate、橘寶教公開權益與正式平台頁。每一項先過同意、去識別化與最小必要揭露，不讓視覺需求反過來擴讀私人逐字稿。

### 用 people-first 搜尋策略取代關鍵字頁海

先做實際搜尋語言與類別詞對照，將必要詞放入 title、H1、說明、alt 與連結文字；頁面必須同時對人有獨立價值。只為 current 受眾與已成立專業建立少量高品質頁，不批量生成 AI 顧問、Prompt、產業解法變體頁。JSON-LD 只輸出可見且已成立的 Person／Organization／Service／WebSite 資訊；closed／hypothesis offer 不標成可購買產品。

### 用最小資料與明確告知處理轉換

表單只問判斷 current route 所需資料，不收健康、家庭、諮商、身分證、金融帳戶或不必要附件。提交前就地提供個資法第 8 條告知，明示外部 Google Form／平台目的地、保存與刪除方式；不同目的不能用一個模糊勾選綁在一起。沒有 current open route 時不得保留可送出的舊表單。

### 用雙層 QA 與 production 證據定義品質

本機層：`npm run verify`、link／landmark／keyboard／focus／reduced-motion、320／390／1024／1440 screenshots、axe 或等價自動掃描、人工縮放／reflow、主要瀏覽器 smoke、Lighthouse lab、防止 metadata／JSON-LD／privacy drift。

production 層：canonical／redirect／HTTPS／headers／表單／外連／404／sitemap／robots、Cloudflare deployment 與 rollback id、PageSpeed／CrUX 可用性、Search Console index 狀態，以及五個代表任務的 live 驗證。lab 綠燈、task checkbox 或部署成功都不等於 production outcome 已成立。

### 用最小量測回看商業結果

不新增侵入式個人追蹤。保留 Cloudflare Web Analytics／Search Console／正式加入或表單平台的彙總訊號，另以少量訪談／任務測試判斷：正確訪客是否理解 current portfolio、是否走到正確入口、錯誤申請是否下降、S 加入是否順暢、A／W 是否未被誤認為公開商品。數據量不足時回報「尚無法判斷」，不能用 pageview 冒充商業成效。

### 用逐閘門交付保持可回退

此變更跨商業、內容、介面與 production，但都作用於同一靜態網站且有強依賴，故保留一個 master change；實作按下列 gate 一個一個通過：

1. Ground truth gate：商業正本、claim ledger、current status 無衝突。
2. Market gate：四層樣本、用語與反證完成兩輪飽和。
3. Journey gate：IA、內容原型與五個任務先通過。
4. Brand gate：三方向比較後只選一個，桌機與手機均通過。
5. Build gate：元件、內容、法遵與 technical assurance 完成。
6. Production gate：live smoke、回退點與 outcome baseline 完成。

每個 gate 失敗就停在可運作前一版，不把後續 task 勾起來。需求或 source of truth 中途改變時用 Spectra ingest 更新，不在 code 中偷改方向。

## Implementation Contract

### Behavior

- 訪客看到的 current portfolio、CTA 與 availability 與 2026-08-12 或更新後的最新 business source of truth 一致。
- S 是唯一預設可加入路徑；A／W／B 只有在 typed availability 明確切換後才出現相符 CTA。
- 每個實質主張就地呈現足以理解的來源類型、限制或證據層級；未授權與 pending 材料不會渲染。
- 首頁與核心頁具單一清楚工作，五個代表任務在 320～1440 寬度、鍵盤與一般指標裝置都能完成。
- 品牌介面在拿掉 logo 後仍能由至少兩項一致 signature 辨識為文科橘貓，且 signature 承載資訊而非純裝飾。
- live 站在搜尋、效能、無障礙、隱私、安全與可靠性檢查中留下有日期的 pass／fail 證據。

### Interface / data shape

- 公開商業項目至少有 `id`、`kind`（S／A／W／B／C）、`publicTitle`、`status`（`open`／`limited`／`waitlist`／`closed`／`evidence-only`）、`statusVerifiedAt`、`primaryAction` 與 `evidenceRefs`。
- 公開 claim 使用本設計的 claim 契約；build／test 會拒絕或報告缺 source、permission、verification date 的實質主張。
- 導覽與 CTA 從相同 current status 派生，不在不同頁手寫相互衝突的 action。
- QA 輸出至少包含 route、viewport、task、result、evidence path／URL、timestamp 與 production deployment id。

### Failure modes

- 商業來源衝突或 verification 過期：高風險 CTA 降級為 `closed`／`waitlist` 並顯示最後確認日，不默認開放。
- 外部 form／加入 URL 缺失或不符 allowlist：不渲染可點按主 CTA，提供不蒐集敏感資料的替代說明。
- 無可公開案例：顯示有明確 disclosure 的方法／工件示意，不生成假見證或成效數字。
- 任一 build、accessibility、privacy、link、production smoke 或 metadata contract 失敗：禁止發布該版本。
- live 回歸或錯誤 CTA：以已記錄的 Cloudflare deployment 回退，並在修正前維持前一版。

### Acceptance criteria

- 所有高／中影響領域都到達 `production-passed` 或有可審核的排除理由；沒有以「之後再做」結案。
- `spectra validate rebuild-evidence-led-commercial-site`、`spectra analyze ... --json` 與 `npm run verify` 通過。
- WCAG 2.2 AA 自動／人工清單、四 viewport 截圖、鍵盤／縮放／reflow、cross-browser smoke 與主要旅程測試有證據。
- production canonical、redirect、sitemap、robots、headers、外部 action、privacy 告知與 structured data 與可見內容一致。
- Core Web Vitals 有 field data 時以 75 百分位檢查 LCP／INP／CLS；無 field data 時明示僅有 lab baseline，不宣稱通過 field threshold。
- 上線後完成最小 outcome review；若樣本不足，狀態維持 `operating-validation`，不能把部署當完整商業成效。

### Scope boundaries

- In scope：目前公開網域的 static Astro 體驗、相關外部入口、Cloudflare／Search Console／最小量測與維護流程。
- Out of scope：重做 BMC／Discord／Threads 平台本身、替客戶建立產品、擴張顧問供給、未授權案例公開、資料庫／會員系統與大量內容工廠。

## Risks / Trade-offs

- [商業正本仍會更新，頁面可能再次 drift] → 每個 status／claim 加 verification date，發佈前跑 source-to-page contract；改變時走 Spectra ingest。
- [「完整盤點」變成無限研究] → 使用兩輪飽和與高／中／低影響路徑；新領域只有能說明作用路徑才加入。
- [競品研究導致文案同質化] → 同時記錄禁用通用詞與反例，只採用受眾語言及自己可證的主張。
- [品牌辨識追求過度而傷害可讀性] → 三方向都先過繁中、手機與 evidence-bearing 檢查；boldness 只花在一個 signature。
- [證據不足使網站看起來不夠華麗] → 透明揭露證據階梯與限制；寧可少而真，不用合成成效填洞。
- [current 不開放 A／W 降低短期 lead] → 這是正確反映容量的選擇；只提供明確、低壓且不誤導的 availability 說明。
- [第三方平台造成隱私、效能與故障風險] → 最小化平台與腳本、明示外部目的地、allowlist URL、保留不送資料的 fallback。
- [自動 QA 產生虛假安全感] → 強制人工視覺、鍵盤、內容理解、live smoke 與 outcome review；自動化只守回歸。
- [working tree 已有大量未提交與生成檔變動] → 所有實作先做 provenance／scope 清單，僅提交本 change 相關檔，不覆寫或混入不明變更。
