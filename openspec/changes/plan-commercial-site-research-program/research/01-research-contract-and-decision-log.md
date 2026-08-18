# Task 1.2｜Research dossier 與 decision-log contract

- 生效範圍：`plan-commercial-site-research-program` 的所有研究單元
- 使用原則：一次只開一個 `decision_id`；研究者可以推薦，只有 owner 可以核准
- Repository 原則：只保存公開安全摘要與 source ID；私密內容留在原 source，不複製進 change

## 1. 兩條互不混用的狀態軸

### Evidence status

| 狀態 | 定義 | 可以做什麼 | 不可以做什麼 |
|---|---|---|---|
| `observed` | 可由 live surface、原始材料、正式紀錄或可重現檢查直接支持 | 作為選項與反證輸入 | 不能自動推論原因、受眾意圖或最佳方案 |
| `inferred` | 研究者由一個以上 observation 推出的解釋 | 形成可反駁假說與下一步研究 | 不能寫成事實、public claim 或 owner decision |
| `decided` | Owner 已對一個具體問題選擇方向，且 decision record 完整 | 解鎖明列的 downstream research | 不能超出核准問題、日期、條件或 publication gate |

### Decision status

| 狀態 | 觸發條件 | 下游行為 |
|---|---|---|
| `draft` | 問題、證據或選項尚不完整 | 不得向 owner 要求核准 |
| `ready-for-owner` | 必填欄位、反證與 2–3 個互斥選項完整 | 只提出這一個問題 |
| `approved` | Owner 明確選定一個選項或明確文字方向 | 記錄理由、條件、日期與被解鎖單元 |
| `rejected` | Owner 明確排除某個選項 | 保留排除理由，該選項不得換名重提 |
| `needs-evidence` | Owner 否定全部選項、無法選擇，或關鍵來源不足／衝突 | 回到指定研究步驟；不得自行混合選項 |
| `superseded` | 新證據或 owner 新決策明確取代舊決策 | 保留 lineage，不刪除歷史理由 |

`observed`／`inferred`／`decided` 描述一句研究內容的認識地位；`approved`／`rejected`／`needs-evidence` 描述 owner 對決策題的處理結果。兩者不得互相代用。

## 2. Research dossier 必填 schema

| 欄位 | 格式／允許值 | 完成規則 |
|---|---|---|
| `decision_id` | `UNIT-NN-DEC-NN` | 唯一且不重用 |
| `research_unit` | 1–12 | 必須符合 coverage map |
| `question` | 一個可選擇的問句 | 只能改變一個主要決策；不得把品牌、UX、UI 綁成一題 |
| `site_decision_affected` | 具體頁面、旅程、公開主張、視覺或工程決策 | 必須能說明不決定的後果 |
| `dependency_ids` | 已核准的上游 `decision_id` | 缺少上游時保持 `draft` |
| `facts_observed` | `evidence_id + 公開安全摘要` | 每句都能回到 source；不含推論 |
| `inferences` | `inference_id + observation IDs + falsifier` | 每項都要寫什麼證據會推翻 |
| `unknowns` | 可觀察的缺口 | 不得用「需要更多研究」代替具體缺口 |
| `counterevidence` | `evidence_id` 或明確尚缺的反例 | 至少一項可能削弱推薦的材料 |
| `professional_method` | 方法名稱與使用理由 | 說明方法適用與不適用處 |
| `skill_tool` | 名稱、available status、用途、限制 | Skill 不能超出自身說明或冒充專業判斷 |
| `options` | 2–3 個互斥 option IDs | 每個包含適用條件、代價、風險與反例 |
| `recommendation` | 一個 option ID 或 `no-recommendation` | 研究者可以推薦，但 status 仍不是 `approved` |
| `owner_question` | 一句短問句 | 本輪只問這一句 |
| `acceptance_gate` | 可人工或工具驗證的條件 | 必須可判 pass／fail |
| `failure_return` | 回到哪個 evidence／research step | 不得寫成模糊的「再看看」 |
| `publication_gate` | `public`／`anonymized-only`／`internal`／`permission-unknown` | `internal` 與 `permission-unknown` 不得進 public recommendation |
| `decision_status` | decision status enum | 由 owner 回覆與 schema review 更新 |

## 3. Evidence record 必填 schema

| 欄位 | 規則 |
|---|---|
| `evidence_id` | `E-<unit>-<sequence>`，不可重用 |
| `source_id` | 只使用 provenance register 中的 ID；private exact path 不進 repo |
| `source_type` | `live-first-party`、`internal-canonical`、`internal-working`、`official-standard`、`competitor-first-party`、`independent-research`、`user-test`、`tool-output` |
| `observed_at` | ISO date 或 date-time，標示 timezone |
| `observation` | 最小、可核對、去識別化摘要 |
| `quality` | `primary`／`authoritative`／`direct-observation`／`secondary`／`weak-index` |
| `incentive_or_bias` | 誰從這個說法受益、缺少哪一面 |
| `permission` | `public`／`anonymized-only`／`internal`／`unknown` |
| `expiry_or_recheck` | 何時或何種變化後必須重查 |
| `supports`／`weakens` | 對應 inference、option 或 requirement ID |

