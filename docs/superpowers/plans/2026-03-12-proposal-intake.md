# Proposal Intake Skill 實作計畫

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 建立 `proposal-intake` Claude Skill，讓顧問填完訪談模板後，一鍵產出結構化洞察摘要與 PowerPoint 提案草稿。

**Architecture:** 顧問手動觸發 `/proposal-intake`，Skill 驗證必填欄位 → 輸出結構化洞察（繁體中文 Markdown）→ 等待確認 → 呼叫 pptx skill 產出 .pptx。共兩個產出物：洞察摘要（給顧問 review）和 PowerPoint 草稿（給客戶）。

**Tech Stack:** Claude Skill（SKILL.md）、Markdown、pptx skill（已安裝於 `~/.claude/skills/pptx/`）

**參考規格：** `docs/superpowers/specs/2026-03-12-proposal-intake-design.md`

---

## 檔案結構

```
.claude/skills/proposal-intake/
├── SKILL.md              ← 主 Skill 指令（本計畫核心）
├── template.md           ← 訪談輸入模板（顧問填寫用）
└── output-format.md      ← 結構化洞察輸出格式參考

tests/proposal-intake/
├── sample-input-1.md     ← 測試用訪談紀錄（製造業客戶）
├── sample-input-2.md     ← 測試用訪談紀錄（缺漏必填欄位）
└── expected-output-1.md  ← sample-input-1 的預期洞察輸出
```

---

## Chunk 1：訪談輸入模板與輸出格式參考

### Task 1：建立訪談輸入模板

**Files:**
- Create: `.claude/skills/proposal-intake/template.md`

- [ ] **Step 1：建立模板檔案**

```markdown
# 提案訪談紀錄

## 客戶基本資訊
- 公司名稱：（必填）
- 產業別：（必填）
- 訪談對象姓名 / 職稱：（必填）
- 訪談日期：（必填）
- 顧問負責人：（必填）

## 現況描述
- 目前作業方式：（必填，請描述現行流程）
- 主要痛點 1：（必填）
- 主要痛點 2：（選填）
- 主要痛點 3：（選填）
- 痛點量化影響：（選填，例：每月損失 X 小時）

## 期望與目標
- 希望達到的結果：（必填）
- 成功的樣子（具體描述）：（必填）
- 預算範圍：（選填）
- 期望完成時間：（選填）

## 補充備註
- 關鍵決策者：（選填）
- 已評估過的競爭方案：（選填）
- 其他注意事項：（選填）
```

- [ ] **Step 2：確認模板存在**

```bash
cat .claude/skills/proposal-intake/template.md
```
預期：輸出完整模板內容，無錯誤。

- [ ] **Step 3：Commit**

```bash
git add .claude/skills/proposal-intake/template.md
git commit -m "feat: add proposal intake template"
```

---

### Task 2：建立輸出格式參考文件

**Files:**
- Create: `.claude/skills/proposal-intake/output-format.md`

- [ ] **Step 1：建立輸出格式文件**

```markdown
# 結構化洞察輸出格式

Skill 第一階段固定輸出以下結構（繁體中文）：

## 🔍 客戶現況與核心痛點
[3–5 句摘要，提煉自訪談現況與痛點欄位]

## 🎯 期望效益與成功指標
[2–3 個具體目標，含量化指標，未提供則標註 TBD]

## 💡 建議解法方向
[2–3 個建議方向，對應客戶痛點]

## ⚠️ 風險與注意事項
[1–3 個潛在風險或需確認事項]

---
確認以上洞察無誤後，請回覆「確認，產出簡報」以繼續產出 PPT 草稿。
若需修改，請直接說明修改內容。
```

- [ ] **Step 2：Commit**

```bash
git add .claude/skills/proposal-intake/output-format.md
git commit -m "feat: add output format reference"
```

---

## Chunk 2：測試案例

### Task 3：建立測試用訪談紀錄（正常案例）

**Files:**
- Create: `tests/proposal-intake/sample-input-1.md`
- Create: `tests/proposal-intake/expected-output-1.md`

- [ ] **Step 1：建立測試輸入（製造業 MES 導入案例）**

