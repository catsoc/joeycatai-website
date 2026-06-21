# joeycatai-website — 商業化改造規格書（SDD）

> 目標：將現有「個人開發者作品集／部落格」轉型為**通用企業形象網站**。
> 定位：joeycatai 由個人品牌升級為**軟體工作室／公司形象**，對外提供服務、展示案例、建立信任、促成轉換（諮詢／報價）。
> 原則：**先寫規格再動工、沿用現有 Astro + Tailwind 架構、保留既有部落格與 SEO 技術資產、以轉換（CTA）為設計核心**。

---

## 1. 現狀快照

| 面向 | 現況（個人站） | 商業站缺口 |
|------|----------------|------------|
| 定位訊息 | 「嗨，我是 joeycatai，軟體工程師」 | 缺少公司價值主張、服務說明、目標客群 |
| 導覽 IA | 首頁 / 關於我 / 專案 / 文章 / 聯繫 | 缺少「服務」「案例」「主要 CTA」 |
| 首頁區塊 | Hero（個人）＋精選專案＋最新文章 | 缺少服務、社會證明、數據、流程、結尾 CTA |
| 內容模型 | `blog`、`projects` 兩個 collection | 缺少 `services`、`caseStudies`、`testimonials` |
| 關於頁 | 個人 bio、技能、時間軸、目前在做 | 缺少公司故事、團隊、使命、信任要素 |
| 聯繫頁 | Email + 社群連結（純連結） | 缺少**可送出的聯絡表單**與商業聯絡資訊 |
| 轉換 | 無明確 CTA、無表單、無 lead 收集 | 缺少 CTA 元件、表單後端、預約／報價入口 |
| 信任／法務 | 無 | 缺少隱私權政策、服務條款 |
| 結構化資料 | `Person`／站點 schema | 應改為 `Organization`／`Service`／`FAQPage` |
| 設定來源 | `site.config.ts`（個人資料） | 需擴充公司資料（名稱、標語、服務、數據、地址、法人資訊） |

技術基礎（保留沿用）：Astro 5、Tailwind 3、MDX、`@astrojs/sitemap`、`@astrojs/rss`、`SEO.astro`、深色模式、`_headers` 安全標頭、tag 正規化。

---

## 2. 目標資訊架構（IA）

**新導覽列：**

```
首頁  服務  案例  關於我們  洞察(部落格)  聯絡我們        [預約諮詢 ▸]  (主要 CTA 按鈕)
```

- `/`            首頁（商業化重寫）
- `/services`    服務總覽（＋可選 `/services/[slug]` 單一服務頁）
- `/case-studies` 案例總覽（由 `projects` 重構而來，＋ `/case-studies/[slug]`）
- `/about`       關於我們（公司故事、使命、團隊、信任要素）
- `/blog`        洞察／部落格（保留現有；對外文案改稱「洞察」或「資源」）
- `/contact`     聯絡我們（含可送出表單）
- `/privacy`、`/terms`  法務頁（頁尾連結，不入主導覽）

> 路由相容：現有 `/projects` 以 301/308 導向 `/case-studies`（見 ITEM-9），保留既有索引避免死連結。

---

## 3. 修改項目（依優先度）

---

### ITEM-1｜公司資料單一來源（site.config 擴充）

**優先度：HIGH** ｜ **影響檔案：** `src/site.config.ts`

把所有公司層級資料集中，供首頁、SEO schema、頁尾、聯絡頁共用，避免文案散落。

**規格：** 在 `SITE` 之外新增 `COMPANY`：

```ts
export const COMPANY = {
  legalName: 'joeycatai Studio',          // 法人／品牌全名
  brand: 'joeycatai',                      // 顯示用品牌名
  tagline: '把想法變成可上線的軟體',         // 一句話價值主張
  subTagline: '為新創與中小企業提供 Web 與 AI 應用的設計、開發與技術顧問服務。',
  foundedYear: 2020,
  email: 'hello@joeycatai.com',
  phone: '',                               // 可選；空字串則不顯示
  location: '台灣 · 遠端協作',
  primaryCta: { label: '預約免費諮詢', href: '/contact' },
  secondaryCta: { label: '查看服務', href: '/services' },
  stats: [
    { value: '50+',  label: '完成專案' },
    { value: '30+',  label: '合作客戶' },
    { value: '6+',   label: '年技術經驗' },
    { value: '100%', label: '準時交付' },
  ],
  // 客戶／信任 logo（社會證明）。無圖時以文字呈現。
  clients: [
    { name: 'Acme', logo: '/clients/acme.svg' },
    // ...
  ],
};
```

