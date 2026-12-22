---
name: shanhaiguanwu 个人项目站
description: 四个自研工具（FileLens、清影、FetchDock、GameFixKit）的下载入口与文档站——一本安静的工具书。
colors:
  bg: "#ffffff"
  ink: "#111827"
  ink-2: "#1f2937"
  muted: "#4b5563"
  faint: "#5f6775"
  line: "#e5e7eb"
  line-2: "#d1d5db"
  wash: "#f9fafb"
  hover: "#f3f4f6"
  accent: "#2563eb"
  accent-deep: "#1d4ed8"
  accent-wash: "#eff6ff"
  accent-line: "#bfdbfe"
  code-bg: "#f6f8fa"
  highlight: "#fef08a"
typography:
  page-title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "clamp(1.75rem, 2.6vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  heading-2:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  heading-3:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 650
    lineHeight: 1.45
  small:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.08em"
  mono:
    fontFamily: "'Cascadia Mono', Consolas, 'SF Mono', Menlo, 'PingFang SC', 'Microsoft YaHei UI', monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
  ui:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  section-title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
  project-card-title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.4
  project-title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei UI', sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
rounded:
  micro: "2px"
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
spacing:
  gutter: "clamp(1rem, 3vw, 2.5rem)"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.md}"
    padding: "0.45rem 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.bg}"
  button-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.45rem 1rem"
    height: "2.5rem"
  search-input:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "2.375rem"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "1rem 1.125rem"
  doc-meta-chip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "0.15rem 0.6rem"
  sidebar-link-current:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.625rem"
  note:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.9rem 1.1rem"
  code-copy:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "0 0.65rem"
    height: "1.875rem"
---

# Design System: shanhaiguanwu 个人项目站

## Overview

**Creative North Star: "安静的工具书"**

像一本随时能翻开的工具书：目录清楚、字迹干净、不抢注意力。整站是一座经典文档站——顶栏搜索、左侧目录树、右侧安静的阅读栏，白底墨字，只有一处文档蓝。界面退到内容后面，让读者一眼知道：这里有四个什么软件、该点哪个下载、接下来读哪一篇。

这套系统是用户主动选择的品类标准（对标 Vue / VitePress 文档），不是一套自我表达的风格。层级靠字号、字重、留白和 1px 细线建立；颜色几乎不存在，只有“可以点、正在这里”的地方才出现蓝色。组件都取文档站最普通的形态：描边按钮、描边卡片、树形目录、折叠目录、上下篇翻页。

**Key Characteristics:**
- 白底、墨色正文、细灰线；唯一强调色是文档蓝。
- 系统无衬线字体栈，不加载任何 Web 字体。
- 左侧 16.5rem 目录树是全站地图，右栏 13.5rem 本页目录标出当前位置。
- 8–10px 圆角 + 1px 描边的按钮与卡片；全站只有搜索面板一处投影。
- 桌面三栏，≤1279px 收起右栏本页目录，≤1023px 侧栏变成抽屉。

## Colors

整套配色只有一个色相（蓝），其余都是带一点蓝的灰。页面底色与正文是纯中性，蓝色只做动作与位置。

### Primary

