# 2026-06-09 AIGC 素材生成报告（子代理 C 输出）

> 由 6/9 子代理 C 完成。共 4 段 BGM + 12 幕背景 + 9 角色概念图 + README。
> 钩子视频 0 段（token 配额 3/3 用完，等 6/10 重置）。

## 完成清单

### 4 幕背景（每幕 4 候选 → 选 1 张）
| 幕 | 文件 | 选片 | 提示词关键词 |
|----|------|------|-------------|
| 01 酒店 | 01-hotel/bg-1.png ~ bg-4.png | **bg-1** | 暖橙深棕、油灯、桌凳剪影、招牌（乱码待补）|
| 02 山路 | 02-mountain/bg-1.png ~ bg-4.png | **bg-4** | 飞白 + 暖橙灯笼 + 中央步道，景深优 |
| 03 稻草人 | 03-strawman/bg-1.png ~ bg-4.png | **bg-3** | 稻草人清晰 + 中性暖灰 + 顶部 HUD 留白 |
| 04 打虎 | 04-tiger/bg-1.png ~ bg-4.png | **bg-4** | 左侧大片留白 + 右侧虎剪影 + 斜金光 |

### 9 角色概念图
| 角色 | 文件 | 选片 | 备注 |
|------|------|------|------|
| 武松 | characters/wusong-1..3.png | **wusong-1** | 黑剪影 + 举棒姿态 |
| 老虎 | characters/tiger-1..3.png | **tiger-2** | 侧面跃扑 + 黄黑条纹 |
| 稻草人 | characters/strawman-1..3.png | **strawman-1** | 草帽 + 草身 + 布衣 4 件齐全 |

### 4 段 BGM
- bgm/act1.mp3 — 古筝 + 琵琶，酒店氛围
- bgm/act2.mp3 — 笛 + 流水，山路
- bgm/act3.mp3 — 简单鼓点，稻草人
- bgm/act4.mp3 — 急鼓 + 京剧打击乐，打虎

## 已知问题（必须处理）

### 1. 招牌乱码
酒店 bg-1 / bg-2 的"三碗不过冈"生成出来是 `宇戒空黄` / `興筝` 等乱码（模型对中文字符识别不准）。
**集成方案**：CSS/canvas 叠加正确书法字层，覆盖在背景上。

### 2. 角色偏 3D 摄影
所有角色生成出来偏向 3D 摄影风格，**不是**皮影剪影。
**集成方案**：CSS `filter: contrast(2) brightness(0)` 转为纯黑剪影。

### 3. BGM 时长偏短
实际生成 9-24s 而非 60s 循环。
**集成方案**：游戏层做 fade-in/out 拼接循环。

### 4. 钩子视频 0 段
- minimax 视频模型按提交计费，配额 3/3 用完（被内容审核拒绝也消耗）
- 2026-06-10T00:00:00+08:00 重置
- 子代理已写 `_gen_video.py` 异步任务轮询脚本

## 明日钩子视频重试清单

子代理 README 列出的去武器化提示词（"raising his stick" → "raised arm" 等）：
- `bgm/hook-v1.mp4` —— "Cinematic Chinese shadow puppetry scene, raised arm pose, golden stage light, dramatic, traditional aesthetic" 6s
- `bgm/hook-v2.mp4` —— "Chinese shadow puppet tiger prowling on stage, threatening pose, dramatic red curtain, traditional puppetry animation" 6s

## 新写工具脚本

- `_gen_video.py` —— 异步任务轮询 + 文件下载
- `_gen_audio.py` —— 音乐 API（model 默认 `music-1.5`，**不是** `music-01`）
- `_gen.py` —— 早先的图像生成

## 集成 checklist（v0.2 → v0.3 时）

- [ ] 用 AIGC 背景替换 placeholder 渐变（4 幕各 1 张）
- [ ] CSS 叠加"三碗不过冈"正确书法字到酒店幕
- [ ] 角色应用 `filter: contrast(2) brightness(0)` 转黑剪影
- [ ] BGM 替换为 AIGC 4 段，每幕独立
- [ ] BGM 短时长的循环逻辑（fade-in/out 拼接）
- [ ] 钩子视频（明天 0:00 后）插入视频脚本 0:03-0:08
- [ ] 标注 AIGC 素材来源（README 路径）

## 相关条目

- [[decisions/video-script]] — 视频钩子 0:03-0:08 用 AIGC 视频
- [[concepts/story-structure]] — 4 幕需要这些素材
- [[concepts/visual-evolution]] — 视觉规范
