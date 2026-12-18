# liyang.me-web

Leon Li（李扬）的个人品牌站静态源码与部署产物仓库：系统架构师、具身智能 OS、DORA 社区技术负责人。

- 线上站点：<https://liyang.me/>
- 英文镜像：<https://liyang.me/en/>
- 站点类型：纯静态 HTML / CSS / JavaScript
- 站点语言：简体中文（默认）+ English
- 线上部署：GitHub Pages（通过 `.github/workflows/pages.yml` 自动发布 `dist/` 目录，源站域名 `github-pages-origin.liyang.me`）+ 阿里云 ESA 边缘加速（主域名 `liyang.me`）

页面由 HTML 直接维护，样式与脚本各有一份可读源码和一份压缩产物；`dist/` 是唯一用于线上发布的部署目录。

---

## 1. 项目定位

站点用于集中呈现 Leon Li（李扬）的职业身份、技术方向、公开活动与合作入口。

核心信息：

- 系统架构师，专注具身智能操作系统
- DORA 社区技术负责人 / 核心开发者
- 清华大学操作系统实验室 DORA 研发
- 苏州幻果软件有限公司创始人
- LoopFun 具身智能开源社区发起人
- 华为 CANN 核心开发者、M-Robots PMC 委员、OpenLoong 中间件 SIG 核心成员
- GSoC / OSPP 导师，GOSIM / Community Over Code Asia / COSCon 等会议讲者

站点不公开私人邮箱，联系入口是联系表单和企业微信二维码。

---

## 2. 目录结构

```text
liyang.me-web/
├── .github/workflows/pages.yml # GitHub Pages 自动部署（仅发布 dist/）
├── index.html                  # 中文首页
├── about.html                  # 关于
├── experience.html             # 工作经历
├── activities.html             # 活动时间线
├── build.html                  # 共建项目
├── works.html                  # 作品 / 开源项目 / 书 / 课程
├── speaker.html                # 演讲与媒体
├── contact.html                # 联系
├── privacy.html                # 隐私说明
├── 404.html                    # 404 页面（中文）
├── en/                         # 英文镜像页面
├── assets/
│   ├── styles.css              # 可读样式源码
│   ├── styles.min.css          # 线上使用的压缩样式
│   ├── app.js                  # 可读脚本源码
│   ├── app.min.js              # 线上使用的压缩脚本
│   └── img/                    # 图片、二维码、favicon、OG 封面
├── dist/                       # 压缩后的部署产物（含 CNAME 与 .nojekyll）
├── robots.txt
├── sitemap.xml
├── llms.txt                    # 面向 LLM / AI Agent 的站点索引
├── llms-full.txt               # 全站中英正文的纯文本版本
└── README.md                   # 本文件，不进入 dist
```

`dist/` 是**唯一用于部署的压缩产物**，始终保留压缩形态，不在这里做格式化。可读的源码在站点根目录、`en/`、`assets/` 中。

---

## 3. 页面与路由

| 中文 | English | 内容 |
|---|---|---|
| `/` | `/en/` | 首页：身份、当前角色、经历、活动、共建、作品、联系入口 |
| `/about.html` | `/en/about.html` | 个人介绍、技术路线与工作方式 |
| `/experience.html` | `/en/experience.html` | 工作经历 |
| `/activities.html` | `/en/activities.html` | 2018—2026 年活动时间线 |
| `/build.html` | `/en/build.html` | DORA、星闪 AIEP、M-Robots、OpenLoong 等共建 |
| `/works.html` | `/en/works.html` | 书、课程与开源项目 |
| `/speaker.html` | `/en/speaker.html` | 演讲方向、现场记录、邀请方式 |
| `/contact.html` | `/en/contact.html` | 联系方式、表单、企业微信 |
| `/privacy.html` | `/en/privacy.html` | 表单与统计的数据处理说明 |

- 中文页面使用 `lang="zh-CN"`，英文页面使用 `lang="en"`。
- 每个页面都有 canonical 与 hreflang（`zh-CN`、`en`、`x-default`）。
- 404 页使用绝对路径，因此在任意路径下都能加载样式与脚本。
- 中英文页面不是逐字互译，但事实信息应保持一致。

---

## 4. 视觉与交互

### 4.1 设计系统

颜色与尺寸集中在 `assets/styles.css` 的 CSS 变量中：

- 深色背景：`#0C1112`
- 浅色背景：`#EDF1F0`
- 主强调色（朱红）：`#FF6B35`
- 辅助强调色（青绿）：`#37D3C0`
- 正文最大宽度：`1240px`
- 头部高度：`72px`

字体全部使用系统字体栈，不下载 Web Font：

