## Why

Anthropic 的 Claude Startups 官方資格要求公司網域信箱、網站與「正在建構什麼」的簡短說明；審核條款另會考量業務進展及 Claude 整合與使用。現有網站雖已說明顧問服務與 AI 工作流，仍未把營運身分、Claude 在流程中的具體角色、人工覆核邊界與已確認的網域信箱集中說清楚。

## What Changes

- 將公開聯絡信箱改為已確認可收信的 `catsoc@joeycatai.com`。
- 在關於頁新增「正在建構什麼」區塊，說明服務對象、可重跑的顧問工作流與目前仍屬顧問服務的階段。
- 說明 Claude 用於去識別化材料整理、研究與流程原型，重要判斷及對外內容仍由人覆核。
- 以既有內容包、版型與設計 token 實作，不為申請虛構 SaaS、公司登記、募資、客戶成果或成立日期。

## Non-Goals

- 不把文科橘貓改寫成已上線的軟體產品或 AI 新創公司。
- 不公開未核實的法定名稱、登記狀態、成立日期、營收、募資或 API 使用量。
- 不在本次變更新增新路由、表單、分析工具或客戶案例。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `website`: 關於頁需公開可核對的營運定位、正在建構的工作方式、Claude 使用範圍、人工覆核邊界與公司網域聯絡信箱。

## Impact

- Affected specs: `website`
- Affected code: `src/content-packs/solo-business.ts`, `src/pages/about.astro`, related site tests
- External systems: published `www.joeycatai.com` content only; Anthropic application remains out of scope
