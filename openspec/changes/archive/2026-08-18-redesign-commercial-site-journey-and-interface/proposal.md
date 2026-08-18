## Why

目前正式站把服務模型、限制與驗證狀態放在客戶理解之前，首頁像內部規格說明而不是商業入口；同時沿用紙張色、襯線字、橘色粗框與硬陰影，形成模板化且高噪音的介面。這使訪客在看見具體成果、可信依據與本人之前，就必須先理解「決策／工作流」的分類，無法完成一個高品質專業服務網站最基本的辨認、信任與下一步。

## What Changes

- 以「辨認問題 → 理解可得結果 → 看見工作證據 → 選擇服務 → 認識方法與本人 → 採取下一步」重建首頁與跨頁客戶旅程。
- 重新定義主導覽與頁尾資訊架構，使服務、工作證據、觀點內容、關於與聯絡／申請各有清楚角色；內容路由未就緒前不得顯示空入口。
- 以 Pentagram 的作品優先、IDEO 的主張—案例—服務、April Dunford 的個人專家定位與 NN/g 的服務—內容架構作為配置參照，但不複製其視覺。
- 建立專屬於「文科橘貓」的人文判讀 × AI 實作視覺系統，移除目前模板化的紙張／襯線／粗框／硬陰影組合。
- **BREAKING** 移除手動明暗主題切換，讓導覽只承擔找路與行動；品牌色彩改為單一、可控且通過對比檢查的主題。
- 重寫首頁、服務、關於與申請頁的資訊優先序；把適配限制、隱私與驗證邊界放到需要它們的節點，不再壓過價值、證據與成果。
- 為後續案例、文章與資源內容系統定義可插接位置與導覽契約；實際內容模型仍由 `build-maintainable-content-foundation` change 實作。
- 以桌機、平板與手機實際畫面、鍵盤操作、減少動態偏好與關鍵任務檢查作為完成條件，不以 build 成功或無水平溢位代替設計驗收。

## Non-Goals

- 不捏造客戶標誌、推薦引言、營收數字或未獲授權案例。
- 不把品牌做成可愛寵物站、AI 科技霓虹站或仿製任何單一標竿網站。
- 不在本 change 完成完整 CMS、文章搬運、Search Console、進階分析或全站效能／安全強化；這些由既有 parked changes 依新資訊架構調整後承接。

## Capabilities

### New Capabilities

- `commercial-journey`: 規範從首頁辨認、信任、服務評估到申請／聯絡的跨頁旅程、導覽、CTA 與證據位置。
- `brand-interface`: 規範文科橘貓的視覺語言、元件節奏、響應式表現、互動狀態與基本無障礙品質。

### Modified Capabilities

- `website`: 改寫過時的六週旗艦方案與一人公司限定要求，使首頁、服務、關於、申請及共用導覽符合目前兩項購買任務與新客戶旅程。

## Impact

- Affected specs: `commercial-journey`, `brand-interface`, `website`
- Affected code: `src/pages/index.astro`, `src/pages/services.astro`, `src/pages/about.astro`, `src/pages/apply.astro`, `src/components/Nav.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `src/site.config.ts`, `scripts/qa-*.mjs`
- Related changes: `build-maintainable-content-foundation`, `close-accessibility-responsive-gaps`, `establish-minimal-conversion-task-testing`, `harden-seo-performance-security-domain`