禁止把 search result snippet、完成 task、漂亮 screenshot、工具分數或第一方行銷宣稱單獨視為 validated conclusion。

## 4. Option contract

每個 option 固定回答六件事：

1. `option_id` 與一句可辨識描述。
2. 它在什麼條件下成立。
3. 它對網站哪些決策有直接影響。
4. Owner／訪客／維護者要付出的代價。
5. 最大風險與一個不適用反例。
6. 若選它，明確拒絕什麼。

選項必須互斥到足以做決策。把 A 與 B 各拿一半組成 C，不算新的互斥選項，除非 C 有獨立原理、代價與驗收。

## 5. Decision record 必填 schema

```yaml
decision_id: UNIT-NN-DEC-NN
question: one decision question
status: approved | needs-evidence | superseded
selected_option: OPTION-ID | null
rejected_options:
  - OPTION-ID
owner_response_summary: public-safe paraphrase
rationale: why this option or why evidence is insufficient
decided_at: YYYY-MM-DD Asia/Taipei
conditions:
  - condition that keeps the decision valid
unlocks:
  - downstream unit or decision id
publication_gate: public | anonymized-only | internal | permission-unknown
supersedes: null | prior-decision-id
return_to: null | exact research step
```

Owner 原話若含私密或敏感材料，只留最小 paraphrase；原文不進 repository。`rejected` 記在 `rejected_options`，整筆決策只有在至少一個選項被核准時才是 `approved`。

## 6. 一次一題的執行順序

1. 檢查上游決策與 publication gate。
2. 收集 observations，分開 inferences、unknowns 與 counterevidence。
3. 建立 2–3 個互斥 options，完成 option contract。
4. 研究者自評來源品質、skill 限制與推薦偏誤。
5. 將證據、反證、選項及單一 owner question 壓在一頁可讀範圍。
6. Owner 回覆後先更新 decision record。
7. 驗證 rejected options、conditions、unlocks 與 return path，才開下一題。

若 owner 只是追問資料，不推定為核准；若 owner 說「都不對」，立即記 `needs-evidence`。

## 7. 非敏感 schema walkthrough

此例只測 schema，不代表網站設計決策。

### Example question

`EXAMPLE-DEC-01`：候選版面中的 `01／02／03` 標記，是否只能用在內容真的有順序時？

### Evidence path

- `observed`：候選版面存在數字標記；其相鄰內容包含流程與非流程兩種關係。
- `inferred`：若非流程內容也使用數字，訪客可能把分類誤讀成步驟。推翻條件是任務測試顯示目標受眾穩定理解為分類，且無順序誤讀。
- `counterevidence`：數字也可能形成品牌識別或快速定位，因此不能只因「看起來裝飾」就直接刪除。

### Mutually exclusive options

| Option | 描述 | 代價／風險 | 反例 |
|---|---|---|---|
| `EX-A` | 所有 recurring 數字標記都移除 | 可能失去有效的 orientation cue | 真實流程需要順序時反而變難讀 |
| `EX-B` | 只在順序、數量或可引用索引具有資訊功能時使用 | 需要逐區塊證明語意 | 純品牌 signature 無法只靠資訊語意解釋 |
| `EX-C` | 將數字固定作為品牌裝飾 | 容易製造順序誤讀與模板感 | 若使用者明確將其視為索引，風險可能較低 |

### State-transition tests

| Owner response | Evidence status | Decision result | Required record |
|---|---|---|---|
| 「選 B，因為裝飾不能假裝有資訊。」 | `observed → inferred → decided` | `approved=EX-B`；`EX-A／EX-C` rejected | 理由、日期、condition、unlocks |
| 「A、B、C 都不對，先測試受眾怎麼讀。」 | 保持 `observed／inferred` | `needs-evidence` | `selected_option=null`、return to task test |
| 「不要再使用 C；其餘證據仍不夠。」 | 保持 `observed／inferred` | `EX-C` rejected；整筆仍 `needs-evidence` | 不得把 A 或 B 自動升格 |

三條 transition 均符合 contract；沒有 owner 回覆時不得填 `decided`。

## 8. Manual schema review

- [x] Evidence status 與 decision status 分開。
- [x] 每一題只能改變一個主要網站決策。
- [x] Dossier 包含 evidence、counterevidence、skill 限制、2–3 options、gate 與 return path。
- [x] Owner response 才能產生 `approved`／`rejected`／`needs-evidence`。
- [x] Private evidence 只保存 source ID 與 public-safe finding。
- [x] 非敏感 walkthrough 已覆蓋 `observed → inferred → decided`、`approved`、`rejected` 與 `needs-evidence`。
