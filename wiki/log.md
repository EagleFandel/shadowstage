# Wiki Log

追加式操作日志。每条记录使用 `## [YYYY-MM-DD] <op> | <title> | <raw-path>` 格式。

## [2026-06-08] init | 当Ai遇见非遗 wiki | n/a
- 创建 `raw/` 与 `wiki/` 目录结构
- 写入 schema / index / overview / active-questions 基线页
- 关联子项目 ShadowStage（皮影戏手柄游戏）的 DESIGN.md 作为已有源材料

## [2026-06-08] ingest | 板块三：AI 智传非遗 赛事页截图 | D:\Pictures\Screenshots\Screenshot 2026-06-08 2225xx-2227xx.png
- 入库 7 张截图 → `raw/.extracted/2026-06-08-competition-screenshots.md`
- 创建 sources 页 [[sources/2026-06-08-板块3-截图]]
- 创建 entity 页 [[entities/competition-yangtze-ai-olympic]]
- 创建 concept 页 [[concepts/板块3-ai-智传非遗]]
- 关键事实：第六届长三角青少年人工智能奥林匹克挑战赛，2026 主题"板块三：AI 智传非遗"，报名窗口 2026-02-01 ~ 2026-06-20

## [2026-06-08] ingest | SilentBridge 上传记录 | D:\Pictures\Screenshots\Screenshot 2026-06-07 2341xx-2354xx.png
- 入库 3 张截图 → `raw/.extracted/2026-06-07-silentbridge-upload.md`
- 创建 sources 页 [[sources/2026-06-07-silentbridge-prior-submission]]
- 关键事实：用户上次提交作品为 SilentBridge（默读之物），技术栈 Python+TensorFlow+PyTorch+Three.js，目标人群听障人士。已上传但未点正式提交。

## [2026-06-08] update | ShadowStage 提升为参赛项目 | ShadowStage/DESIGN.md
- 创建 entity 页 [[entities/shadowstage]]
- 创建 concept 页 [[concepts/shadow-puppet-aesthetic]]、[[concepts/control-metaphor]]
- 创建 decisions 页 [[decisions/track-choice]]、[[decisions/submission-materials]]
- 创建 maps 页 [[maps/competition-journey]]
- 关系确立：ShadowStage 是 2026 板块三的主力参赛项目

## [2026-06-08] update | overview 修正为赛事背景 | n/a
- 用户提示"这是一个赛事参赛文件夹"
- overview 重新定位为「赛事参赛作品 + 子项目」结构
- 增加赛事维度（待补充：名称、主办方、截止日期等已部分确认）

## [2026-06-08] ops | 删除 glm-camp MCP | ~/.claude.json
- 用户要求删除已失败的 glm-camp MCP
- 移除 mcpServers 中的 glm-camp 条目（HTTP 远程 MCP，Authorization token 已一并清除）
- pencil MCP 保留

## [2026-06-09] ops | 加配 Token Plan MCP（understand_image + web_search） | ~/.claude.json
- 新增 MiniMax MCP（minimax-coding-plan-mcp）
- 修复 UV_HTTP_TIMEOUT=600（解决 pywin32 30s 解压超时）
- 添加 MINIMAX_MCP_BASE_PATH=D:\Pictures\Screenshots
- 用户 Token Plan Max 订阅（sk-cp-...oDzk，2026-06-14 到期）支持图像理解 MCP
- 缓存预热完成（42 个依赖包已就位）

