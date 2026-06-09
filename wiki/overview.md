---
title: Overview
type: overview
tags: [meta, overview, competition]
created: 2026-06-08
updated: 2026-06-09
sources:
  - ShadowStage/DESIGN.md
  - raw/.extracted/2026-06-08-competition-screenshots.md
---

# Overview

**当 AI 遇见非遗** 是围绕"用 AI 重新讲述中国非物质文化遗产"的**赛事参赛工作区**。当前主力项目是 [[entities/shadowstage]]，目标赛事是 [[entities/competition-yangtze-ai-olympic]] 第六届"板块三：AI 智传非遗"学生主题活动。

## 赛事全貌

赛事是**双层结构**——这一点之前 wiki 写错了：

```text
[第六届长三角青少年人工智能奥林匹克挑战赛]   ← 母赛事（教委级 / 长三角）
  └─ 板块三：AI 智传非遗 学生主题活动        ← 2026 主题子活动
       └─ 当AI遇见非遗……（2025 首届）        ← 同一主题活动系列，2025 已办第一届
```

- **母赛事** = 上海市教委 + 上海市委网信办 + 共青团上海市委 主办，已办 5 届
- **子活动** = 上海市科技艺术教育中心 牵头承办，2025 首办叫"当 AI 遇见非遗……"，2026 续办叫"**板块三：AI 智传非遗**"
- "**板块**"是 2026 主题子活动下的分组（section/track）——板块一/二/三可能并列存在，主题各不相同
- **OCR 误读修正（2026-06-09）**：原截图里的"板块"曾被误读为"晒伏"，已全面修正

→ 详细见 [[entities/competition-yangtze-ai-olympic]] 和 [[concepts/板块3-ai-智传非遗]]

## 关键时间节点

| 日期 | 事件 |
|------|------|
| 2025-01 ~ 2025-12 | 首届"当AI遇见非遗……"主题活动（已结束） |
| 2025-07-28 | 首届作品亮相 2025 世界人工智能大会（WAIC） |
| 2026-02-01 10:00 | 第六届长三角 AI 奥赛 / 板块三 报名开启 |
| **2026-06-20 23:59** | **报名截止**（距今 11 天） |
| 2026-06-14 | Token Plan Max 订阅到期（与赛事无关但影响 MCP 工具） |

## 2025 首届的四大组别（2026 推测沿用）

| 组别 | 涵盖非遗门类 | 与 ShadowStage 关系 |
|------|-------------|---------------------|
| **声影表演组** | 传统音乐、传统舞蹈、**传统戏剧**、曲艺 | 🎯 **皮影戏 = 传统戏剧，完美匹配** |
| 手工技艺组 | 传统美术、传统技艺 | 不直接匹配（ShadowStage 是表演不是制作） |
| 游艺民俗组 | 民间文学、传统体育、民俗 | 不匹配 |
| 自然认知组 | 传统医药、二十四节气 | 不匹配 |

→ 详细见 [[decisions/track-choice]]

## ShadowStage 优势

- ✅ 选取的皮影戏是国家级非遗（Ⅳ-91），多地（北京、湖南、腾冲、云梦、山东）有传承人
- ✅ 武松打虎是经典皮影剧目，文化认知度高
- ✅ 操控隐喻 = 幕后皮影艺人 = "传承人视角"——契合"智传"
- ✅ 已有完整设计系统（DESIGN.md，5 项关键决策）
- ✅ 已有同领域先例（武汉光谷十五小、合肥蚌埠路五小等）——参见 [[concepts/shadow-puppet-prior-cases]]
- ✅ **完整 4 幕剧情游戏**（vs 单一擂台）——酒家→山路→稻草人→打虎
- ✅ **水墨 + 景深 + 皮影戏** 多层视觉风格（vs 单幕布）
- ✅ 计划中 AI 全程参与：念白 + 教学 + 节奏控制 + 对手

## 待补的短板

- ⚠️ AI 元素在 ShadowStage 中需更显化（当前以"游戏 AI 对手"为主，应扩展为"AI 智传"叙事）
- ⚠️ 项目视频尚未启动
- ⚠️ 展板尚未设计
- ⚠️ 团队身份（学生个人 / 学校社团 / 跨校联合）待确认
- ⚠️ 上一届 SilentBridge 上传页残留"华为开发者大赛"文件——历史多赛事重叠

## 相关条目

- [[entities/shadowstage]] — 主力参赛项目
- [[entities/competition-yangtze-ai-olympic]] — 母赛事
- [[entities/prior-edition-2025]] — 2025 首届档案
- [[entities/prior-work-silentbridge]] — 用户上一届提交项目
- [[concepts/板块3-ai-智传非遗]] — 2026 主题拆解
- [[concepts/story-structure]] — 4 幕叙事结构（酒店→山路→稻草人→打虎）
- [[concepts/visual-evolution]] — 水墨 + 景深 + 皮影戏视觉风格
- [[concepts/shadow-puppet-aesthetic]] — 原始 design system
- [[concepts/shadow-puppet-anatomy]] — 皮影部件结构与操控映射
- [[concepts/control-metaphor]] — 操控隐喻理论
- [[concepts/shadow-puppet-prior-cases]] — 同领域先例
- [[decisions/track-choice]] — 选哪个组别
- [[decisions/video-script]] — 视频脚本（含 500 字说明 + 分镜表）
- [[decisions/submission-materials]] — 提交材料清单
- [[maps/competition-journey]] — 关系图 + 时间线
