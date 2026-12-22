# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

主要访客是来下载软件的人：想拿到某个项目对应自己平台的安装包，并确认版本与文件校验。电脑（Windows）为主，手机能用即可。（用户确认）

次要访客是来读文档的人：使用文档和技术文档的读者。（依据站点内容推断）

## Product Purpose

个人项目站：四个自研小工具（FileLens、清影、FetchDock、GameFixKit）的下载入口与文档。文档分三类：项目介绍、使用文档、技术文档。成功 = 访客在几步内找到并下载正确的安装包，或找到并读懂对应文档。

## Positioning

每个项目都提供从下载、校验、使用到实现的一整套资料，且文档口径严谨：区分已实现能力、验证范围与设计限制，标注资料基线日期。版本、发行页、SHA-256 清单、签名兼容性说明（如清影旧版需卸载重装）都是真实的一手信息。

## Operating Context

- 静态站点：仓库根目录直接发布到 GitHub Pages，无构建步骤、无第三方 JS 依赖。
- 不加载 Web 字体，使用系统无衬线字体栈；内容为简体中文。
- 文档与链接由仓库外的维护脚本校验（`_maintenance/check_site_links.py`、`check_site_render.py`）。

## Capabilities and Constraints

- 16 个 HTML 页面：首页；`projects/` 索引 + 4 篇项目介绍；`docs/` 索引 + 4 篇使用文档；`tech/` 索引 + 4 篇技术文档。
- 公开 URL 必须保持不变：各页面路径，以及首页片段 `#filelens`、`#qingying`、`#fetchdock`、`#gamefixkit`（被站内页面引用）。
- 下载链接指向 GitHub Releases（站点仓库或各项目仓库）。
- 文案、版本号、校验与限制说明视为事实，重新设计只改呈现，不改写内容。
- 首页四个项目全部平铺，下载按钮直接可见，不用切换隐藏。（用户确认）
- 视觉风格整体替换，不沿用现有黑白极简外观。（用户确认）

## Brand Commitments

- 站主标识 `shanhaiguanwu`；项目名固定：FileLens、清影、FetchDock、GameFixKit。
- 无既有品牌规范。

## Evidence on Hand

- 真实版本、发行页链接、SHA-256 清单入口（见各页面）。
- `assets/filelens.webp`（放大镜与印刷页）、`assets/qingying.webp`（灯箱上的胶片）：两张照片素材，目前没有任何页面使用，且只覆盖四个项目中的两个。
- 没有项目界面截图；没有用户评价、下载量等数据，不得编造。

## Product Principles

1. 下载优先：任何页面都能一步回到对应项目的下载。
2. 文档口径不动：内容是事实，重新设计只改呈现。
3. 路径稳定：公开 URL 与首页片段不变。
4. 静态、零构建、零第三方依赖。
5. 电脑优先，手机可用。

## Accessibility & Inclusion

无产品专属标准。保持现有实现的键盘可达、跳转到正文链接、可见焦点、减少动效偏好支持，并保证正文对比度。
