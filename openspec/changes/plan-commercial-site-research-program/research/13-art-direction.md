# 研究單元 08：藝術指導、主視覺與影像策略

> Decision ID: `UNIT-08-ART-01`  
> 研究日期：2026-08-15  
> 方法：依 `frontend-design` skill，先固定 subject／audience／page thesis，再比較三個不同方向；本文件不寫網站 code。  
> 狀態：`approved`

## 1. 固定 brief

- **Subject：** 一個把商業決策與可交接 AI 工作流說清楚的一人知識工作室。
- **Audience：** 正在面對一個高成本商業決策、或想把一個重複流程交出去的人；另有明確分隔的橘寶教社群訪客。
- **Page thesis：** 「先把問題說清楚，再把決定與重複工作交得出去。」
- **主視覺規則：** hero 必須展示一個可理解的工作 artifact／邊界，不用抽象 AI 星球、霓虹 gradient 或 stock team photo 代替證據。

## 2. 三個方向

### A. Evidence Desk／證據桌（推薦）

- **Palette：** Ink `#18202A`、Paper `#F4F0E8`、Orange `#E86A2C`、Cobalt `#3159A6`、Marker `#F5C85B`。
- **Typography：** 顯示用 `Noto Serif TC` 或取得授權的繁中 serif；內文用 `IBM Plex Sans TC` 或等寬度的清晰 sans；標籤用同一 sans 的 medium，不另造技術 jargon。
- **Layout wireframe：**

  ```text
  [small evidence label]                         [service / community]
  ┌──────────────────────────────────────────────────────────────┐
  │  先把重要的事做清楚，                                         │
  │  再把重複的事交得出去。                 [orange marginal note] │
  │  [決策校準] [工作流移交]                                      │
  └──────────────────────────────────────────────────────────────┘
       problem card      completion card      next-step card
  ```

- **Signature：** 每一個主要服務都配一張「問題／完成條件／下一步」證據卡；橘貓手寫邊註只指出判斷，不做裝飾。
- **Real assets：** 真實匿名化工作卡、流程草圖、版本註記；沒有權限就用明確標為示意的空白模板。
- **Motion boundary：** 首屏只做一次「卡片被放到桌上」的低幅度進場；`prefers-reduced-motion` 下完全靜止。
- **Template self-critique：** 有意避開 cream + serif + terracotta 的常見 AI 設計；主色是深 ink／cobalt，橘色只標記可行動或證據狀態。
- **Counterexample：** 若內容沒有真正的 artifact，卡片會變成假證據；此方向必須與 `claim-permission` 一起實作。

### B. Nun's Archive／修女橘貓檔案室

- **Palette：** Charcoal `#202020`、Parchment `#E9E1D0`、Persimmon `#F06B3A`、Bottle `#1E4D45`、Lavender `#9C8FB9`。
- **Typography：** 顯示用有古典感但可讀的 `Source Han Serif TC`；內文用 `Noto Sans TC`；檔案編號用等寬字。
- **Layout wireframe：**

  ```text
  [archive tab] [橘寶教] [服務]
  ┌───────────────┬───────────────────────────────────────────────┐
  │ hand-drawn    │  一張桌子，兩種工作                               │
  │ cat / nun     │  [看一個決定] [交接一個流程]                         │
  │ annotation    │  margin note: 先問「誰要使用？」                    │
  └───────────────┴───────────────────────────────────────────────┘
  ```

- **Signature：** 角色邊註與「檔案卡」的互相呼應；適合內容、社群與文章。
- **Real assets：** owner 自有角色圖、手寫掃描或授權插畫；不使用未授權 meme、宗教圖像或兒童素材。
- **Motion boundary：** 檔案抽屜／頁籤切換可有 150ms transition；不做角色常駐跳動。
- **Template self-critique：** 這方向記憶點強，卻很容易把專業服務讀成個人 IP 周邊；因此不作商業 hero 主方向。
- **Counterexample：** 企業訪客若在 5 秒內只看到 mascot，找不到服務差異，立即退回 A 的證據桌結構。

### C. Quiet Practice Room／安靜的共同工作室

- **Palette：** Night `#101923`、Mist `#DCE8E7`、Ultramarine `#3B51B8`、Apricot `#F5A15D`、Cloud `#F7F8F6`。
- **Typography：** 顯示用 `Noto Serif TC`；內文用 `Noto Sans TC`；長文 line-height 與段落節奏是主要性格。
- **Layout wireframe：**

  ```text
                 [一句很短的 thesis]
        ─────────────────────────────────
        這裡處理一個決定，或一個需要交接的工作流。

        [service 01]             [service 02]
        evidence / boundary      operator / recovery
  ```

- **Signature：** 大量精確留白加上「一句話的工作定義」，讓內容本身成為視覺主角。
- **Real assets：** 文字、流程摘錄、可讀的結果頁；不依賴照片。
- **Motion boundary：** 不需要 ambient animation；只保留 focus／expand 等功能性動態。
- **Template self-critique：** 容易落入近黑／單一鮮色的精緻 studio template；必須用繁中長句、具體 evidence card 破除抽象感。
- **Counterexample：** 若訪客認為這只是 blog 或寫作 portfolio，必須補回 A 的 service card 與申請 routing。

## 3. 六項比較與 owner 選擇

| 維度 | A 證據桌 | B 檔案室 | C 共同工作室 |
| --- | --- | --- | --- |
| 服務理解 | 強 | 中 | 中 |
| 品牌記憶 | 中高 | 很高 | 中 |
| 社群延伸 | 中 | 很高 | 中高 |
| 證據／邊界可視化 | 很高 | 中 | 高 |
| 風險控制 | 高 | 中低 | 中 |
| 實作維護 | 中高 | 中 | 高 |

`OWNER-DEC-2026-08-15-ART-A`：採用 **A** 作官方商業站主方向；B 只作橘寶教／內容子世界，C 作語氣與留白原則。下一步 UI tokens 必須從 A 推導，不得三套混搭成新的 template soup。

