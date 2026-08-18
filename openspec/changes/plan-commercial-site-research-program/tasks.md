## 1. 研究治理與範圍

- [x] 1.1 完成「以兩層 Spectra 變更分開研究與實作」的 provenance／freeze 與開放 coverage map：逐項標出 production、已提交 spec、未提交草稿、知識庫正本、公開權限、已知／未知及所有高／中影響專業的網站因果路徑，使 **Research precedes application implementation** 與 **Discipline coverage remains open and decision-linked** 可觀察成立；以 `git status --short --untracked-files=all`、production route 清冊、source-of-truth 清冊及人工交叉審查確認沒有修改 `src/` 或部署設定。
- [x] 1.2 建立「每個研究單元使用同一份研究契約」及「一次只完成一個共決問題」的 dossier／decision-log schema，使 **Every research unit has a complete contract**、**Decisions are made one at a time** 與 **User and internal evidence respects permission boundaries** 的必填欄位、狀態轉移和去識別規則可被逐筆檢查；用一筆非敏感示例跑完 `observed → inferred → approved／rejected／needs-evidence` 人工 schema review。
- [x] 1.3 完成「skill 與工具依能力邊界配置」清冊，使 **Skills are verified and capability-matched**：逐一驗證 `Search`、browser、`frontend-design`、`imagegen`、Cloudflare 與後續 Git skill 的可用狀態、適用任務、禁止代替的專業、認證／安裝缺口與停機規則；以各 `SKILL.md`、實際工具可見性及清冊逐列核對，未安裝推薦 plugin 保持未安裝。
- [x] 1.4 完成「以內部完整清冊與對話決策介面修正十二單元的過度合併」，使 **Internal work-unit coverage and conversational owner view are distinct**、**Product lines precede the site-role decision** 與 **Cross-cutting assurance begins upstream** 可觀察成立：以 `research/04-owner-readable-work-unit-map.md` 內部列出顧問、社群、研究、品牌、服務、內容、UX、視覺、工程、法遵與營運的問題、`D／R／A／H` 責任、產物、依賴、缺漏及驗收；owner 已核准 `MAP-A`，並要求白話只在對話以一次一題、一個螢幕內可讀的方式呈現，決策與條件記於 `research/05-map-a-decision.md`。用舊十二單元 gap crosswalk、owner 單題決策、對話呈現規則與 `spectra validate plan-commercial-site-research-program` 驗收；`UNIT-02-DEC-01` 仍保持 `needs-evidence`。

## 2. 商業、受眾與市場研究

- [x] 2.1 執行「以依賴順序建立十二個研究單元」的商業目標與網站角色單元：提出網站單一主要任務、current offer／availability、容量、非目標及成功定義的 2–3 個互斥選項，owner 一次只核准本題；以 current business source of truth、反證表、decision record 與 owner 回覆人工驗收。
- [x] 2.2 完成受眾、JTBD 與真實語言單元：分開優先受眾、觸發情境、替代行為、疑慮、所需證據、搜尋／口語詞與不可公開材料，並提供 2–3 個受眾優先方案；以內部第一方證據、至少一項反例、權限審查及 owner 單題決策驗收。
- [x] 2.3 執行「研究使用最低樣本與飽和雙門檻」的市場第一輪，使 **Market research uses floors and saturation** 與 **Research includes source quality and counterevidence**：依 schema 研究至少 8 個直接競品、6 個相鄰服務、5 類替代行為、6 個跨產業標竿及各類至少 2 個不適用案例；以去重樣本表、來源數、存取日期、來源品質、同質化語言與缺口清單驗收。
- [ ] 2.4 針對第一輪缺口、矛盾與弱來源執行獨立第二輪市場研究，只有連續兩輪沒有新增高／中影響決策維度且每項都有反證與網站映射時才標記飽和；以 wave diff、coverage map、反證矩陣及人工飽和審查驗收，否則維持 incomplete。

## 3. 品牌、內容與體驗研究

- [ ] 3.1 完成品牌策略與品牌世界單元：從已核准商業角色、受眾語言與市場差異提出 2–3 個品牌核心／人格／符號來源／信任方式組合，清楚列出文科橘貓、修女橘貓、橘寶教與「摸魚才能快樂」的可用及禁用邊界；以非模板性比較、反例、公開權限與 owner 單題決策驗收。
- [ ] 3.2 完成資訊架構、內容設計與文案單元：以頁面任務而非舊路由提出 2–3 套 sitemap／訊息層級／證據位置／CTA 語言／內容生命週期方案；以五個代表性訪客問題的 content walkthrough、競品語言反查、claim-permission review 與 owner 單題決策驗收。
- [ ] 3.3 完成服務設計、UX 與顧客旅程單元，使 **Design disciplines remain separate**：建立進站前、站內、外部加入／聯絡及後續回應的 end-to-end 任務、成功／放棄／錯誤路徑與測試腳本，不以 UI mockup 代替 UX；以至少五個代表性任務的 dry run、認知負荷／無障礙風險審查及 owner 單題決策驗收。

## 4. 主視覺、UI 與前端研究

- [ ] 4.1 使用 `frontend-design` 完成藝術指導、主視覺與影像策略單元：根據已核准品牌世界與 page thesis 產出至少三個真正不同的 hero／視覺方向，每個方向含 palette、繁中字體角色、layout wireframe、signature、真實資產策略、動態邊界、模板感自評及反例；不得寫網站 code，並以六項比較矩陣與 owner 單題選擇驗收。
- [ ] 4.2 完成 UI 與互動設計系統單元：將核准藝術方向轉成 color／type／grid／spacing／component states／focus／form／motion／responsive tokens 與關鍵頁面高保真範圍，保持與 UX 任務分離；以 320、390、1024、1440 CSS px 規格審查、WCAG 2.2 AA 人工檢核表、狀態完整性與 owner 單題決策驗收。
- [ ] 4.3 完成前端工程與 design-to-code 單元：提出 Astro 元件邊界、typed content／claim data、資產與字型載入、瀏覽器支援、CSS 策略、測試、回退及維護的 2–3 個技術方案，逐項追溯至核准 UX／UI／藝術方向；以 architecture decision record、依賴圖、風險反證、`npm run verify` 基線和 owner 單題決策驗收，不修改 application code。

## 5. Assurance 與實作交接

- [ ] 5.1 完成網站 assurance 單元：為無障礙、SEO／structured data、效能 lab／field 分層、資安、隱私法遵、可靠性、部署回退、最小量測、跨瀏覽器與資源永續建立發佈門檻、證據與阻擋條件；以官方標準來源、正反例、可執行 verification matrix 及 owner 對追蹤／法遵邊界的單題決策驗收。
- [ ] 5.2 執行「研究完成後才建立可實作藍圖」，使 **Research handoff is implementation-ready**：整合核准的網站藍圖、design brief、頁面／元件範圍、decision log、未解風險、release contract 與可獨立驗收的 Spectra change graph，且每個下游 change 追溯上游決策、scope、依賴、驗收與 rollback；以 coverage audit、人工跨學科衝突審查、`spectra analyze plan-commercial-site-research-program --json` 與 `spectra validate plan-commercial-site-research-program` 無 Critical／Warning 驗收。
