# Changelog

- 联系: gs.lee@konghq.com
- 路径格式为 **上级菜单 > 章节 > 条目**。

---

## 2026.12.18.6b24a134

### 添加

- AI > AI Gateway > 代表功能：智能路由 — 按任务类型分类 · 以质量×成本选择模型，无需 Vector DB
- AI > AI Gateway > 演示：智能路由场景

### 变更

- AI Management > AI Cost Management：预算告警渠道支持 Webhook（演示告警仍为 Slack · Email）

## 2026.12.10.6b1aaa19

### 添加

- AI > AI Gateway > 切换方式：新增 kong-harnesses 内容

## 2026.12.09.6b18a335

### 添加

- API > API Gateway > 抗量子加密：新增 TLS 1.3 混合密钥交换方式
- AI > AI Gateway > AI 成本节省模拟：按产业月支出规模依次套用成本管控，估算月·年节省效果

## 2026.11.27.6b091356

### 添加

- AI > Access Management > Token Vault：演示

### 变更

- AI Gateway > 竞品比较：重新加入 Endpoint DLP 作为最后一个标签页
- 基础设施 > 建议规格 > AI Gateway：统一以层级(S/M/L/XL)为准,配置示例 · Redis 测算随层级选择联动

### 删除

- AI > Access Management > Token Vault：请求流程、凭证类型、配置步骤、选择标准、活用
- 基础设施 > 建议规格 > AI Gateway：导入阶段基准表(与层级重复的标准)

## 2026.11.23.6b044230

### 添加

- AI > Access Management：概览、Users、Groups、Identity Providers、Token Vault、Virtual Keys
- API > Identity：概览、Principals、Authorization servers

### 变更

- AI > Access Management > Token Vault：新增演示样机(Alice · Bob · MCP · Vault 注入)

- AI > Access Management > Token Vault：移除请求流程 · 凭证类型 · 配置步骤 · 选择标准 · 活用

- AI Gateway > 竞品比较
  - 将 Endpoint DLP 拆成最后一个标签页
  - 在四轴覆盖范围图标示 Endpoint DLP 负责范围
  - 合并共存 · 互补 · 竞争叙述与结构比较

## 2026.11.21.6b016c03

### 添加

- 基础设施 > 网络策略：Konnect 所需网络策略说明

### 变更

- AI Management > AI Cost Management：按 Konnect 标准调整仪表板

## 2026.11.13.6af6f847

### 新增

- 资料库(Library)：（仅韩语）左侧栏。白皮书、指南与介绍资料
- AI Gateway 2.0 > 功能变更 · 改进：Rate Limit 日历窗口与滚动窗口对比
- AI Gateway 2.0 > 发布 · 支持策略：次要版本序列（Rolling·Stable）支持/日落期甘特图

### 变更

- AI Gateway 2.0 > 功能变更 · 改进 · 迁移：加强 Rate Limit policies[]·partition_by·绑定说明

## 2026.11.11.6af48730

### 新增

- 新增可切换 Kong 介绍、AI Gateway 介绍、API Gateway 介绍的开关：左上
- 新增可区分 Kong Enterprise(EE)、Kong Konnect(SaaS) 内容的开关：左下
- 新增信息图标
  - 左下
  - 新版本确认与下载按钮
- Kong 介绍 > 概览：将 AI Gateway、API Gateway 快捷入口加入说明面板
- AI Gateway 介绍 > 新增 AI Management

### 变更

- 将上方菜单形式改为左侧菜单形式
- AI Gateway 2.0 > 功能变更 · 改进 > LLM 成本估算：新增 v1·v2 估算与供应商实账对比图

## 2026.11.09.6af12729

### 新增

- AI Gateway > 竞品对比
  - 新增 Public Cloud
  - 类别覆盖范围图示
- 许可模型 > 价格基准：补充说明

### 变更

- Kong 企业介绍：章节顺序调整为概要 → 市场变化 → Kong 平台 → 已验证可信度 → 客户案例 → 沿革。将沿革与全球布局拆成独立章节

## 2026.11.06.6aedbacb

### 新增

- 安全与合规映射 > 科技部 Agentic AI 零信任：补充指南 53 项安全功能的 Kong 覆盖范围。Kong 承担的项目标为对应，其余所需控制写入需补充要素

### 变更

- 许可模型 > 价格结构：
  - 将规模配置示例移入价格结构
  - 各计费因子的最小数量以卡片右上角胶囊标签显示
- Event Gateway > 策略行为：增加请求规则、记录转码、字段遮蔽、Backend 认证标签页

### 删除

- Event Gateway > 演示：删除交互式演示章节

## 2026.11.03.6ae9ed14

### 新增

- AI Gateway 2.0 > 新功能 > MCP 捆绑与 1.x listener 模式对比
- AI Gateway > AI GW 1.0 & 2.0：背景 · 对称比较 · 选择标准 · 2.0 链接
- AI Gateway > 切换方式：按工具条目补充

### 变更

- AI Gateway > 核心功能：插件用语改为策略与请求流程
- AI Gateway > 竞品比较：按标签页增加支持项数量汇总条
- 基础设施 > 推荐规模：按规模选择标注所需资源

### 删除

- Agent Gateway > 概览 > 2.0 Agent 实体说明框

## 2026.11.02.6ae86a09
### 新增
- AI Gateway > 竞品比较 > Data Platform（Databricks, Snowflake）
- 语言：繁体中文（`zh-Hant`，台湾/香港用语）· 简体为 `zh-Hans`

### 变更

- AI Gateway > 代表性功能概览
  - PII Sanitizer：评测集对比合并为纵向分组柱状图 · 按类型泄漏率 · 整理字段含义
  - 语义缓存 · 护栏 · 路由 · 令牌压缩 · 熔断开关 · 虚拟密钥行为示意图
  - PII Sanitizer · 令牌压缩 Docker Hub 镜像链接
  - Kong/OpenAI/Mozilla 泄漏率对比

- AI Gateway > 竞品比较
  - 将 AI DLP 对比并入 Endpoint AI Security 标签页
  - 将 API7 · IBM API Connect 合并为 Legacy APIM 标签页
  - 将 FortiAIGate · Netskope · Portkey 合并为 AI Runtime Security 标签页

---


## 2026.10.29.9b351b37
### 新增

- AI Gateway > AI Gateway 2.0
- 语言：简体中文（`zh`，以英文为基准 · 正式书面语校正）
- Agent Gateway > A2A Proxy 适用标准：仅 Service·Route vs ai-a2a-proxy — 判断 · 优势 · 行为差异

### 变更

- Agent Gateway > A2A Proxy：流程 SVG · 文案整理
- 侧栏下载 · 版本框及变更历史弹窗文案应用 EN · JA