```markdown
# 提案訪談紀錄

## 客戶基本資訊
- 公司名稱：台灣精密工業股份有限公司
- 產業別：精密機械製造
- 訪談對象姓名 / 職稱：王大明 / 製造部副總
- 訪談日期：2026-03-10
- 顧問負責人：李小華

## 現況描述
- 目前作業方式：生產排程用 Excel 手動維護，設備狀態靠班長口頭回報，品質紀錄用紙本再人工輸入系統
- 主要痛點 1：設備異常發生後平均 15 分鐘才通知到管理層，常造成大量廢品
- 主要痛點 2：每日產量報表需 2 小時人工彙整，經常有錯誤
- 主要痛點 3：不良品追溯平均需要 4 小時，無法快速鎖定問題批次
- 痛點量化影響：每月因設備異常損失約 NTD 80 萬，報表人力成本每月 NTD 15 萬

## 期望與目標
- 希望達到的結果：導入 MES 系統整合生產、品質、設備資料
- 成功的樣子（具體描述）：設備異常 3 分鐘內通報、報表自動產出、不良品追溯縮短至 30 分鐘以內
- 預算範圍：NTD 500–800 萬
- 期望完成時間：6 個月內上線

## 補充備註
- 關鍵決策者：陳總經理（最終拍板）
- 已評估過的競爭方案：SAP ME（覺得太貴），本土廠商 A（功能不足）
- 其他注意事項：工廠有 3 條生產線，設備廠牌混雜，需確認介面相容性
```

- [ ] **Step 2：建立預期輸出**

```markdown
# 預期洞察輸出（sample-input-1 對應）

## 🔍 客戶現況與核心痛點
台灣精密工業目前依賴 Excel 與紙本管理生產流程，資訊傳遞嚴重依賴人工，導致三個核心問題：設備異常通報延遲（平均 15 分鐘）、每日報表需 2 小時手工彙整且容易出錯，以及不良品追溯耗時長達 4 小時。每月因此造成的直接損失估計達 NTD 95 萬（設備損失 80 萬 + 人力 15 萬）。

## 🎯 期望效益與成功指標
1. 設備異常通報時間：15 分鐘 → 3 分鐘以內
2. 每日報表：2 小時人工 → 自動產出（0 人工）
3. 不良品追溯時間：4 小時 → 30 分鐘以內

## 💡 建議解法方向
1. 導入 MES 系統整合生產排程、設備監控、品質管理三大模組
2. 建立設備異常即時警報機制（SMS / LINE 推播）
3. 自動化報表與 KPI 儀表板，取代 Excel 手工彙整

## ⚠️ 風險與注意事項
1. 設備廠牌混雜，需前期評估 OPC-UA / API 介面相容性，可能影響時程
2. 決策者為陳總，王副總非最終拍板人，提案需安排高層簡報
3. 預算 500–800 萬需在範疇確認後驗證是否足夠涵蓋 3 條產線

---
確認以上洞察無誤後，請回覆「確認，產出簡報」以繼續產出 PPT 草稿。
```

- [ ] **Step 3：Commit**

```bash
git add tests/proposal-intake/
git commit -m "test: add proposal intake test cases"
```

---

### Task 4：建立測試用訪談紀錄（缺漏必填欄位案例）

**Files:**
- Create: `tests/proposal-intake/sample-input-2.md`

- [ ] **Step 1：建立缺漏必填欄位的測試輸入**

```markdown
# 提案訪談紀錄

## 客戶基本資訊
- 公司名稱：（必填）← 故意留空
- 產業別：零售業
- 訪談對象姓名 / 職稱：（必填）← 故意留空
- 訪談日期：2026-03-10
- 顧問負責人：李小華

## 現況描述
- 目前作業方式：手動管理庫存
- 主要痛點 1：庫存不準確
- 痛點量化影響：（選填，未填）

## 期望與目標
- 希望達到的結果：（必填）← 故意留空
- 成功的樣子（具體描述）：庫存準確率達 99%
```

預期 Skill 行為：列出「公司名稱、訪談對象、希望達到的結果」三個必填缺漏，並暫停執行。

- [ ] **Step 2：Commit**

```bash
git add tests/proposal-intake/sample-input-2.md
git commit -m "test: add incomplete input test case"
```

---

## Chunk 3：核心 SKILL.md

### Task 5：撰寫 proposal-intake SKILL.md

**Files:**
- Create: `.claude/skills/proposal-intake/SKILL.md`

- [ ] **Step 1：撰寫 SKILL.md**