**驗收：** 首頁、SEO、頁尾、聯絡頁的公司名稱／標語／聯絡方式皆引用 `COMPANY`，全站僅一處定義。

---

### ITEM-2｜新內容模型：services / caseStudies / testimonials

**優先度：HIGH** ｜ **影響檔案：** `src/content.config.ts`，新增內容資料夾與範例檔

商業站靠「服務 + 案例 + 證言」建立信任，需可長期維護的內容集合。

**規格：** `content.config.ts` 新增三個 collection：

```ts
const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: ({ image }) => z.object({
    title: z.string(),              // 服務名稱，如「Web 應用開發」
    summary: z.string(),           // 卡片用一句話
    description: z.string(),       // 詳述
    icon: z.string().default('sparkles'),  // 對應 icon 元件
    features: z.array(z.string()).default([]), // 服務內容列點
    order: z.number().default(0),  // 排序
    featured: z.boolean().default(false),
    pubDate: z.coerce.date(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/case-studies' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    client: z.string().optional(),     // 客戶名稱
    industry: z.string().optional(),   // 產業
    summary: z.string(),
    description: z.string(),
    heroImage: image().optional(),
    services: z.array(z.string()).default([]), // 提供了哪些服務
    results: z.array(z.object({ metric: z.string(), label: z.string() })).default([]), // 成效數據
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    featured: z.boolean().default(false),
    pubDate: z.coerce.date(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/testimonials' }),
  schema: () => z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string().optional(),       // 職稱
    company: z.string().optional(),
    avatar: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { blog, projects, services, caseStudies, testimonials };
```

> `projects` 暫時保留以維持相容；ITEM-9 處理 `projects → caseStudies` 的遷移與導向。

**新增範例內容（種子資料，供開發與展示）：**
- `src/content/services/` ：至少 3–4 筆（如 Web 開發、AI 應用、技術顧問、系統整合）
- `src/content/case-studies/`：至少 2–3 筆（可由現有 `joeycatai-website.mdx` 改寫一筆）
- `src/content/testimonials/`：至少 2–3 筆

**驗收：** `astro check` 通過；三個 collection 可被 `getCollection` 讀取。

---

### ITEM-3｜內容存取層擴充（lib/content.ts）

**優先度：HIGH** ｜ **影響檔案：** `src/lib/content.ts`

集中排序／篩選邏輯（延續現有 `getProjectsSorted` 的原則）。

**規格：** 新增

```ts
export async function getServices(): Promise<ServiceEntry[]>           // 依 order 排序
export async function getFeaturedServices(limit?: number): Promise<ServiceEntry[]>
export async function getCaseStudies(): Promise<CaseStudyEntry[]>      // featured 優先、日期新到舊
export async function getFeaturedCaseStudies(limit?: number): Promise<CaseStudyEntry[]>
export async function getTestimonials(): Promise<TestimonialEntry[]>   // 依 order 排序
```

**驗收：** 排序邏輯僅在 `content.ts`；頁面不出現 inline sort。

---

### ITEM-4｜首頁商業化重寫

**優先度：HIGH** ｜ **影響檔案：** `src/pages/index.astro`，新增區塊元件

把「個人自我介紹」改為「公司價值主張 + 轉換漏斗」。

**新首頁區塊順序（由上而下）：**

1. **Hero** — `COMPANY.tagline` 為主標、`subTagline` 為副標，**雙 CTA**（主：預約諮詢；次：查看服務）。移除 `$ whoami` 個人梗。
2. **信任條（Trust Bar）** — `COMPANY.clients` logo 列；無 logo 時以「合作夥伴」文字列呈現。
3. **服務總覽** — 讀 `getFeaturedServices(4)`，卡片含 icon／標題／一句話／「了解更多 →」。
4. **數據佐證（Stats）** — `COMPANY.stats` 四欄大數字。
5. **精選案例** — `getFeaturedCaseStudies(3)`，卡片含客戶／成效數據。
6. **服務流程（Process）** — 4 步驟（諮詢 → 提案 → 開發 → 交付維運），靜態內容元件。
7. **客戶證言** — `getTestimonials()` 取前 2–3 筆。
8. **最新洞察** — 保留現有 `getRecentPosts(3)`，標題改「最新洞察」。
9. **結尾 CTA 區（CTA Band）** — 全幅底色區塊 + 主要 CTA，促成聯絡。

