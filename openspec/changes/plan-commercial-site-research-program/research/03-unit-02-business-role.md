# Research Unit 2｜商業目標與網站角色

```yaml
decision_id: UNIT-02-DEC-01
research_unit: 2
question: joeycatAI 官網在未來 90 天唯一最主要的商業工作應該是哪一種
site_decision_affected:
  - site role and primary success definition
  - public offer availability and intake posture
  - evidence hierarchy and primary route
facts_observed:
  - E-02-01
  - E-02-02
  - E-02-03
  - E-02-04
  - E-02-05
  - E-02-06
  - E-02-07
  - E-02-08
  - E-02-09
inferences:
  - I-02-01
  - I-02-02
  - I-02-03
  - I-02-04
  - I-02-05
unknowns:
  - current visitor task distribution
  - public-offer growth capacity and retention
  - owner intent to reopen high-touch capacity
counterevidence:
  - see section 4
professional_method:
  - portfolio and availability fit
  - end-to-end service-role framing
  - mutually exclusive option and counterexample review
skill_tool:
  - Search available for external authoritative and counterevidence retrieval
  - browser not required beyond the live-surface observation already frozen in task 1.1
options:
  - ROLE-A
  - ROLE-B
  - ROLE-C
recommendation: no-recommendation
owner_question: 未來 90 天官網唯一主要工作選 A 高接觸服務獲客 B 官方正本信任分流 還是 C 橘寶教會員成長
acceptance_gate: owner selects one option with its required operating condition or returns needs-evidence
failure_return: return to I-02-01 through I-02-04 and collect only the missing business or capacity evidence
decision_status: needs-evidence
publication_gate: anonymized-only
dependency_ids:
  - TASK-1.1-BASELINE
  - TASK-1.2-CONTRACT
  - TASK-1.3-CAPABILITY-MAP
```

## 本次唯一問題

**joeycatAI 官網在未來 90 天唯一最主要的商業工作，應該是哪一種？**

> 2026-08-15 correction：本題已撤回，不再要求 owner 選 `ROLE-A／B／C`。它把顧問產品、社群產品、行銷目的與網站功能混成同一層；必須先完成 `G-04` 內部完整清冊與對話決策規則、`B-02～05` 兩產品及其關係，才可重寫網站角色題。

本題只決定網站角色；不決定受眾、品牌人格、sitemap、CTA 文案、主視覺、UI 或前端方案。

## 1. 受影響的網站決策

若不先決定本題，首頁會同時想賣服務、賣訂閱、證明專業、解釋品牌與經營內容，導致 current availability、hero、證據層級、CTA 與成功量測互相衝突。核准後將直接約束：

- 官網是否主動收高接觸服務 leads。
- 唯一 active public offer 在全站的優先級。
- 顧問／共作服務應是可申請、候補、邀請制，或只作能力證據。
- 網站成功是「成交」、「正確理解與分流」，或「訂閱加入」。
- 哪些數字不能被當成成功：raw traffic、任何 inquiry、停留時間或漂亮首頁本身。

## 2. Facts observed