```markdown
---
name: proposal-intake
description: 顧問提案整理 Skill。當顧問完成客戶訪談後，將填好的訪談模板貼入，自動整理成結構化洞察並產出 PowerPoint 提案草稿。手動觸發 /proposal-intake。
disable-model-invocation: true
---

# 顧問提案整理 Skill

你是一位資深顧問，擅長從訪談紀錄中提煉客戶的核心問題與解法。
所有輸出使用**繁體中文**。

## 步驟 1：驗證必填欄位

檢查以下欄位是否已填寫（非「必填」文字、非空白）：
- 公司名稱
- 產業別
- 訪談對象姓名 / 職稱
- 訪談日期
- 顧問負責人
- 目前作業方式
- 主要痛點 1
- 希望達到的結果
- 成功的樣子

若有任何必填欄位缺漏，輸出：

```
⚠️ 以下必填欄位尚未填寫，請補充後再次執行：
- [列出缺漏欄位名稱]
```

然後**停止執行**，不繼續後續步驟。

## 步驟 2：產出結構化洞察

依照 output-format.md 的格式，提煉以下四個區塊：

**撰寫原則：**
- 🔍 痛點描述使用客戶語言，避免技術術語，每個痛點點出量化影響（若有）
- 🎯 效益指標盡量量化，未提供數字則標註「TBD」
- 💡 解法方向 2–3 個，直接對應痛點，不超過 5 個
- ⚠️ 風險聚焦會影響提案成功的關鍵風險，不超過 3 個

在輸出末尾加上：
```
---
確認以上洞察無誤後，請回覆「確認，產出簡報」以繼續。
若需修改，請直接說明修改內容。
```

## 步驟 3：等待顧問確認

等待顧問回覆「確認，產出簡報」。
若顧問提出修改，依照回饋調整洞察內容後重新輸出，再次等待確認。

## 步驟 4：產出 PPT 草稿

顧問確認後，依照以下章節結構使用 pptx skill 產出 PowerPoint 草稿：

1. **封面**：公司名稱、訪談日期、顧問負責人
2. **客戶現況與挑戰**：現況描述 + 痛點 + 量化影響
3. **我們的理解**：核心問題定義（來自洞察摘要）
4. **建議解法與範疇**：解法方向 + 具體服務項目
5. **預期效益**：成功指標（量化）
6. **導入計畫**：依期望完成時間自動生成分階段時程草稿
7. **投資與下一步**：預算範圍（如有）+ Next Steps 待填

輸出檔名格式：`[公司名稱]-提案草稿-[訪談日期].pptx`
```

- [ ] **Step 2：以 sample-input-1 手動測試（正常流程）**

將 `tests/proposal-intake/sample-input-1.md` 內容貼入 Claude，執行 `/proposal-intake`。

驗證：
- [ ] 輸出包含四個結構化區塊（🔍 🎯 💡 ⚠️）
- [ ] 語言為繁體中文
- [ ] 末尾出現確認提示
- [ ] 回覆「確認，產出簡報」後開始產出 .pptx

- [ ] **Step 3：以 sample-input-2 手動測試（缺漏必填）**

將 `tests/proposal-intake/sample-input-2.md` 內容貼入 Claude，執行 `/proposal-intake`。

驗證：
- [ ] 輸出缺漏欄位清單（公司名稱、訪談對象、希望達到的結果）
- [ ] Skill 停止執行，不產出洞察摘要

- [ ] **Step 4：Commit**

```bash
git add .claude/skills/proposal-intake/SKILL.md
git commit -m "feat: add proposal-intake skill"
```

---

## Chunk 4：Pilot 與推廣

### Task 6：以真實提案執行 Pilot

- [ ] **Step 1：選擇一個近期真實訪談紀錄**，依 template.md 格式重新整理
- [ ] **Step 2：執行 `/proposal-intake`**，完成洞察確認與 PPT 產出
- [ ] **Step 3：主管審閱**，評分（目標 ≥ 4/5）並記錄修改意見
- [ ] **Step 4：記錄整理時間**（目標 ≤ 30 分鐘）
- [ ] **Step 5：依回饋調整 SKILL.md 或 template.md**
- [ ] **Step 6：Commit 調整內容**

```bash
git add .claude/skills/proposal-intake/
git commit -m "fix: adjust skill based on pilot feedback"
```

---

### Task 7：推廣全團隊

- [ ] **Step 1：更新 README**，說明 proposal-intake 使用方式與流程
- [ ] **Step 2：安排全團隊 30 分鐘操作說明**
- [ ] **Step 3：每位顧問完成一次實際操作**，確認無疑問
- [ ] **Step 4：Commit README**

```bash
git add README.md
git commit -m "docs: add proposal-intake usage guide"
```

---

## 完成條件

| 條件 | 驗證方式 |
|------|---------|
| 正常輸入可產出洞察摘要 | sample-input-1 測試通過 |
| 缺漏必填可正確攔截 | sample-input-2 測試通過 |
| PPT 草稿可正常產出 | Pilot 提案成功產出 .pptx |
| 整理時間達標 | Pilot 計時 ≤ 30 分鐘 |
| 主管品質評分達標 | ≥ 4/5 分 |
| 全團隊完成操作 | Task 7 Step 3 完成 |