**新增元件（`src/components/sections/`）：**
`Hero.astro`、`TrustBar.astro`、`ServicesGrid.astro`、`StatsBand.astro`、`CaseStudyGrid.astro`、`ProcessSteps.astro`、`Testimonials.astro`、`CtaBand.astro`、`ServiceCard.astro`、`CaseStudyCard.astro`、`TestimonialCard.astro`。

**驗收：** 首頁不再有個人第一人稱自介；九個區塊皆渲染；主要 CTA 在首屏可見。

---

### ITEM-5｜服務頁 `/services`（＋單一服務頁）

**優先度：HIGH** ｜ **新增檔案：** `src/pages/services/index.astro`、`src/pages/services/[...slug].astro`

**規格：**
- `index.astro`：頁首價值主張 + 服務卡片清單（`getServices()`）+ 結尾 CTA。
- `[...slug].astro`：單一服務詳述（`features` 列點、適用情境、相關案例、CTA）。沿用 `ProjectLayout` 模式建立 `ServiceLayout.astro`（含 prose 排版）。

**驗收：** 每筆 service 內容產生對應頁面；服務頁含 CTA 導向 `/contact`。

---

### ITEM-6｜案例頁 `/case-studies`（＋單一案例頁）

**優先度：HIGH** ｜ **新增檔案：** `src/pages/case-studies/index.astro`、`src/pages/case-studies/[...slug].astro`、`src/layouts/CaseStudyLayout.astro`

**規格：**
- 列表頁：grid 卡片（客戶／產業／摘要／成效），可依產業或服務篩選（沿用 tag filter 模式）。
- 單一案例頁：挑戰 → 解法 → 成果（`results` 數據）→ 使用的服務 → CTA。
- 沿用現有 `SEO.astro` 與 `heroImage` og:image 機制。

**驗收：** 每筆 caseStudy 產生頁面；成效數據與 CTA 正確顯示。

---

### ITEM-7｜聯絡頁升級為可轉換表單

**優先度：HIGH** ｜ **影響檔案：** `src/pages/contact.astro`，新增表單元件與後端處理

商業站的聯絡頁必須能**收 lead**，不能只放連結。

**規格：**
1. 新增聯絡表單元件 `ContactForm.astro`：姓名、Email、公司（選填）、需求類型（下拉：服務諮詢／報價／合作／其他）、訊息、送出按鈕。含必填驗證與成功／失敗狀態。
2. **表單後端（擇一，預設方案 A）：**
   - **方案 A（推薦，零後端維運）：** 串接 **Web3Forms / Formspree** 等表單服務，`action` 指向其 endpoint，access key 放環境變數。靜態站即可運作，最省事。
   - **方案 B：** Cloudflare Pages Functions（`functions/api/contact.ts`）接收 POST，轉寄 Email（需 Cloudflare 帳號設定，列為後續）。
3. 保留現有 Email／社群連結作為次要聯絡方式。
4. 加入商業聯絡資訊：`COMPANY.location`、`COMPANY.phone`（若有）、回覆時間預期。
5. 防垃圾：honeypot 欄位 + 表單服務內建驗證。

> **環境變數**：表單 access key 經 `.env`／部署平台設定，**不寫入版控**。

**驗收：** 表單可送出並收到測試訊息；驗證與成功狀態正常；無 key 時優雅降級為 Email 連結。

---

### ITEM-8｜關於頁商業化（關於我們）

**優先度：MEDIUM** ｜ **影響檔案：** `src/pages/about.astro`

把「個人 bio／技能／時間軸」改寫為**公司敘事**。

**規格區塊：**
1. **公司故事／使命** — 我們是誰、為何而做、服務哪些客群。
2. **核心能力** — 由「技能 tag」升級為「我們能交付什麼」（技術棧可保留為支撐證據）。
3. **里程碑** — 沿用 timeline 元件，改為公司里程碑。
4. **團隊／創辦人** — 個人介紹保留於此（創辦人區），而非首頁。
5. **價值觀／合作方式** — 3 張卡片（取代「目前在做」）。
6. 結尾 CTA。

**驗收：** 關於頁以公司視角敘述；個人介紹移至「創辦人」區；含 CTA。

---