## [2026-06-09] research | 板块三 / AI+真实非遗 深度检索 | mcp__MiniMax__web_search
- 用 Token Plan MCP 跑了 14+ 个并行 web_search 调用
- 关键发现：
  - **双层结构**：母赛事 = 第六届长三角 AI 奥赛 / 主题子活动 = 板块三：AI 智传非遗
  - **2025 首届**叫"当 AI 遇见非遗……"，2025-01 启动，2025-12 收官
  - **2025 沿用的组别**（2026 推测沿用）：4 个组别按"非遗门类"划分（**不是**按 AI 技术类型）
    - 手工技艺组 / 声影表演组 / 游艺民俗组 / 自然认知组
  - **声影表演组**含传统戏剧 = 皮影戏完美匹配
  - 母赛事主办: 上海市教委 + 上海市委网信办 + 共青团上海市委
  - 主题子活动 2026 指导单位新增辽宁省、陕西省（2025 只有 4 地）
  - 官方网站: https://ai.secsa.cn/
  - 第五届 AI 奥赛有 3 大育人场景 7 赛道 14 项目
  - 2025 优秀作品已上 2025 WAIC、2025 海峡两岸青年汇

## [2026-06-09] update | wiki 大规模重写反映检索成果 | n/a
- 重写 [[overview]]：双层结构 + 2025 沿用组别 + 时间线
- 大幅扩展 [[entities/competition-yangtze-ai-olympic]]：完整组织架构 + 历届 + 双层
- 新建 [[entities/prior-edition-2025]]：2025 首届完整档案（含 2025 优秀作品）
- 新建 [[entities/prior-work-silentbridge]]：用户上届提交档案
- 大幅扩展 [[concepts/板块3-ai-智传非遗]]：评审维度 + AI 智传三条路径（LLM 唱腔 / 动作学习 / 剧本解读）
- 新建 [[concepts/shadow-puppet-prior-cases]]：10+ 同领域学生项目案例库
- 更新 [[decisions/track-choice]]：选**声影表演组**（已收敛）
- 更新 [[decisions/submission-materials]]：含视频脚本时间线
- 更新 [[maps/competition-journey]]：含历届时间线
- 更新 [[index]]、[[active-questions]]、[[log]]

## [2026-06-09] fix | 全面修正 晒伏 → 板块三 OCR 误读 | n/a
- **用户指出**：原截图里的"板块一/二/三"被我误读为"晒伏一/二/三"
- 根本原因：手机小字截图里"板"和"晒"、"块"和"伏"字形接近，模型视觉识别出错
- 操作：
  - 重命名 `wiki/concepts/ai-heritage-晒伏3.md` → `wiki/concepts/板块3-ai-智传非遗.md`
  - 重命名 `wiki/sources/2026-06-08-competition-晒伏3.md` → `wiki/sources/2026-06-08-板块3-截图.md`
  - 全文 replace_all "晒伏三" → "板块三"（覆盖 11 个文件）
  - 全文 replace_all 旧 wikilink → 新 wikilink（覆盖 [[sources/2026-06-08-competition-晒伏3]] 和 [[concepts/ai-heritage-晒伏3]]）
  - 保留 4 处"OCR 误读修正"元说明（解释错误的来源）
- 错误分级：OCR / 视觉识别层面的低级错误，对未来工作的教训——**模糊手机截图应主动要求用户确认关键术语，不应自行脑补**

## [2026-06-09] 修正 | 回滚"七宝皮影 = 设计决策"的过度推断 | n/a
- **用户反馈**：我把用户最近刷到的一条七宝皮影资讯升级成了设计决策，**这是错的**
- 用户原意：七宝只是资讯，**真正想用**的是中国美院皮影戏数字博物馆（shadow.caa.edu.cn）的素材库
- 操作：回滚以下三处过度推断——
  - [[concepts/visual-evolution]]：删除"采用七宝"对比表，恢复通用风格基线
  - [[concepts/story-structure]]：删除"融入七宝元素"增补
  - [[decisions/video-script]]：删除"上海非遗"增补，素材优先级方案重置
  - [[entities/qibao-shadow-puppet]]：标题加"参考资料 — 非设计决策"标注，关联内容降级为"潜在备选"
- 保留：
  - 数字博物馆爬取（用户明确要）
  - raw 原文存档（信息本身无错）
- 教训：用户分享的资讯 ≠ 设计决策。**下次先问"这是参考资料还是方向决策"再写进 wiki**