- 显示字体：Noto Serif SC / Songti SC / 宋体
- 正文字体：Noto Sans SC / PingFang SC / 微软雅黑
- 等宽字体：JetBrains Mono / SFMono / Menlo

响应式断点主要位于 `1100px`、`960px`、`900px`、`520px`。

### 4.2 主题

- 默认深色；可通过页面上的主题按钮切换浅色。
- 用户选择保存在 `localStorage` 的 `echoli-theme`。
- 支持 `?theme=light` / `?theme=dark` 临时覆盖。
- 每个页面 `<head>` 内有一段内联脚本，在样式加载前应用主题，避免首屏闪烁。
- 主题切换会同步更新 `<meta name="theme-color">`。
- 不根据操作系统主题自动切换，保持手动选择。

### 4.3 语言切换

- 手动切换，不做浏览器语言自动跳转。
- 桌面端是下拉菜单，移动端集成在全屏菜单中。
- 语言菜单支持方向键、Home / End、Escape 和焦点回收。
- 切换语言只改变页面路径，不写入语言偏好。

### 4.4 移动端菜单

- 使用原生 `<details>` / `<summary>` 结构 + JavaScript 增强。
- 打开后为全屏面板，锁定页面滚动。
- 主内容和页脚设置为 `inert`，避免焦点落到背景。
- 有焦点陷阱、Esc 关闭、关闭后焦点回到触发按钮。

### 4.5 动效与无障碍

- 首页角色跑马灯在 `prefers-reduced-motion: reduce` 下停止。
- 全站提供 skip link、`:focus-visible` 样式、表单状态 `aria-live`。
- 图片均有 `alt`；装饰性图标使用 `aria-hidden="true"`。
- 表单状态、错误提示和按钮禁用状态均有可访问性处理。

---

## 5. 联系表单与 API

表单出现在中文首页、中文联系页、英文首页、英文联系页，共 4 处。

- 接口：`POST https://api.liyang.me/api/contact`
- 后端：独立仓库维护的网站 API 服务（Rust + Axum + SQLite，部署于 `https://api.liyang.me`）
- 请求格式：浏览器提交 `multipart/form-data`；后端同时支持 `application/x-www-form-urlencoded` 与 `application/json`

字段：

| 字段 | 必填 | 限制 / 说明 |
|---|---|---|
| `name` | 是 | ≤ 80 字符 |
| `email` | 是 | ≤ 254 字符，后端会做规范化 |
| `message` | 是 | ≤ 2000 字符 |
| `consent` | 是 | 勾选同意联系 |
| `_page` | 否 | 来源页面路径，由 JS 注入 |
| `_ts` | 否 | 页面加载时间（毫秒），用于反垃圾计时 |
| `_locale` | 否 | `zh` / `en` |
| `_gotcha` | 否 | 蜜罐字段，正常用户应保持为空 |

前端行为：

- 提交前注入 `_ts`（页面加载时间，而非点击提交时间）、`_page`、`_locale`。
- 16 秒 AbortController 超时。
- 处理 `400`、`413`、`429` 和网络错误，显示中英文提示。
- 提交期间禁用按钮并设置 `aria-busy`。
- 成功后清空表单；失败保留用户输入。
- 后端会对来源 Origin 做白名单校验，默认允许 `https://liyang.me` 与 `https://www.liyang.me`。

后端还会做限流、蜜罐、内容评分、重复提交检测和企业微信通知。表单数据默认保留 12 个月；反滥用与审计日志保留 30 天。详细隐私说明见 `/privacy.html` 与 `/en/privacy.html`。

> `_ts` 必须是**页面加载时间**。如果在提交时才生成，年龄接近 0ms，会被后端标记为 `too_fast`，影响垃圾评分。

---

## 6. SEO、分享与 AI 可读信息

### 6.1 页面级 SEO

所有内容页包含：

- `<title>`、`meta description`
- canonical
- hreflang：中文、英文、x-default
- Open Graph：标题、描述、1200×630 图片、locale、site_name
- Twitter Card：`summary_large_image`
- `theme-color`、`author`、robots 指令
- favicon SVG、32px PNG、Apple touch icon

### 6.2 结构化数据

- 两个首页包含 `WebSite` + `Person` + `ProfilePage` 的 JSON-LD `@graph`。
- 所有子页面包含 `WebPage` JSON-LD，并引用站点的 `Person` / `WebSite` 实体。
- 结构化数据中的实体 ID 统一为：
  - `https://liyang.me/#person`
  - `https://liyang.me/#website`

### 6.3 Sitemap 与 robots

- `sitemap.xml`：列出全部中英文页面与 hreflang 对应关系。
- `robots.txt`：允许抓取，并指向 sitemap 与 `llms.txt`。
- 404 页带 `noindex`。