### ITEM-9｜導覽、頁尾、路由與 `projects` 遷移

**優先度：MEDIUM** ｜ **影響檔案：** `src/components/Nav.astro`、`src/components/Footer.astro`、`src/pages/projects/*`

**規格：**
1. `Nav.astro`：navLinks 改為新 IA；右側新增**主要 CTA 按鈕**（`COMPANY.primaryCta`），桌機與行動選單皆有。
2. `Footer.astro`：分欄頁尾（公司簡介＋社群 / 服務連結 / 資源 / 法務），加入 `COMPANY` 資訊、版權年份、隱私權與條款連結。
3. `projects → case-studies` 遷移：
   - 內容改放 `case-studies`；
   - 在 `public/_redirects`（Cloudflare）加入 `/projects /case-studies 301` 與 `/projects/* /case-studies/:splat 301`；
   - 或保留 `/projects/index.astro` 作為轉址頁。任一即可，避免死連結。

**驗收：** 全站導覽指向新 IA；CTA 按鈕全頁可見；`/projects` 正確導向 `/case-studies`。

---

### ITEM-10｜可重用 CTA 與表單後端介面

**優先度：MEDIUM** ｜ **新增檔案：** `src/components/CtaButton.astro`、`src/components/CtaBand.astro`

**規格：** 統一 CTA 樣式與文案來源（`COMPANY.primaryCta`／`secondaryCta`），各頁結尾共用 `CtaBand`，避免重複硬寫。

**驗收：** 首頁、服務、案例、關於頁結尾皆用同一 `CtaBand`，文案集中於 config。

---

### ITEM-11｜結構化資料：Organization / Service / FAQ

**優先度：MEDIUM** ｜ **影響檔案：** `src/components/SEO.astro` 或新增 `src/components/schema/`

**規格：**
1. 全站輸出 `Organization` JSON-LD（名稱、logo、url、sameAs 社群、contactPoint），取代／補充現有 Person/站點 schema。
2. 服務頁輸出 `Service` schema；案例頁可輸出 `CreativeWork`。
3. 若加入 FAQ（ITEM-13），輸出 `FAQPage` schema。
4. og:image 預設圖（延續 `og-default.png`）改為帶公司品牌。

**驗收：** Rich Results Test 對首頁辨識為 Organization；無 schema 錯誤。

---

### ITEM-12｜法務頁：隱私權政策與服務條款

**優先度：MEDIUM** ｜ **新增檔案：** `src/pages/privacy.astro`、`src/pages/terms.astro`

商業站收集表單資料即需隱私權政策（GDPR／在地法規基本要求）。

**規格：** 以 MDX 或 Astro 靜態頁提供範本內容（蒐集哪些資料、用途、Cookie、聯絡方式、條款）。頁尾連結。內容為範本，需法務最終確認（標註於文件）。

**驗收：** 兩頁可訪問；頁尾有連結；表單頁標示「送出即表示同意隱私權政策」。

---

### ITEM-13｜FAQ 與定價（可選增強）

**優先度：LOW** ｜ **新增檔案：** `src/pages/faq.astro`（＋可選 `/pricing`）

**規格：**
- FAQ：手風琴元件（`<details>`），常見問題（合作流程、報價、時程、維運）。輸出 `FAQPage` schema。
- 定價（可選）：方案卡片（如諮詢 / 專案 / 月費維運）。通用企業站常用「依需求報價」而非固定價，可先以 CTA 取代。

**驗收：** FAQ 可訪問並摺疊；schema 正確。

---

### ITEM-14｜設計系統微調（商業質感）

**優先度：LOW** ｜ **影響檔案：** `tailwind.config.mjs`、`src/styles/global.css`

**規格：**
- 保留現有 accent 藍色系；新增中性強調色與 section 背景變化（交錯淺底）以區隔商業區塊。
- 新增可重用 utility：`.section`（區塊間距）、`.cta-band`（全幅 CTA 底色）、`.eyebrow`（小標籤文字）。
- 字級／間距調整以符合行銷頁節奏（較大留白、清楚層級）。

**驗收：** 視覺呈現專業商業感；深色模式不破版；對比度達 WCAG AA。

---

## 4. 變更總覽