- **文档蓝** (#2563EB)：链接、主下载按钮、当前位置（当前目录项的文字与底色、本页目录当前节的 2px 竖条与文字）。一屏之内只在“能点”和“在这里”两类地方出现。
- **深文档蓝** (#1D4ED8)：主下载按钮悬停时的底色与描边。
- **蓝洗底** (#EFF6FF)：当前目录项的浅蓝底、提示框（文档基线）的底色、搜索框聚焦时的外圈。
- **蓝线** (#BFDBFE)：提示框描边、卡片悬停描边、正文链接下划线。

### Neutral

- **墨色** (#111827)：正文、标题、按钮文字。
- **次墨色** (#1F2937)：侧栏条目文字、按钮悬停描边。
- **灰蓝** (#4B5563)：导语、卡片说明、目录条目文字。
- **浅灰蓝** (#5F6775)：表单占位、元数据、侧栏分组小标题、目录标题。
- **细线** (#E5E7EB)：分隔线、卡片描边、表格行线、侧栏组内线。
- **深一档的线** (#D1D5DB)：次按钮描边、搜索框描边、页码键帽描边。
- **浅底** (#F9FAFB)：表头、事实条底、搜索框底、折叠目录底。
- **悬停底** (#F3F4F6)：侧栏条目、卡片、按钮悬停时的底色。
- **代码底** (#F6F8FA)：行内代码与代码块底色。

### Named Rules

**The One Accent Rule.** 文档蓝只出现在三处：链接、主下载按钮、当前位置。其余界面只用墨色、灰蓝和细线。

**The No-Blue-Stripe Rule.** 提示框与卡片用完整的 1px 描边和浅底，不加左侧粗色条；唯一允许的竖条是“本页目录”里 2px 的当前位置指示。

## Typography

**Display / Body:** 系统无衬线字体栈（Windows 为 Segoe UI + 微软雅黑 UI，macOS 为 SF Pro + 苹方，Android 为 Roboto + Noto Sans CJK）。
**Mono:** Cascadia Mono → Consolas → SF Mono → Menlo（代码、版本号、EXE/ZIP/APK 标签）。

**Character:** 没有字体的“个性”——这是工具书的字：干净的无衬线，拉丁与中文各自落在系统最熟的那一款上。层级几乎全靠字号和字重：700 的标题、650 的半粗小标题与卡片标题、400 的正文。全站不加载 Web 字体（`document.fonts.size === 0`），所以首屏没有字体闪烁，也不存在同词混排两种字形。

### Hierarchy

- **页标题**（700，clamp 1.75rem→2.25rem，1.25 行高，-0.01em）：每页唯一的 h1——“个人项目”“文档中心”“FileLens 技术文档”。
- **导语**（400，1.0625rem，1.7）：标题下的一句话说明，限宽 44rem。
- **章节标题**（700，1.5rem，1.35）：长文 h2，上方 1px 分隔线；技术文档的“1. 版本基线…”编号来自原文，不改写。
- **小节标题**（650，1.1875rem，1.45）：长文 h3。
- **正文**（400，1rem，1.75，16px）：正文栏最宽 50rem；列表项间距 0.4rem。
- **卡片标题**（650，1rem）：文档卡片；项目卡片标题 1.375rem。
- **小字**（0.8125rem）：卡片说明、元数据、目录条目（0.8125rem，1.5）。
- **标签**（700，0.75rem，0.08em 字距）：侧栏分组“总览 / 项目”、目录标题“本页目录”、代码 0.875rem / 1.7。
- **按钮**（600，0.9375rem）：按钮高 2.5rem；按钮内的文件类型标签为等宽 0.75rem、不透明度 1。

### Named Rules

**The Measure Rule.** 正文栏最宽 50rem，标题与导语限宽 44rem；中文正文 16px / 1.75 行高。

## Layout

三栏文档布局：左侧 16.5rem 的固定目录树（`position: fixed`，从顶栏下沿到视口底部，可独立滚动），中间正文栏（最宽 50rem），右侧 13.5rem 的粘性本页目录。顶栏高 3.75rem，吸顶；页内最大宽度 92rem，左右留白 `clamp(1rem, 3vw, 2.5rem)`。

- **首页**：h1 + 导语之后，四个项目各占一块（`section.project`），块与块之间用 1px 细线分隔，每块含：项目名 + 等宽元数据、一句话简介、下载按钮行（主按钮蓝底 + 次按钮 + 文字链接“版本与校验”）、2×2 文档卡片。
- **文档页**：面包屑 → 标题 → 导语 → 元数据标签 / 操作按钮 → 事实条（四格 1px 间隔）→ 正文 → “相关页面与资料”或“继续阅读” → 上一页 / 下一页。
- **断点**：≤1279px 隐藏右栏，出现正文里的 `details.toc-inline`“本页目录”；≤1023px 三栏变单栏，侧栏变左侧抽屉（菜单按钮在顶栏），顶栏导航收起；≤639px 卡片、相关链接、翻页改单列，事实条两列，下载按钮换行。
- **间距节奏**：4px 基数。块内 8–16px，块间 24–40px；长文章节 `padding-top 1.75rem + margin-top 2.5rem`（约 68px）并用 1px 线分隔——标题上方总是比下方更松。
- **可读宽度**：正文段落实测约 40 个汉字一行（780px 栏宽、16px 字）。表格放在 `.table-wrap` 中横向滚动，不撑破页面。

## Elevation & Depth

默认完全平坦：层次靠 1px 描边与浅底（`--wash`），没有任何卡片投影。唯一的例外是顶栏搜索下拉面板——它浮在正文之上，用一处带偏移的柔和投影加 1px 描边与 10px 圆角区分层级。

### Shadow Vocabulary

- **search-panel**（`0 12px 32px rgba(17, 24, 39, 0.12), 0 2px 6px rgba(17, 24, 39, 0.06)`）：只用于 `.search__panel`。

### Named Rules

**The Flat-By-Default Rule.** 边框承担层次；全站只有搜索下拉面板使用投影。

## Shapes

圆角很小、近乎方正：按钮、输入框、提示框、翻页卡片用 8px（`--radius`），文档卡片与搜索面板 10px，目录条目、元数据标签 6px，行内代码与 `/` 键帽 4px。所有按钮与卡片都是 1px 实线描边、无内发光；焦点态是 2px 文档蓝描边、向外偏移 2px。图标统一为 20×20 网格、1.6 描边、圆头圆角的线性 SVG（搜索、菜单、箭头、外链、折叠箭头），由页面顶部的 SVG sprite 提供。

## Components

### 主下载按钮

蓝底白字、8px 圆角、2.5rem 高；文字“下载 + 平台安装程序”，按钮内右侧是等宽的大写文件类型（EXE / ZIP / APK），不透明度 1（白字对比度 5.17:1）。悬停整体换深文档蓝。每个项目块里至少有一个，是页面意图最醒目的落点。

### 次按钮与文字链接

白底、1px `line-2` 描边、墨色 600 字重；悬停描边变 `ink-2`、底色变 `hover`。同一行的“版本与校验”是文档蓝文字链接，不加边框。

### 搜索框

顶栏内、最宽 26rem、高 2.375rem、浅底 `wash`、细描边；左侧线性放大镜，右侧 `/` 键帽（聚焦即隐藏）。聚焦时底色转白、描边变文档蓝、外加 3px 蓝洗底光圈；光标色为文档蓝。面板在桌面贴输入框左侧、最宽 38rem；≤1023px 改为 `position: fixed` 的左右留白通栏，保证在 390px 与 320px 视口内不溢出。结果条目：面包屑（0.75rem 浅灰蓝）→ 标题行（0.9375rem，文档蓝）→ 摘要（0.875rem，灰蓝），命中词用 `highlight` 黄底。

### 文档卡片

首页每个项目下的 2×2 网格（≤639px 单列）：1px `line` 描边、10px 圆角、`padding 1rem 1.125rem`。标题行左侧是名称（1rem / 650），右侧是 16px 箭头；下方 0.875rem 灰蓝说明。整卡可点，悬停描边变 `accent-line`、底色变 `wash`、标题变文档蓝。外链卡片用外链图标代替箭头。

### 侧栏目录树

“总览”四条链接（首页与下载、项目介绍、文档中心、技术文档）之后，是四个 `<details>` 项目组：组名（650）带折叠箭头，展开后缩进 1.05rem、以 1px 竖线串起四个子项（下载与版本、项目介绍、使用文档、技术文档）。条目高 2.125rem、6px 圆角；当前页是蓝洗底 + 文档蓝 650；索引页上对应类型的条目用蓝字表示“这一节”。≤1023px 整棵树变成从左侧滑出的抽屉（0.2s ease），带半透明遮罩，`inert` 住正文，Esc 关闭。

### 本页目录

右栏粘性列表，标题“本页目录”为 0.75rem / 700 / 0.08em 的浅灰蓝小字。列表左侧一条 1px `line`，条目 0.8125rem 灰蓝、左侧 2px 透明边；滚动到某节时该条左侧变 2px 文档蓝并变蓝加粗（`aria-current="location"`）。窄屏用同一个列表放进 `details.toc-inline`。

### 代码块与复制按钮

`.prose pre` 用 `code-bg` 底、1px 描边、8px 圆角，等宽 0.875rem / 1.7。页面加载时脚本把每个代码块包进 `.code-block`（相对定位），在右上角放一枚 0.75rem / 600 的“复制”按钮：白底、1px `line-2` 描边、6px 圆角、高 1.875rem；悬停描边变 `ink-2`。点击后按钮文字变“已复制”（描边与文字变文档蓝，1.8 秒后恢复），旁边的 `role="status"` 隐藏文字段供读屏播报。代码块右侧留 4.25rem 内边距让按钮避开首行；≤639px 时按钮改为独占一行、右对齐放在代码块上方，不盖住可横向滚动的代码。

### 文档信息标签 / 提示框 / 翻页

- **标签**：`ul.doc__meta li`，6px 圆角、1px `line` 描边、0.8125rem / 600 / 灰蓝，13px 左右内边距。
- **提示框**：`aside.note`，“文档基线”用 650 字重开头，蓝洗底、1px `accent-line` 描边、8px 圆角、`padding .9rem 1.1rem`。
- **翻页**：两列等宽（≤639px 单列），每格 1px 描边、8px 圆角、`padding .8rem 1rem`，上面是 0.75rem 的“上一页 / 下一页”，下面是 600 字重的文档蓝标题；下一页右对齐。
- **正文排版**：表格顶部、底部与行间各一条 1px 线、表头浅底；代码块 `code-bg` 底 + 1px 描边 + 8px 圆角；正文链接是文档蓝并带 `accent-line` 下划线，悬停时下划线转实。

## Do's and Don'ts

### Do:
- **Do** 用文档蓝只标链接、主下载按钮和当前位置。
- **Do** 每个项目的下载按钮直接可见，不用切换或折叠隐藏。
- **Do** 正文栏保持 50rem 上限与 16px / 1.75 的阅读节奏。
- **Do** 用整块浅底加 1px 描边做提示框（如“文档基线”）。
- **Do** 状态同时用文字（`aria-current`、标签）表达，不只靠颜色。
- **Do** 每个代码块都带“复制”按钮，点击后显示“已复制”。

### Don't:
- **Don't** 在标题上方加眉题（eyebrow），也不给正文章节加 01、02 编号——编号只留在技术文档自己的“1. …”原文里。
- **Don't** 在卡片或提示框上使用左侧粗色条，2px 的目录当前位置指示除外。
- **Don't** 引入第二个强调色，或把搜索命中的高亮黄挪作装饰。
- **Don't** 使用硬偏移阴影、渐变文字或装饰性模糊。
- **Don't** 加载 Web 字体；字体栈是系统无衬线字体。
