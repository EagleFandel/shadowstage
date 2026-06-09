---
title: Wiki Schema & Conventions
type: reference
tags: [meta, conventions]
created: 2026-06-08
updated: 2026-06-08
sources: []
---

# Wiki Schema

本工作区（`D:\Documents\Projects\当Ai遇见非遗`）维护一个本地知识库，用于把研究资料、截图、会议纪要、设计决策等沉淀为可复用的上下文。

## 目录结构

```text
raw/                    # 不可变原始材料（用户上传的截图、笔记、PDF 等）
  .extracted/           # 由 PDF/Office/图片生成的 markdown 缓存（机器可改）
wiki/
|- index.md            # 重要页面目录
|- log.md              # 追加式操作日志
|- schema.md           # 本文件
|- overview.md         # 当前高层综合
|- active-questions.md # 待解决问题
|- maps/               # 主题地图
|- concepts/           # 概念与可复用想法
|- entities/           # 人、公司、项目、工具
|- sources/            # 每个入库资料一页
|- decisions/          # 持久化决策（ADR 风格）
`- queries/            # 值得保存的高价值问答
```

## 页面约定

- 每个持久化页面以 YAML frontmatter 开头
- 1-2 句概要开头，正文以小标题展开
- 跨页引用优先使用 `[[wikilinks]]` 或相对 markdown 链接
- 原始事实保留在 `sources/`，合成性观点放在 `concepts/`、`entities/`、`decisions/`、`maps/`
- 二进制源（图片/PDF）保留原文件，frontmatter 中标注路径，正文链接 `raw/.extracted/` 中的 markdown 缓存

## 重要规则

- 永不修改 `raw/`
- `raw/.extracted/` 是生成缓存，不视为权威
- 新增持久化知识时优先沉淀到 wiki，而非每次重新推导
- 出现纯代码架构问题请走 `opensource-analyzer`，不要塞到 wiki
