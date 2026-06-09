---
title: ShadowStage（皮影戏手柄游戏）
type: entity
tags: [project, shadow-puppet, game, ai-heritage]
created: 2026-06-08
updated: 2026-06-09
sources:
  - ShadowStage/DESIGN.md
  - ShadowStage/design-preview.html
---

# ShadowStage（皮影戏手柄游戏）

**核心作品**：用户 2026 年度"AI+智传非遗"赛事的**主力参赛项目**。

## 一句话定位

一个网页端皮影戏手柄操控格斗小游戏——玩家用游戏手柄的左右摇杆模拟皮影操纵杆，控制武松与 AI 老虎对战。

## 当前状态（2026-06-09 实地盘点）

### 文件清单

```
ShadowStage/
├── DESIGN.md            4951 bytes · 设计系统文档
├── design-preview.html  18727 bytes · **纯视觉预览页**（无 JS）
└── .claude/             项目级 .claude 配置
```

### 实质判定

| 维度 | 状态 | 说明 |
|------|:---:|------|
| 视觉规范 | ✅ 完整 | DESIGN.md 5 项决策 + design-preview.html 可视化 |
| 设计系统 | ✅ 完整 | 色彩 / 字体 / 间距 / 动效 / 组件 全部定义 |
| **可玩代码** | ❌ 0% | design-preview.html **没有任何 `<script>` 块** |
| Canvas / WebGL | ❌ 0% | 无 |
| 手柄事件监听 | ❌ 0% | 无 `gamepad` API 调用，无键盘事件 |
| 游戏循环 | ❌ 0% | 无 `requestAnimationFrame` |
| 战斗逻辑 | ❌ 0% | 无伤害判定、状态机 |
| 老虎 AI | ❌ 0% | 无 |
| LLM 老虎唱腔 | ❌ 0% | 无 |
| 音效 | ❌ 0% | 无 |
| 关卡 / 剧情 | ❌ 0% | 仅 DESIGN.md 提到武松打虎剧目 |

### design-preview.html 内部细节

- 639 行 HTML
- 用 **CSS `@keyframes`** 模拟"灯闪烁 / 杆摇摆 / 关节波 / 屏幕震动"等动效
- 展示分区：
  1. 标题区（ShadowStage + 副标题）
  2. 舞台演示区（幕布 + 武松 + 老虎 + 左右摇杆指示）
  3. 色彩系统色卡
  4. 字体规范展示
  5. 动效示例（hit flash / screen shake / joint wave 等）
  6. UI 组件示例（血条、杆指示、灯光）
- **结论**：这是一个"design system live documentation"页面，**不是游戏**

## 美学

- 方向：传统戏剧化（Traditional Theatrical）
- 主色：暖黄灯光 + 深红幕布 + 黑色剪影
- 字体：站酷高端黑（标题）+ Noto Sans SC（正文）+ JetBrains Mono（数字）
- 详见 [[concepts/shadow-puppet-aesthetic]]

## 操控隐喻

- 摇杆 → 幕后皮影艺人的操纵杆
- 半透明可视化操纵杆锚定画面角落，强化"幕后操控"叙事
- 详见 [[concepts/control-metaphor]]

## 与赛事的关系

ShadowStage 几乎是 [[entities/competition-yangtze-ai-olympic]] 第六届"板块三：AI 智传非遗"主题的**教科书级匹配**：

- 玩家扮演皮影艺人 → 体现"幕后"叙事
- 控制皮影角色武松 → 直接对应非遗文化符号
- 与 AI 老虎对战 → AI 是对手而非工具，制造戏剧张力

是否需要补充 AI 创作元素（如 LLM 驱动老虎的台词、生成式关节点）以加强"AI"评审维度，是 [[active-questions]] 中待确认的问题。

## ⚠️ 当前最大风险

距离 2026-06-20 报名截止还有 **11 天**，但 ShadowStage **还不是游戏**——只有视觉稿。要让这个项目真正能"提交并被评委玩到"，需要从零开始写游戏代码。

可能的快速路径：
1. **最小可玩版本（5-7 天）**：纯 HTML + Canvas 2D + 键盘/手柄事件 + 硬编码老虎行为
2. **LLM 唱腔集成（额外 2-3 天）**：路径 A 实现
3. **视频录制（1 天）**：30 秒钩子 + 2 分钟演示

→ 完整材料清单见 [[decisions/submission-materials]]
