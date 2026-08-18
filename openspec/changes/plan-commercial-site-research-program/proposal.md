## Why

先前的網站變更把商業、內容、UI／UX、主視覺與前端工程直接壓成實作任務，尚未逐項定義研究問題、專業方法、正確 skill、選項與決策門檻，因而可能在沒有共識時就做出畫面。現在必須先建立完整、可逐項討論的研究計畫，研究與決策完成後才有資格另開實作變更。

## What Changes

- **BREAKING**：暫停 `rebuild-evidence-led-commercial-site` 與其他網站改版的程式實作；現有草稿、截圖與 15/15 狀態只作研究輸入，不作已核准設計。
- 建立開放式專業盤點，至少分開商業策略、受眾研究、競品／替代方案、品牌策略、語言與內容、資訊架構、服務設計、UX、互動、UI、藝術指導／主視覺、前端架構、響應式、無障礙、SEO、效能、資安、隱私法遵、部署維運、量測與永續；新發現的高／中影響專業必須納入。
- 在任何產品、網站角色或設計決策前，先建立供研究治理使用的完整工作清冊，分開需要 owner 共決的方向、研究者應自行完成的研究、專業 assurance 與最後交接產物；完整清冊留在內部，owner 在對話中只看到當下一題的白話摘要與選項。
- 先將顧問服務與橘寶教社群視為兩條待核對的不同產品線，分別完成 offer、受眾、生命週期、治理、證據與 availability，再決定兩者關係及官網在渠道生態中的角色；不得再以單一 A／B／C 網站類型取代產品架構。
- 為每個研究項目定義問題、內外部證據、反證、樣本與來源品質、應使用的 skill／工具、skill 缺口、研究產物、選項比較、決策人、通過門檻與失敗處理。
- 將產品組合、顧問服務設計、社群生命週期／治理、sales／intake、UX、UI、主視覺／藝術指導、品牌識別、信任／宣稱、資訊架構、內容治理、前端工程與 assurance 拆成不同研究或稽核，不再以「網站角色」「前端設計」或「法遵」一詞合併。
- 建立逐項共決順序：一次只進行一個決策單元，在對話中以一個螢幕內可讀的白話呈現證據、反證與 2–3 個具體選項，再由使用者確認後寫回 Spectra；不得把完整內部清冊當成 owner 的閱讀作業，未確認不得推進依賴項。
- 研究結束時才產出網站藍圖、設計 brief、頁面與元件範圍、驗收契約及後續可獨立套用的 Spectra 實作變更清單。

## Capabilities

### New Capabilities

- `commercial-site-research-governance`: 規範網站研究的完整性、專業與 skill 配置、證據品質、逐項共決、研究產物與轉入實作的門檻。

### Modified Capabilities

(none)

## Impact

- Affected specs: `commercial-site-research-governance`（新增）
- Affected artifacts: `openspec/changes/plan-commercial-site-research-program/`
- Superseded pending work: parked `rebuild-evidence-led-commercial-site` 在本研究變更完成前不得 apply
- Affected application code: 無；本變更不得修改 `src/`、部署設定或正式網站