| Evidence ID | Source／date／quality | Public-safe observation | Permission | Supports／weakens |
|---|---|---|---|---|
| `E-02-01` | `BIZ-SOT-2026-08-12`；2026-08-12；`primary` | Current portfolio 有一條公開可加入的 recurring offer；高接觸服務已有固定組合，現行營運不支持無條件公開擴客或即買 | `internal`；只用本列抽象結論 | supports `ROLE-B／C`；weakens `ROLE-A` |
| `E-02-02` | `LIVE-WEB-2026-08-13`；2026-08-13；`direct-observation` | Live 官網仍公開呈現兩種合作選項、開放申請與外部表單，和 current internal availability 不一致 | `public` | supports 先選角色並移除 false-open path |
| `E-02-03` | `BIZ-SOT-2026-08-12`；2026-08-12；`primary` | Current acquisition 主要是既有關係、社群、合作與轉介；尚無官網／陌生流量形成完整成交鏈的證據 | `internal`；只用抽象結論 | supports `ROLE-B`；weakens 把 conversion funnel 當既成事實 |
| `E-02-04` | [GOV.UK Understand users and their needs](https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs)；accessed 2026-08-13；`authoritative` | 應先理解使用者要完成的問題，並用研究、原型與資料反覆測試假設，而不是先選 solution | `public` | supports 先定角色再做 design；weakens aesthetic／CTA-first |
| `E-02-05` | [GOV.UK Designing good services](https://www.gov.uk/service-manual/design/introduction-designing-government-services)；accessed 2026-08-13；`authoritative` | 服務需讓人從頭到尾完成任務；即使不符合資格也要有清楚結果，並清楚說明用途、適用性與下一步 | `public` | supports truthful availability、fit 與 no-dead-end；政府情境不可直接決定商業 KPI |
| `E-02-06` | [Google Search Central people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)；accessed 2026-08-13；`authoritative-first-party` | 網站應有 primary purpose／focus、明確 audience、第一手專業與可信來源；不是為搜尋流量大量製造內容 | `public` | supports 單一角色與可信證據；不支持把 SEO 流量本身當商業成功 |
| `E-02-07` | [Hinge Beyond Referrals study](https://rlhb.lexblogplatformthree.com/wp-content/uploads/sites/111/2014/02/HIN-BeyondReferrals-Report-021314-1.pdf)；2014；accessed 2026-08-13；`independent-research-with-vendor-incentive` | 1,028 位專業服務買方樣本中，網站是常見的 provider verification surface；買方平均使用多個管道，而非只看賣方提供的 reference | `public` | supports `ROLE-B`；但資料老、供應商販售網站／品牌服務，不能外推台灣一人公司轉換率 |
| `E-02-08` | `OPERATING-CHOICE-2026-08-12`；2026-08-12；`internal-working-choice` | Owner 最近一次可逆的 90 天 operating choice 是維持限額精品實踐、守住 current portfolio、暫不擴大獲客，也明確排除把 S 改造成只為顧問轉換服務的漏斗 | `internal`；只用本列抽象結論 | strongly supports `ROLE-B`；weakens `ROLE-A／C` |
| `E-02-09` | `PUBLIC-SURFACE-AUDIT-2026-08-12`；2026-08-12；`direct-observation-plus-working-analysis` | Public surfaces 同時存在多個 current 並未開放的交易／申請入口；外部 drift 已形成付款、申請、支援期待與資料責任，不只是文案問題 | `internal` 摘要；surface 本身 public | supports truthful single-role routing；weakens 保持現行 funnel |

## 3. Inferences、unknowns 與 falsifiers

| Inference ID | 推論 | 依據 | 會推翻它的證據 |
|---|---|---|---|
| `I-02-01` | 在沒有明確新增容量時，繼續以高接觸服務申請為主 CTA 會製造 false availability、錯誤 leads 與額外回覆負擔 | `E-02-01／02` | Owner 明確開出可交付名額、準入、回覆 SLA 與 intake capacity，且願意以 qualified starts 驗收 |
| `I-02-02` | 未來 90 天最符合已知營運的網站角色，是「可信的官方正本與 fit／availability 分流」，而不是 cold lead machine | `E-02-01／03／05／07` | Current referral／social visitors 的 task research 顯示他們主要想立即購買同一服務，且該服務確實開放 |
| `I-02-03` | 唯一 active public offer 可以被正確呈現，但不必自動成為全站唯一價值或社群導流漏斗 | `E-02-01／04／06` | Owner 明確決定未來 90 天的第一商業目標就是擴大該 offer，且 onboarding、retention、capacity 與退出已可承接 |
| `I-02-04` | 官網仍有商業價值，即使不直接收 service leads：relationship-led 買方會把它當成理解能力、風險、真實性與是否適合的驗證面 | `E-02-03／07` | 第一方訪談／analytics 顯示轉介者幾乎不看官網，或官網無法影響任何信任／分流決策 |
| `I-02-05` | 依 current authority，選 `ROLE-A` 或 `ROLE-C` 不只是改網站，而是明確 supersede 8/12 的 90 天經營選擇；`ROLE-B` 才是不偷改商業策略的網站角色 | `E-02-08／09` | Owner 在本 decision 明確說要重開高接觸獲客或把 S growth 升為第一商業目標，並接受相應 capacity／relationship 代價 |

仍未知：current visitors 的來源與任務分布、S 的淨留存與新增容量、owner 是否想增加 S、是否準備重開一個 A 名額、錯誤申請的實際量、以及官網對 referral conversion 的增量。這些未知會影響 task 2.2 與 5.1，不妨礙 owner 先選 90 天網站角色；若 owner 認為它們是先決條件，本題轉 `needs-evidence`。

## 4. Counterevidence／反證

1. 「每個商業網站都應該 lead-gen」不是可靠規則。對 current capacity 已滿或邀請制的 practice，更多 application 可能是成本與誤導，而不是成功。
2. 「只有公開可買的 S，所以官網應該只賣 S」也不成立。現有收入與專業實踐不只 S；把顧問／共作全部降成 membership funnel，可能破壞品牌真實性並把社群工具化。
3. 「官網只是品牌名片」太弱。若沒有可驗證的訪客任務、availability 與 next step，它仍會變成漂亮但無法判定成敗的 brochure。
4. Hinge 支持網站作 provider verification，但樣本為 2014、跨多種專業服務且研究者本身販售相關服務；它是方向性反證，不是 joeycatAI 的第一方轉換證據。
5. GOV.UK 強調 user need 與 end-to-end service，但公共服務的 eligibility 與政策責任不同於 founder practice；只能借用 service-design 原理，不能照搬 IA 或 KPI。
6. `OPERATING-CHOICE-2026-08-12` 曾包含「不重做網站」的短期執行建議；current owner goal 已明確 supersede 這個流程限制，要求先研究再完整修正網站。它沒有自動 supersede 同一張卡中的 capacity、限額精品與 S 非漏斗邊界，因此本研究可以重設網站，但不能偷開新商業名額。

## 5. 三個互斥選項

### `ROLE-A`｜高接觸服務獲客站

- **成立條件**：Owner 現在要新增 A／B 類名額，已定準入、容量、回覆與拒絕路徑。
- **網站工作**：讓合適的新客理解服務、通過 fit 並送出申請；S 與 founder brand 為信任輔助。
- **成功定義**：每月「符合準入且可承接的申請 → paid start」；另量錯配率、回覆負荷與交付容量，不以 applications 越多越好。
- **代價／最大風險**：必須真的打開名額與 intake operations；目前 evidence 不支持，最容易再次公開錯誤 availability。
- **不適用反例**：容量未開、主要收入已足夠，或 owner 不想增加高接觸客戶。
- **選它即拒絕**：拒絕把官網主要任務定為 verification 或 S growth。

### `ROLE-B`｜官方正本、信任驗證與正確分流站（研究推薦）

- **成立條件**：未來 90 天以維持 current portfolio、修正 public drift、降低錯配並讓關係／轉介訪客正確理解為主。
- **網站工作**：清楚回答「你是誰、實際做什麼、怎麼工作、證據到哪裡、現在什麼可加入／什麼沒開、我接下來該去哪裡」；唯一 active public offer 可進入，其他服務只在真實狀態下顯示邀請制／額滿／案例證據。
- **成功定義**：代表性訪客能正確說出定位、current availability 與 next step；錯誤 service applications 接近零；正確 route completion 與 referral confidence 可觀察。Raw traffic／停留時間不是主 KPI。
- **代價／最大風險**：不像 funnel 有單一 form conversion 那麼好算；若文案與證據不具體，會退化成自我介紹 brochure。
- **不適用反例**：Owner 已決定近期大量增加服務客戶或把 S 成長置於其他商業目標之上。
- **選它即拒絕**：拒絕公開製造尚未開放的 lead intake，也拒絕把所有品牌／顧問價值都壓成 S sales page。

### `ROLE-C`｜橘寶教會員成長站

- **成立條件**：Owner 明確要在 90 天內增加 S 的合適會員，且 onboarding、付費權益、群體容量、留存與退出可承接。
- **網站工作**：以 S 的適合對象、場域價值、權益、邊界與加入路徑為主；顧問／共作與 founder story 只作信任與世界觀背景。
- **成功定義**：符合期待的新加入、30／60／90 天留存與實際參與品質；不以 join clicks 或 gross member count 單獨驗收。
- **代價／最大風險**：需要補齊 S economics／retention evidence；可能把本來獨立的社群／關係場域工具化，也縮小外界對整體實踐的理解。
- **不適用反例**：Owner 不想增加 S，或 S 的價值不應承擔整個官方品牌與顧問 practice 的入口責任。
- **選它即拒絕**：拒絕以高接觸服務或中立 verification 作網站第一工作。

## 6. Recommendation 與偏誤自評

`recommendation: ROLE-B`

理由不是「品牌站比銷售站高級」，而是它同時解決四個已觀察問題：live 與 current availability 衝突、relationship-led 訪客需要可信驗證、current capacity 不支持無條件 service intake、最近的 90 天 operating choice 又明確不把 S 變成顧問漏斗。它也是唯一不需要先改寫 current business strategy 的選項。若 task 2.2／S evidence 後證明 membership growth 是首要目標，可由 owner 新決策 supersede 為 `ROLE-C`；若正式開出服務容量，可 supersede 為 `ROLE-A`。

研究偏誤：內部證據比 live analytics 完整，可能高估 verification 需求；Hinge 資料老且有 vendor incentive；GOV.UK 不是商業顧問情境。因此推薦只能是 90 天 role hypothesis，不是永久網站定位。

## 7. Owner question 與 acceptance gate

**Owner question：未來 90 天，官網唯一主要工作選 A 高接觸服務獲客、B 官方正本／信任分流，還是 C 橘寶教會員成長？**

Acceptance gate：

- Owner 明確選一個 option，或說三個都不對並指出缺少的證據／第四種原理。
- 選 A 時必須同時確認至少一個真實可開名額；選 C 時必須確認 S growth 是 90 天優先；否則 decision 保持 `needs-evidence`。
- Owner 回覆後先寫 decision record、rejected options、conditions 與 unlocks，再開始 task 2.2。

Failure return：若三案都不對，回到 `I-02-01～04`，只補 owner 指定的 business／capacity evidence，不先做受眾、品牌或 UI。
