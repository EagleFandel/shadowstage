---
title: AIGC 素材集成 checklist
type: decision
tags: [aigc, integration, v0.3, shadow-puppet]
created: 2026-06-09
updated: 2026-06-09
sources:
  - raw/.extracted/2026-06-09-aigc-assets.md
---

# AIGC 素材集成 checklist

> 从 4 幕骨架 v0.2 → 最终 v0.3 必须处理的所有 AIGC 集成问题。

## 集成顺序（按风险排）

### 1. 角色 3D→剪影滤镜（必做）
```css
.puppet-3d {
  filter: contrast(2) brightness(0) saturate(0);
  /* 或更激进：contrast(3) brightness(0) */
}
```
**理由**：AIGC 生成的 9 张角色图都是 3D 摄影风格，皮影游戏需要纯黑剪影。
**测试**：先在 act 4 打虎幕上试，确认虎眼/虎纹细节仍可辨。

### 2. 酒店招牌乱码修复（必做）
```html
<div class="hotel-sign">
  <canvas id="sign-canvas"></canvas>  <!-- AIGC 背景 -->
  <div class="sign-overlay">三碗不过冈</div>  <!-- CSS 书法字 -->
</div>
```
```css
.sign-overlay {
  position: absolute;
  font-family: 'ZCOOL QingKe HuangYou', serif;
  font-size: 48px;
  letter-spacing: 12px;
  color: var(--light-core);
  text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
}
```
**理由**：AIGC 模型对中文字符渲染不可靠，必须**手动叠加**。

### 3. 背景图替换（必做）
```js
// 幕次切换时
const bgMap = {
  1: 'raw/aigc-output/01-hotel/bg-1-pick.png',
  2: 'raw/aigc-output/02-mountain/bg-4-pick.png',
  3: 'raw/aigc-output/03-strawman/bg-3-pick.png',
  4: 'raw/aigc-output/04-tiger/bg-4-pick.png'
};
ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
```
**fallback**：图片加载失败时用 CSS 渐变 + 幕布褶皱（v0.1 默认）。

### 4. BGM 循环拼接（必做）
每段 BGM 9-24s 太短，游戏层做无缝循环：
```js
// 简单版：循环 + 淡出
audio.addEventListener('ended', () => {
  audio.currentTime = 0;
  // 淡出 200ms
  fadeOut(audio, 200).then(() => audio.play());
});
```
**进阶版**：两段 BGM cross-fade（更适合幕次切换的平滑感）。

### 5. 钩子视频插入（明天 0:00 后）
视频脚本 0:03-0:08 段插入 AIGC 钩子视频。
```bash
# 6/10 0:00 后跑
python raw/aigc-output/_gen_video.py
# 提示词去武器化（README 已列）
```

## 顺序

| 步骤 | 时间 | 关键风险 |
|------|------|---------|
| 1. 角色滤镜 | 1h | 失去细节 |
| 2. 招牌叠加 | 0.5h | 字体美感 |
| 3. 背景图集成 | 1h | 图层 z-index |
| 4. BGM 循环 | 0.5h | 切换卡顿 |
| 5. 钩子视频 | 0.5h | 审核再拒 |

总 ~3.5 小时，集中 1 天完成。

## 不在 v0.3 范围（移到 v0.4）

- 完整水墨远景 SVG path
- AI 智传可视化（路径 A+C 老虎 LLM 唱腔）
- 多源 BGM 切换的幕间转场淡入淡出

## 相关条目

- [[raw/.extracted/2026-06-09-aigc-assets]] — AIGC 报告原文
- [[concepts/visual-evolution]] — 视觉规范
- [[decisions/video-script]] — 视频脚本
