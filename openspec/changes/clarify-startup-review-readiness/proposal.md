## Why

Anthropic 的 Claude Startups 公告允許成立五年內或近兩年募資的新創申請，且不要求 VC 募資；官方條款實際審查完整合規、業務進展、投資／募資、Claude 整合與使用。第一次申請被告知「無法從提供的資料完成驗證」，因此網站必須提高申請主體、營運事實、業務進展及 Claude 使用的可核對性；經營者進一步確認事業於 2025 年 2 月設立。後續檢查又發現，先前文案把尚未證明的 API 原型與完整移交寫得比目前實際顧問工作更突出，且真正營運內容只藏在 `/about` 下方，需改成訪客一進站即可理解的現況敘事。

## What Changes

- 將公開聯絡信箱改為已確認可收信的 `catsoc@joeycatai.com`。
- 在關於頁新增「正在建構什麼」區塊，說明服務對象、可重跑的顧問工作流與目前仍屬顧問服務的階段。
- 說明 Claude 用於去識別化材料整理、研究與流程原型，重要判斷及對外內容仍由人覆核。
- 將首頁與關於頁主敘事改為目前已在做的工作：閱讀真實服務材料、找出決策缺口、檢查假設與反證、定義一個最小驗證；明列商業／服務診斷與 AI 工作流共研兩種現況，並把完整移交標示為仍待驗證，而非既成成果。
- 在可核對資料區直接顯示目前營運內容，使從 `#business-verification` 進站的審查者不需往回捲動才能理解業務。
- 在關於頁新增可核對的營運資料：英文經營者名、台灣營運地、2025 年 2 月設立並開始營運、自行營運且未接受外部募資；不猜測未提供的法定名稱、統一編號或確切核准日。
- 將已驗證的公開證據擴充為十個不同第三方帳號發布的 Threads 主文；為每則提供只限原文可支持的服務活動摘要，並明示這些紀錄不代表量化成效、目前客戶狀態或完整移交。自帳號轉述、同串延伸及推薦回覆保留為內部脈絡，不重複計入十則主證據。
- 補入可直接核對的公開營運紀錄：Buy Me a Coffee 會員頁、LINE 公開社群、外部公開講座公告與 Podcast 訪談；每筆標示查核日與來源邊界，不換算營收、客戶數或成效。
- 在 `llms.txt` 提供一致的營運事實與 Claude 使用摘要，並在 `robots.txt` 明確允許 Anthropic 公開文件列出的三種 Claude 爬蟲存取公開頁面。
- 以既有內容包、版型與設計 token 實作，不為申請虛構 SaaS、法定實體名稱、募資、客戶成果或確切核准日。

## Non-Goals

- 不把文科橘貓改寫成已上線的軟體產品或 AI 新創公司。
- 不把「準備做 Claude API 原型」當作目前核心業務，也不把尚未證明的完整移交、長期獨立重跑或跨客戶產品化寫成既成成果。
- 不把經營者確認的 2025 年 2 月設立月份擴寫成未提供的確切核准日，也不公開未提供的法定名稱、統一編號、營收、API 使用量或產品成果。
- 不把第三方公開貼文改寫成超出原文的客戶案例、逐字推薦引言、量化成效或仍在合作的證明。
- 不在本次變更新增新路由、表單、分析工具，也不代替使用者重送 Claude Startups 申請。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `website`: 關於頁及機器可讀入口需公開一致、可核對且不誤導的營運身分、外部紀錄、Claude 使用範圍、人工覆核邊界與公司網域聯絡信箱。

## Impact

- Affected specs: `website`
- Affected code: `src/content-packs/solo-business.ts`, `src/pages/about.astro`, `src/pages/llms.txt.ts`, `public/robots.txt`, `tests/seo.test.mjs`, `ops/deployments/production.json`
- External systems: published `www.joeycatai.com` content only; Anthropic application文案另行準備並在使用者確認後才會填入，送出仍不在本次網站變更範圍