| # | 優先度 | 類型 | 主要產出 |
|---|--------|------|----------|
| ITEM-1 | HIGH | 修改 | `COMPANY` 設定單一來源 |
| ITEM-2 | HIGH | 新增 | services / caseStudies / testimonials 內容模型＋種子內容 |
| ITEM-3 | HIGH | 修改 | `content.ts` 存取與排序方法 |
| ITEM-4 | HIGH | 重寫 | 首頁九大商業區塊＋區塊元件 |
| ITEM-5 | HIGH | 新增 | `/services` 列表＋單頁 |
| ITEM-6 | HIGH | 新增 | `/case-studies` 列表＋單頁 |
| ITEM-7 | HIGH | 新增/修改 | 可送出聯絡表單＋表單後端 |
| ITEM-8 | MEDIUM | 重寫 | 關於我們（公司敘事） |
| ITEM-9 | MEDIUM | 修改 | Nav/Footer/IA＋`projects→case-studies` 導向 |
| ITEM-10 | MEDIUM | 新增 | 可重用 CTA 元件 |
| ITEM-11 | MEDIUM | 修改 | Organization/Service/FAQ schema |
| ITEM-12 | MEDIUM | 新增 | 隱私權／條款 |
| ITEM-13 | LOW | 新增 | FAQ（＋可選定價） |
| ITEM-14 | LOW | 修改 | 設計系統商業化微調 |

**建議實作分期：**
- **Phase 1（站立得起來的商業站）：** ITEM-1, 2, 3, 4, 9 — 設定、內容模型、首頁、導覽。
- **Phase 2（轉換閉環）：** ITEM-5, 6, 7, 10 — 服務、案例、可送出表單、CTA。
- **Phase 3（信任與打磨）：** ITEM-8, 11, 12, 13, 14 — 關於、schema、法務、FAQ、設計。

---

## 5. 不做的事（本次範圍外）

| 項目 | 原因 |
|------|------|
| 多語系（i18n）路由 | 架構性變更，現有 `lang` 僅影響 SEO locale，獨立 PR |
| CMS（如 Sanity/Contentful）整合 | 內容量未到需求，先用檔案型 content collection |
| 電商／金流 | 通用企業形象站非電商，超出定位 |
| 會員／登入系統 | 形象站無需求 |
| 部落格功能改造 | 現有部落格沿用，僅對外改稱「洞察」 |
| 動畫框架（GSAP 等） | 先用 CSS／Tailwind 過場，避免增加依賴 |
| A/B 測試與行銷自動化 | 上線並有流量後再評估 |

---

## 6. 驗收清單（全部完成後逐項檢查）

1. **型別與建置**：`npm run verify`（`astro check` + `astro build`）0 errors。
2. **IA**：導覽含 服務／案例／關於我們／聯絡，且主要 CTA 按鈕全頁可見。
3. **首頁**：九大商業區塊皆渲染；無個人第一人稱自介；首屏可見主要 CTA。
4. **服務**：`/services` 與每筆服務單頁可訪問，含 CTA。
5. **案例**：`/case-studies` 與每筆案例單頁可訪問，成效數據顯示正確。
6. **表單**：聯絡表單可送出、驗證有效、成功／失敗狀態正常；無 key 時降級為 Email。
7. **單一來源**：公司名稱／標語／聯絡方式／CTA 文案皆引用 `COMPANY`，無散落硬寫。
8. **路由相容**：`/projects` 與 `/projects/*` 正確 301 導向 `/case-studies`。
9. **Schema**：首頁辨識為 `Organization`；服務頁輸出 `Service`；無 schema 錯誤。
10. **法務**：隱私權／條款頁可訪問並於頁尾連結；表單註明同意政策。
11. **SEO**：sitemap 含新頁；canonical 一致；og:image 有公司品牌預設圖。
12. **無障礙／RWD**：行動裝置導覽含 CTA；深色模式不破版；對比達 WCAG AA。

---

## 7. 風險與待確認

| 項目 | 說明 | 需決定 |
|------|------|--------|
| 表單後端 | 方案 A（Web3Forms/Formspree）vs 方案 B（Cloudflare Functions） | 預設 A；若要自管則改 B |
| 客戶 logo / 證言 | 社會證明需真實素材，否則先用佔位 | 是否有可公開的客戶／案例 |
| 公司法律名稱與聯絡資訊 | 影響法務頁與 Organization schema | 法人全名、地址、電話 |
| 法務文字 | 隱私權／條款為範本 | 上線前需法務確認 |
| 品牌名稱 | `joeycatai` 維持，或另立工作室名 | 確認對外品牌 |
