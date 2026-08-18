# 研究單元 09：UI、互動與 responsive system

> Decision ID: `UNIT-09-UI-01`  
> 研究日期：2026-08-15  
> 上游方向：`13-art-direction.md` 的 A「Evidence Desk」  
> 狀態：`approved with manual verification gate`

## 1. Token draft（非 production CSS）

### Color

| Token | 值 | 用途 | 不可用於 |
| --- | --- | --- | --- |
| `ink-900` | `#18202A` | 主要文字、深色區塊 | 不作大面積低對比背景上的小字 |
| `paper-050` | `#F4F0E8` | 主背景、卡片空間 | 不讓整站只有低對比米色 |
| `orange-600` | `#E86A2C` | primary action、證據／選取標記 | 不作所有文字與裝飾 |
| `cobalt-600` | `#3159A6` | secondary action、link、focus companion | 不靠藍色單獨傳遞狀態 |
| `marker-300` | `#F5C85B` | note、warning background | 必須搭配文字與 icon |
| `danger-700` | `#A53B35` | error | 不作品牌 accent |

### Typography／space／shape

| 類別 | 規格 |
| --- | --- |
| 顯示字 | 繁中 serif，`clamp(2.25rem, 5vw, 5.5rem)`；每個 hero 只用一個 display level |
| 內文字 | 繁中 sans，最小 body 16px、長文 line-height 1.7 |
| 標籤 | 12–14px、letter spacing 0.04em；資訊不足時不造 label |
| spacing | 4px base，頁面主要節奏使用 8／16／24／40／64／96px；不以大量圓角卡片切碎內容 |
| grid | mobile 4 columns、tablet 8、desktop 12；content max-width 約 72rem，實作時用測試頁驗證 |
| radius | service card 小半徑 6px；證據紙張可 0–6px；不使用 SaaS 風格的全圓角 pill 作所有 CTA |
| border | `ink` 12–24% opacity hairline；要能在高對比模式辨識 |

## 2. Component states

| 元件 | 必要狀態 | 驗收要點 |
| --- | --- | --- |
| Service card | default、hover、focus-visible、selected、disabled | hover 不可是唯一資訊；selected 有文字／邊框／icon 三重提示 |
| CTA button | default、hover、focus、pressed、disabled、loading、error | 動詞一致；loading 不把按鈕變成無限等待 |
| Form field | empty、filled、focus、invalid、valid、server error | label 永遠可見；錯誤靠欄位附近文字說明；保留已填資料 |
| Evidence item | observed、inferred、decided、permission pending | 顏色以外顯示狀態；permission pending 不得顯示成 proof |
| External platform link | normal、leaving-site notice、unavailable | 明示外部平台、狀態與替代路徑，不假設 BMAC 可付款 |
| Skip／navigation | keyboard focus、mobile open／close、reduced motion | focus 順序與 escape／back 行為可預期 |

## 3. Responsive review matrix

| Viewport | 主要任務 | 需要特別檢查 |
| ---: | --- | --- |
| 320 CSS px | 讀 hero、選一條服務、用鍵盤／觸控送表單 | 不水平溢出；hero 不被裝飾推到 fold 外；button 可觸控；長中文不截斷 |
| 390 CSS px | 讀比較與 boundary | card 不變成一列過長文字；community sibling 不被 footer 吞掉 |
| 1024 CSS px | 桌機前的 service comparison 與表單 | 8-col 版面、focus ring、外部連結提示、圖片／字體載入後不跳位 |
| 1440 CSS px | 完整 evidence-led hierarchy | max-width、行長、留白與首屏主 thesis；不要因大螢幕變成空洞海報 |

## 4. WCAG 2.2 AA 人工 checklist

- [ ] keyboard 可到達所有互動元素，focus-visible 清楚且不被 overflow 裁切。
- [ ] heading hierarchy 與 landmark 能讓 screen reader 讀懂頁面任務。
- [ ] 文字與互動元件對比達到 WCAG 2.2 AA 要求；以實際 token 測，不靠肉眼。
- [ ] 不用顏色單獨傳遞 selected、error、permission 或外部平台狀態。
- [ ] 文字可放大至 200%，內容仍可讀；小寬度不產生不必要的雙向捲動。
- [ ] 表單有可見 label、autocomplete／語意 input、錯誤關聯與送出後結果。
- [ ] 動態效果遵守 `prefers-reduced-motion`；沒有自動播放或無法停止的內容。
- [ ] 圖片、角色與工作 artifact 都有適當替代文字；裝飾圖為空 alt。
- [ ] 外部平台離站、付款、資料流與取消資訊在互動前可讀。

## 5. owner decision 與反例

採用 A tokens 與「evidence item」作為 signature，不製造複雜 design system package。若內容沒有可公開的 evidence，component 必須退回 plain text／boundary，而不是用裝飾卡片補信任。若 320px 或鍵盤測試無法完成五個 UX 任務，UI 方向不得視為已完成。