### 6.4 AI / LLM 可读信息

- `llms.txt`：站点摘要、关键事实、双语文页面索引、外部资料、机器可读文件入口。
- `llms-full.txt`：全站中英正文的纯文本版本，便于 LLM 检索和引用。
- 两个文件都放在站点根目录，并在 `robots.txt` 中标注。
- `llms.txt` 和 `llms-full.txt` 不参与页面加载，不会影响普通访客的带宽。

---

## 7. 统计与 Referrer-Policy

站点使用百度统计：

```html
https://hm.baidu.com/hm.js?8474aad00eba96e415ad6abdc6af0a54
```

**重要约束：百度统计依赖跨域请求携带 Referer。**

- 页面 `<head>` 中有：
  `<meta name="referrer" content="strict-origin-when-cross-origin">`
- 线上 ESA 也必须返回：
  `Referrer-Policy: strict-origin-when-cross-origin`
- 如果 ESA 返回 `same-origin`，浏览器请求 `hm.js` 时不会带 Referer，百度会返回 **0 字节空脚本**，统计完全失效。
- 排查方法：DevTools → Network → 过滤 `hm.baidu.com`。正常情况 `hm.js` 约 29.9KB，并会继续发出 `hm.gif` 上报请求。

修改站点或安全响应头后，记得刷新 ESA 缓存；浏览器也可能缓存过旧的空脚本，测试时强制刷新。

---

## 8. 性能策略

- 不使用前端框架；CSS 与 JS 均为原生实现。
- CSS / JS 同时保留可读源码与 `.min` 压缩版；线上引用 `.min`。
- 图片优先 WebP；非首屏图片使用 `loading="lazy"`；首屏人像使用 `preload`。
- 不加载 Web Font，直接使用系统中文字体。
- 全站由 ESA 提供 Brotli 压缩（HTML / CSS / JS）。
- 移动端导航为纯 HTML + CSS + 少量 JS，不引入运行时库。
- 部署目录 `dist/` 只包含运行时需要的文件，排除源 CSS / JS、未引用图片和工程文件。

---

## 9. 源码与压缩产物的约定

### 9.1 可读源码

- 修改页面与样式请编辑站点根目录、`en/`、`assets/` 下的源文件。
- HTML 源码使用 Prettier 格式化（2 空格缩进、120 列、`bracket-same-line`），保持人类可读。
- `assets/styles.css`、`assets/app.js` 是可读源码；同步更新对应的 `.min` 文件后再改线上引用。

### 9.2 压缩产物

- `dist/` 是部署产物，**始终保持压缩形态**。
- 不要在 `dist/` 中运行格式化工具，也不要把 README、源码 CSS / JS 或未引用资源放进去。
- `dist/` 当前包含：19 个压缩 HTML、`assets/styles.min.css`、`assets/app.min.js`、实际引用的图片、`robots.txt`、`sitemap.xml`、`llms.txt`、`llms-full.txt`、`CNAME`、`.nojekyll`。
- 推送到 `main` 分支后，`.github/workflows/pages.yml` 会自动将 `dist/` 部署至 GitHub Pages（在仓库 Settings → Pages 中将 Source 设为 **GitHub Actions** 即可）。
- 修改源码后，需要重新生成 `dist/`，保持它和源码一致。
- ESA 已经做 Brotli 动态压缩，因此**不要**额外上传 `.br` / `.gz` 文件。

### 9.3 修改检查清单

1. 中文页面与英文页面是否同步。
2. canonical、hreflang、og:title / description / image 是否同步。
3. JSON-LD 是否需要同步更新。
4. `sitemap.xml` 的 lastmod 是否需要更新。
5. CSS / JS 改动后是否重新生成 `.min` 并更新 HTML 中的 `?v=` 版本号。
6. 是否重新生成 `dist/`。
7. 表单、主题切换、移动菜单、语言切换是否仍然正常。

---

## 10. 本地预览

在 `web/` 根目录起一个静态文件服务器即可：

```bash
python3 -m http.server 8000
```

然后访问 <http://127.0.0.1:8000/>。这只是查看页面；联系表单需要 API 可达且本地来源被 API 的 CORS 白名单允许。

---

## 11. 当前状态

- 站点线上地址：<https://liyang.me/>
- 文本内容：中文为主，英文镜像
- 联系表单：`api.liyang.me`
- 部署产物：`dist/`，压缩格式，不被 `.gitignore` 忽略
- 最近更新：2026-12-18

---

© 2026 Leon Li（李扬）。站点内容、照片与个人资料仅用于本人品牌展示，未经许可请勿转载或用于商业用途。
