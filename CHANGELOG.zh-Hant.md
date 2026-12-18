# Changelog

- 聯絡: gs.lee@konghq.com
- 路徑格式為 **上級選單 > 章節 > 條目**。

---

## 2026.12.18.6b24a134

### 新增

- AI > AI Gateway > 代表功能：智慧路由 — 依工作類型分類 · 以品質×成本選擇模型，不需 Vector DB
- AI > AI Gateway > 示範：智慧路由情境

### 變更

- AI Management > AI Cost Management：預算告警通道支援 Webhook（示範告警仍為 Slack · Email）

## 2026.12.10.6b1aaa19

### 新增

- AI > AI Gateway > 切換方式：新增 kong-harnesses 內容

## 2026.12.09.6b18a335

### 新增

- API > API Gateway > 抗量子加密：新增 TLS 1.3 混合金鑰交換方式
- AI > AI Gateway > AI 成本節省模擬：依產業月支出規模依序套用成本控管，估算月·年節省效果

## 2026.11.27.6b091356

### 新增

- AI > Access Management > Token Vault：示範

### 變更

- AI Gateway > 競品比較：重新加入 Endpoint DLP 作為最後一個分頁
- 基礎設施 > 建議規格 > AI Gateway：統一以層級(S/M/L/XL)為準,組態範例 · Redis 估算隨層級選擇連動

### 刪除

- AI > Access Management > Token Vault：請求流程、憑證類型、設定步驟、選擇基準、活用
- 基礎設施 > 建議規格 > AI Gateway：導入階段基準表(與層級重複的標準)

## 2026.11.23.6b044230

### 新增

- AI > Access Management：概覽、Users、Groups、Identity Providers、Token Vault、Virtual Keys
- API > Identity：概覽、Principals、Authorization servers

### 變更

- AI > Access Management > Token Vault：新增示範畫面(Alice · Bob · MCP · Vault 注入)

- AI > Access Management > Token Vault：移除請求流程 · 憑證類型 · 設定步驟 · 選擇基準 · 活用

- AI Gateway > 競品比較
  - 將 Endpoint DLP 拆成最後一個分頁
  - 在四軸覆蓋範圍圖標示 Endpoint DLP 負責範圍
  - 整併共存 · 互補 · 競爭敘述與結構比較

## 2026.11.21.6b016c03

### 新增

- 基礎設施 > 網路原則：Konnect 所需網路原則說明

### 變更

- AI Management > AI Cost Management：依 Konnect 基準調整儀表板

## 2026.11.13.6af6f847

### 新增

- 資料庫(Library)：（僅韓語）左側欄。白皮書、指南與介紹資料
- AI Gateway 2.0 > 功能變更 · 改進：Rate Limit 日曆視窗與滾動視窗對比
- AI Gateway 2.0 > 發布 · 支援策略：次要版本序列（Rolling·Stable）支援/日落期甘特圖

### 變更

- AI Gateway 2.0 > 功能變更 · 改進 · 遷移：加強 Rate Limit policies[]·partition_by·繫結說明

## 2026.11.11.6af48730

### 新增

- 新增可切換 Kong 介紹、AI Gateway 介紹、API Gateway 介紹的開關：左上
- 新增可區分 Kong Enterprise(EE)、Kong Konnect(SaaS) 內容的開關：左下
- 新增資訊圖示
  - 左下
  - 新版本確認與下載按鈕
- Kong 介紹 > 概覽：將 AI Gateway、API Gateway 快捷入口加入說明面板
- AI Gateway 介紹 > 新增 AI Management

### 變更

- 將上方選單形式改為左側選單形式
- AI Gateway 2.0 > 功能變更 · 改進 > LLM 成本估算：新增 v1·v2 估算與供應商實帳對比圖

## 2026.11.09.6af12729

### 新增

- AI Gateway > 競品比較
  - 新增 Public Cloud
  - 類別覆蓋範圍圖示
- 授權模型 > 價格基準：補充說明

### 變更

- Kong 企業介紹：章節順序調整為概要 → 市場變化 → Kong 平台 → 已驗證可信度 → 客戶案例 → 沿革。將沿革與全球布局拆成獨立章節

## 2026.11.06.6aedbacb

### 新增

- 安全與合規映射 > 科技部 Agentic AI 零信任：補充指南 53 項安全功能的 Kong 覆蓋範圍。Kong 承擔的項目標為對應，其餘所需控制寫入需補充要素

### 變更

- 授權模型 > 價格結構：
  - 將規模配置範例移入價格結構
  - 各計費因子的最小數量以卡片右上角膠囊標籤顯示
- Event Gateway > 策略行為：增加請求規則、記錄轉碼、欄位遮蔽、Backend 認證分頁

### 刪除

- Event Gateway > 示範：刪除互動式示範章節

## 2026.11.03.6ae9ed14

### 新增

- AI Gateway 2.0 > 新功能 > MCP 捆綁與 1.x listener 模式對比
- AI Gateway > AI GW 1.0 & 2.0：背景 · 對稱比較 · 選擇標準 · 2.0 連結
- AI Gateway > 切換方式：依工具條目補充

### 變更

- AI Gateway > 核心功能：外掛用語改為政策與請求流程
- AI Gateway > 競品比較：依標籤頁增加支援項目數量彙總條
- 基礎設施 > 建議規模：依規模選擇標註所需資源

### 刪除

- Agent Gateway > 概覽 > 2.0 Agent 實體說明框

## 2026.11.02.6ae86a09
### 新增
- AI Gateway > 競品比較 > Data Platform（Databricks, Snowflake）
- 語言：繁體中文（`zh-Hant`，臺灣/香港用語）· 簡體為 `zh-Hans`

### 變更

- AI Gateway > 代表性功能概覽
  - PII Sanitizer：評測集對比合併為縱向分組柱狀圖 · 按型別洩漏率 · 整理欄位含義
  - 語義快取 · 護欄 · 路由 · 令牌壓縮 · 熔斷開關 · 虛擬金鑰行為示意圖
  - PII Sanitizer · 令牌壓縮 Docker Hub 映象連結
  - Kong/OpenAI/Mozilla 洩漏率對比

- AI Gateway > 競品比較
  - 將 AI DLP 對比並入 Endpoint AI Security 標籤頁
  - 將 API7 · IBM API Connect 合併為 Legacy APIM 標籤頁
  - 將 FortiAIGate · Netskope · Portkey 合併為 AI Runtime Security 標籤頁

---


## 2026.10.29.9b351b37
### 新增

- AI Gateway > AI Gateway 2.0
- 語言：簡體中文（`zh`，以英文為基準 · 正式書面語校正）
- Agent Gateway > A2A Proxy 適用標準：僅 Service·Route vs ai-a2a-proxy — 判斷 · 優勢 · 行為差異

### 變更

- Agent Gateway > A2A Proxy：流程 SVG · 文案整理
- 側欄下載 · 版本框及變更歷史彈窗文案應用 EN · JA
