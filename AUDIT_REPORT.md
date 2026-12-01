# 项目代码冗余与健康度体检报告（AUDIT_REPORT）

- **体检日期**：2026-12-02
- **项目名称**：`lin-yongqi-portfolio`
- **技术栈**：Astro `^7.4.8` + `@astrojs/react ^7.1.8` + `@astrojs/sitemap ^3.7.6` + `@puckeditor/core ^0.24.0` + React `^19.3.1` + TypeScript `^6.0.3` + `@astrojs/check ^0.9.12`
- **当前版本**：前端 **1.15.14** / 管理端 **1.12.19**（未修改任何业务代码）

---

## 总体健康度概览

### 实测基线
- **代码规模**（`src/` + `scripts/`，排除 `.json` 与 `.md`）：**91 个代码文件，共 15,095 行**（其中非测试代码 71 个、测试文件 19 个、样式 2 个、管理端 HTML 1 个；`astro.config.mjs` 24 行未计入目录内统计）。
- **生产构建**：`npm run build` 通过（`validate:content` 28 个作品文件通过，28 个静态页面，耗时 **2.29s**，`dist/` 共 **454 个文件 / 449.21 MB**）。
- **类型与静态诊断**：`npm run check`（`astro check`）检查 90 个文件，**0 errors / 0 warnings / 4 hints**。
- **工作区磁盘占用**：
  - `临时图片库/`：**3.5 GB**（已 gitignore）
  - `public/`：**450 MB**（413 个媒体文件占 448.30 MB）
  - `dist/`：**450 MB**（449.21 MB）
  - `.git/`：**426 MB**（757 个松散对象，0 packfile）
  - `node_modules/`：**291 MB**
  - `src/`：**1.0 MB** | `backups/`：**696 KB**（672.5 KB，8 文件）| `docs/`：**560 KB** | `scripts/`：**416 KB**

### 核心架构发现摘要（Top 5 红灯）
1. **生产包夹带 215.58 KB（gz 66.61 KB）零引用 React 运行时**：`@astrojs/react` 在 `astro.config.mjs` 中无条件启用，导致 `dist/_astro/client.FVv06Hs5.js` 占全部生产 JS（269.0 KB）的 **80.1%**，但 28 个 HTML 与全部脚本对其引用均为 **0**。
2. **6 个超 400 行巨型文件占总代码量 59.1%**（8,927 / 15,095 行），其中 `PuckWorkEditor.jsx` 高达 **3,107 行 / 85 个顶层函数与组件**，`scripts/local-admin/styles.css` 高达 **2,117 行 / 210 个 `!important`**。
3. **静态资源与视频体积超标**：`dist/` 449.21 MB 中视频占 336.75 MB（75.0%），**3 个 `.mp4` 超过 `AGENTS.md` 规定的 50 MB 上限**（`iki.mp4` 86.65 MB、`dsc-2512-post.mp4` 56.81 MB、`dsc-3268.mp4` 56.31 MB）；另有 **19 个仅回收站引用文件（18.98 MB）被原样打包进 `dist/`**，以及 **17 组活跃资源字节级完全重复（5.75 MB）** 与 **8.09 MB 动图 `gif.gif`**。
4. **重复与遗留基础架构**：`src/pages/sitemap.xml.ts` 与 `@astrojs/sitemap` 生成两套完全重合的站点地图；`public/.assetsignore`（Cloudflare 遗留）与 `SiteLayout.astro` 中的 `preview` prop（旧 `/preview/` 路由已移除）仍残留在主路径中；`scripts/local-admin-integration.mjs` 存在未声明的幽灵依赖 `vite`。
5. **前台脚本缺乏路由级按需加载**：414 行的 `photography-lightbox.js` 打包进 `_slug_.astro`（10.92 KB / gz 3.82 KB）并由全部 21 个作品详情页加载（实际仅 3 个摄影作品可用）；`SiteLayout.astro` 在全部 28 页无条件加载 `research-articles` 与 `work-masonry`。

---

## 1. 大文件与巨型组件扫描

> 扫描范围：排除 `node_modules`、`dist`、`.astro`、`.git`、`backups`、`public`、`docs`、`临时图片库`、`package-lock.json` 与二进制媒体文件。

### 表 1-1：源码目录（`src/` + `scripts/`，排除 JSON/MD）行数 Top 20 文件

| 排名 | 行数 | 体积 | 文件路径 | 状态 |
|---:|---:|---:|---|---|
| 1 | 3,107 | 213.0 KB | `src/components/admin/PuckWorkEditor.jsx` | 超 400 行 |
| 2 | 2,117 | 152.2 KB | `scripts/local-admin/styles.css` | 超 400 行 |
| 3 | 1,276 | 63.2 KB | `scripts/local-admin/app.js` | 超 400 行 |
| 4 | 1,107 | 62.5 KB | `scripts/local-admin/storage.mjs` | 超 400 行 |
| 5 | 906 | 74.3 KB | `src/styles/global.css` | 超 400 行（含 49 行 >200 字符压缩行，最长 2,605 字符） |
| 6 | 414 | 18.4 KB | `src/lib/content/photography-lightbox.js` | 超 400 行 |
| 7 | 361 | 22.3 KB | `src/lib/admin/puck-work-document.js` | 正常 |
| 8 | 354 | 18.8 KB | `src/lib/admin/image-crop-editor.js` | 正常 |
| 9 | 332 | 17.2 KB | `scripts/local-admin-integration.mjs` | 正常 |
| 10 | 285 | 14.5 KB | `src/lib/content/layout-group.js` | 正常 |
| 11 | 179 | 11.7 KB | `scripts/local-admin-storage.test.mjs` | 正常 |
| 12 | 177 | 16.8 KB | `src/components/content/ContentBlock.astro` | 正常 |
| 13 | 171 | 7.1 KB | `src/lib/content/types.ts` | 正常 |
| 14 | 165 | 12.4 KB | `src/pages/works/[category]/[slug].astro` | 正常 |
| 15 | 161 | 8.2 KB | `src/components/admin/MobileOverrideControls.jsx` | 正常 |
| 16 | 154 | 7.9 KB | `scripts/local-admin/api.js` | 正常 |
| 17 | 141 | 6.7 KB | `src/lib/admin/puck-media-placement.js` | 正常 |
| 18 | 140 | 5.8 KB | `src/components/admin/TextColorPicker.jsx` | 正常 |
| 19 | 138 | 6.6 KB | `src/lib/content/image-hover-preview.js` | 正常 |
| 20 | 131 | 8.4 KB | `scripts/local-admin-integration.test.mjs` | 正常 |

> **附注（非代码大文件 >400 行）**：`src/data/content/works/research/2205-fractal.json`（876 行 / 30.9 KB）、`修改记录.md`（740 行 / 102.3 KB，已适合将旧条目归档至 `docs/changelog-archive.md`）、`src/data/content/works/research/2507-wall.json`（626 行 / 24.6 KB）、`src/data/content/works/product/hakobi.json`（411 行 / 11.7 KB）。

### 超 400 行巨型文件职责过载剖析

1. **`src/components/admin/PuckWorkEditor.jsx`（3,107 行 / 85 个顶层函数与组件）**
   - **职责严重过载**：单文件同时承担排版与轮播设置面板（`PuckTextStylePanel`、`PuckCarouselSettingsPanel`）、封面上传裁剪（`ThumbnailEditor`）、内联富文本与规格编辑（`ParagraphEditor`、`InlineParagraph`、`InlineSpecifications`）、单图/轮播/视频/组合媒体/来源卡片/链接编辑器、两套摄影画布（`PhotographyGalleryCanvas`、`PhotographyGallery2Canvas`）、布局组与自由尺寸组拖拽放置与选区管理（`PuckLayoutGroup`、`PuckFreeSizeGroup`、`useCanvasGroupSelection`）、Puck 组件注册表（`createConfig`）以及视口缩放、剪贴板、快捷键与状态桥接（`WorkCanvas`、`PuckWorkEditor`）。
2. **`scripts/local-admin/styles.css`（2,117 行 / 152.2 KB / 210 个 `!important` / 44 个 `@media` / 91 行 >200 字符）**
   - **职责过载**：混合管理端壳层、弹窗表单、Puck 编辑器深度样式覆写、所见即所得画布镜像样式、移动端预览模拟以及大量历史补丁。
3. **`scripts/local-admin/app.js`（1,276 行 / 53 个顶层函数）**
   - **职责过载**：混合全局状态、撤回/重做与焦点捕获恢复、导航与单页画布渲染、拖拽排序与跨分类移动、批量保存、回收站 CRUD、媒体上传与全局事件代理。
4. **`scripts/local-admin/storage.mjs`（1,107 行 / 66 个顶层函数）**
   - **职责过载**：混合待保存媒体注册与历史保护、路径安全与乐观锁版本号、多文件批处理原子快照与回滚、完整 Schema 校验（`validateWorkBlock` 约 195 行 + `validateRecord` 约 129 行）、作品重命名/迁移/链接重写/回收站、音视频上传解析与孤儿媒体清理。
5. **`src/styles/global.css`（906 行 / 74.3 KB / 79 个 `!important` / 43 个 `@media` / 49 行 >200 字符，最长单行 2,605 字符）**
   - **职责过载**：大量半压缩单行掩盖了真实体量（格式化后等效 2,000+ 行），混排基础变量、导航、首页轮播、分类网格/瀑布流、Research 折叠列表、4 套作品详情模板、全部内容块、移动端覆写及 iOS Safari 摄影灯箱兼容层。
6. **`src/lib/content/photography-lightbox.js`（414 行 / 7 个顶层函数）**
   - **单函数过长**：`openPhotographyLightbox`（L43–L413，共 371 行）高度耦合 DOM 创建、iOS Safari `position: absolute` 背景层位置/高度同步、几何缩放与预加载、键盘与触控滑动手势、说明抽屉展开状态与关闭清理。

---

## 2. 死代码、孤儿文件与无用依赖（核心）

### 原始扫描与交叉核验
运行 `npx --yes knip --no-progress` 原始报告：**41 个 Unused files、1 个 Unused dependency（`@puckeditor/core`）、1 个 Unlisted dependency（`vite`）、22 个 Unused exports、6 个 Unused exported types**。  
结合真实入口图（`astro.config.mjs`、`src/pages/**`、`scripts/local-admin/index.html`、`scripts/validate-work-content.mjs` 及 19 个 `*.test.*`）逐项核验后，结论如下：

#### (1) 孤儿文件核验
- **`src/` 与 `scripts/` 非测试代码文件（71 个）**：**真实孤儿数为 0**（55 个从 Astro 构建入口可达，41 个从 `/admin/` 入口可达，存在共享模块交集；另有 19 个 `*.test.*` 测试文件因 `package.json` 未声明 `test` 脚本而被 `knip` 误报）。
- **仓库级非运行/遗留文件**：
  - `backups/`（8 个文件，672.5 KB，含 4 个被 `knip` 报出的 JS/JSX 快照 + 3 个 `styles.css` + 1 个 `README.md`）。
  - `public/.assetsignore`（2 行：`_worker.js` / `_routes.json`，旧 Cloudflare Pages 遗留，构建时被复制到 `dist/.assetsignore`）。
  - **重复站点地图**：`src/pages/sitemap.xml.ts`（18 行，生成 `dist/sitemap.xml`）与 `@astrojs/sitemap`（生成 `dist/sitemap-index.xml` + `dist/sitemap-0.xml`）URL 完全重合（28 条），而 `public/robots.txt` 仅指向 `sitemap-index.xml`。
  - **废弃 `/preview/` 骨架残留**：`src/layouts/SiteLayout.astro` L14/17/19/22/53/65/77 的 `preview?: boolean`（无任何页面传入）、`astro.config.mjs:20` 与 `public/robots.txt:4` 的 `/preview` 排除规则。

#### (2) 导出但未使用的函数、变量与类型（跨全仓 91 文件核验）
- **完全死导出（外部 0 引用且文件内部 0 引用，1 处）**：
  - `src/lib/content/mobile-override.js:4` — `MOBILE_ALIGNS`
- **冗余对外导出（外部与测试均 0 引用，仅文件内部自用，9 处）**：
  - `src/lib/content/media-caption.js:7` — `mediaCaptionDefaultGap`
  - `src/lib/content/media-caption.js:50` — `imageLinkFields`
  - `src/lib/content/mobile-override.js:3` — `MOBILE_LAYOUT_MODES`
  - `src/lib/content/types.ts:3` — `MobileLayoutMode`
  - `src/lib/content/types.ts:4` — `MobileAlign`
  - `src/lib/content/types.ts:12` — `MediaCaptionSettings`
  - `src/lib/content/types.ts:13` — `ImageLinkLabel`（注：`.astro` 引用的是同名组件 `ImageLinkLabel.astro`，非此 TS 类型）
  - `src/lib/content/types.ts:98` — `HomeCover`
  - `src/lib/content/types.ts:119` — `TextStylePreset`
- **仅单测引用导出（6 处，应保留）**：`scripts/local-admin-integration.mjs::createLocalAdminMiddleware`、`scripts/local-admin/storage.mjs::{resolveContentFile, parseImageUpload, pruneOrphanVideos, parseVideoUpload}`、`src/lib/content/photography-lightbox.js::nextPhotographyImageIndex`。
- **未使用的局部参数/变量（`astro check` 实测 3 处）**：`PuckWorkEditor.jsx:1147` (`sizing`)、`PuckWorkEditor.jsx:1150` (`zone`)、`photography-lightbox.js:44` (`returnFocus`)。

#### (3) `package.json` 依赖健康度
- 依赖极简（6 `dependencies` + 2 `devDependencies`），**无功能重复的第三方库**（无多个图标/日期/请求库冲突）。
- **生产/开发边界失配（高影响）**：`@astrojs/react`、`react`、`react-dom`、`@puckeditor/core` 全部仅用于本机 `dev` 管理端，前台 28 页零 React 组件；因 `@astrojs/react` 在 `astro.config.mjs` 中无条件注册，生产构建仍产出 **215.58 KB 零引用 `client.FVv06Hs5.js`**。
- **未声明的幽灵依赖（1 个）**：`vite` 在 `scripts/local-admin-integration.mjs:3` 直接导入 `isRunnableDevEnvironment`，未写入 `package.json`。

---

## 3. 重复代码检测

运行 `npx --yes jscpd src scripts --ignore "**/data/content/**,**/*.test.*,**/*.json" --min-lines 6 --min-tokens 40 --reporters consoleFull`：
- **总计**：扫描 **99 个文件 / 14,577 行 / 221,136 tokens**，检出 **17 处精确克隆，142 重复行（0.97%），1,168 重复 tokens（0.53%）**。
- 分格式：CSS 5 处（37 行 / 1.23%）、HTML 2 处（16 行 / 4.58%）、JS 6 处（53 行 / 0.89%）、JSX 4 处（36 行 / 1.02%）、TS/Astro frontmatter/Markup 0 处。

### 核心重复簇清单
1. **服务端流式读取**：`scripts/local-admin-integration.mjs` L108–123 (`readJsonBody`) 与 L133–143 (`readBinaryBody`)。
2. **存储层媒体收集与上传登记**：`scripts/local-admin/storage.mjs` L929–937 (`imageReferencesIn`) vs L940–948 (`collectVideoReferences`)；L1007–1017 (`saveImage`) vs L1039–1048 (`saveVideo`)。
3. **编辑器上传与画布占位**：`PuckWorkEditor.jsx` 封面/单图临时预览清理（L245–254 vs L684–693）、摄影图集 1/2 批量加图循环（L795–818 vs L874–911）、移动端隐藏恢复占位（L1179–1185 vs L2193–2198）。
4. **轮播控制条与指示点**：`ContentBlock.astro` L148–156、`MediaCompositionItem.astro` L44–52、`FreeSizeMediaGroup.astro` L47–48。
5. **管理端辅助逻辑**：`editor-feedback.js` L46–53 vs L56–62（RAF 草稿反馈）；`image-crop-editor.js` L105–112 vs L158–162（裁剪 cover 几何计算）。
6. **CSS 跨文件与文件内重复**：`scripts/local-admin/styles.css` L1368–1374 & L1784–1790 复制 `src/styles/global.css` L543–549 & L813；`styles.css` L1093–1100 vs L1156–1163（弹窗面板）及 L2088–2095 vs L2101（9 选择器列表）；`global.css` L514–520 vs L765（字体 CSS 变量）。
7. **语义/结构重复（补充扫描）**：
   - **内联 SVG 重复**：全仓 12 个文件存在 **61 个内联 `<svg>`**，其中 **9 组路径完全重复（2–5 次）**（关闭 `×` 4 处、裁剪 4 处、替换 5 处、拖拽点阵 5 处、轮播箭头左右各 3 处等）。
   - **裁剪样式计算重复**：`cropFrameStyle` / `cropImageStyle` 在 `ContentBlock.astro`（L36–42）与 `[slug].astro`（L54–55）重复定义。
   - **摄影双模板渲染重复**：`[slug].astro` L84（`photographyGallery`）与 L89–90（`photographyGallery2`）重复了完全一致的图项、灯箱触发按钮与隐藏说明节点结构。

---

## 4. 构建产物体积与静态资源分析

### 生产构建产物（`dist/`：454 文件，449.21 MB）
- **资产构成**：`.mp4` 8 个（336.75 MB / 75.0%）、`.webp` 403 个（103.46 MB / 23.0%）、`.gif` 1 个（8.09 MB / 1.8%）、`.html` 28 个（591.8 KB）、`.js` 7 个（269.0 KB）、`.css` 1 个（68.58 KB）、`.xml` 3 个（4.7 KB）、`.svg`/`.txt`/`.assetsignore` 3 个（0.4 KB）。

### 表 4-1：全部生产 JS / CSS 产物明细

| 产物文件名 | 原始体积 | Gzip 体积 | HTML 引用数 | JS 引用数 | 说明 |
|---|---:|---:|---:|---:|---|
| `client.FVv06Hs5.js` | 215.58 KB | 66.61 KB | **0** | **0** | 零引用 React 运行时（由 `@astrojs/react` 产出） |
| `SiteLayout.iDZk1sfv.css` | 68.58 KB | 12.20 KB | 28 | 0 | 全站共享 CSS |
| `ClientRouter...js` | 16.25 KB | 5.49 KB | 28 | 0 | Astro 软导航路由 |
| `SiteLayout...js` | 11.20 KB | 4.05 KB | 28 | 0 | 导航、自适应图标、Masonry、Research 脚本 |
| `_slug_...js` | 10.92 KB | 3.82 KB | 21 | 0 | 含 `photography-lightbox.js`（全量静态引入） |
| `layout-group.CgLtsZ8w.js` | 10.17 KB | 3.18 KB | 0 | 2 | 共享布局组计算 |
| `ContentBlock...js` | 2.98 KB | 1.21 KB | 21 | 0 | 内容块交互绑定 |
| `FreeSizeMediaGroup...js` | 1.86 KB | 0.82 KB | **0** | **0** | 当前 0 活跃实例但被静态导入编译 |

- **最大 HTML 页面**：`dist/works/research/index.html` 高达 **126.79 KB**（其余页面 16–26 KB），因全部 7 篇 Research Log 完整内容静态内联至单页。
- **内联 Mock 与 Base64**：业务与管理端代码中 **0 处内联 Mock / Dummy / Lorem 数据**；前台 `src/` **0 处 Base64**；仅 `scripts/local-admin/styles.css` L539、L1690 有 2 处极小（275–505 字符）下拉箭头 `data:image/svg+xml`。

### `public/` 静态资源全景审计（413 个媒体文件，448.30 MB）
- **活跃内容/代码引用**：**394 个文件（429.32 MB）**
- **仅回收站 `src/data/content/trash/` 引用**：**19 个文件（18.98 MB）**，因滞留在 `public/` 下导致构建时全量进入 `dist/`（最大为 `public/videos/works/product/img-4729-2.mp4` 15.15 MB，且与活跃 `img-4729.mp4` 字节级相同）。
- **完全无引用**：**0 个文件（0.00 MB）**。
- **字节级完全重复（SHA-256）**：剔除与回收站重叠部分后，**活跃文件之间的纯重复为 17 组（17 个多余副本，净浪费 5.75 MB）**，如 `img-6838.webp`（1.38 MB）、`img-8413-post-2.webp`（0.75 MB）、`img-6220.webp`（0.53 MB）、`img-6079.webp`（0.51 MB）、`img-2085.webp`（0.49 MB）等。
- **超规格大体积视频与图片**：
  - `public/videos/works/product/iki.mp4`：**86.65 MB**（1920×1080，73.3s，**超出 50 MB 规范 73%**）
  - `public/videos/works/research/dsc-2512-post.mp4`：**56.81 MB**（1920×1080，48.0s，**超出 50 MB 规范**）
  - `public/videos/works/product/dsc-3268.mp4`：**56.31 MB**（1920×1080，46.8s，**超出 50 MB 规范**）
  - `public/videos/works/product/video.mp4`：44.70 MB（1920×1080，35.4s，接近上限）
  - `public/images/works/product/gif.gif`：**8.09 MB** 大体积 GIF
  - **75 张 `.webp` 大于 500 KB**（合计 **61.23 MB**，最大 1.94 MB）。
- **0 实例但保留能力的内容块**：`freeSizeGroup`、`richText`、`imagePair`、`wideMedia`、`quote`、`link` 当前在 28 个活跃作品中实例数为 0，但编辑与渲染层均支持，不可误判为死代码。

---

## 5. 代码坏味道与调试残留

| 检查项 | 实测数量 | 分布与说明 |
|---|---:|---|
| `console.log/warn/error/debug` | 3 | 全部位于 `scripts/validate-work-content.mjs` L48/49/52 的 CLI 校验输出；**业务前端与管理端 0 残留** |
| `debugger` | 0 | — |
| `TODO / FIXME / HACK / XXX` | 0 | — |
| `@ts-ignore / eslint-disable` | 0 | — |
| `any` 类型标注（`.ts/.tsx/.astro`） | 0 | 注：TS 仅占 1,011 行，核心逻辑 `PuckWorkEditor.jsx`、`app.js`、`storage.mjs` 为无类型 JS/JSX |
| 空 `catch` 块 | 8 | 5 处带注释预期降级（`MobileOverrideControls.jsx:18,29`、`PuckWorkEditor.jsx:807,892,2832`）；**3 处完全静默裸 `catch {}`**（`rewrite-work-links.js:32`、`video-embed.js:21`、`[slug].astro:105`） |
| 循环依赖（`madge` JS/TS） | 0 | 扫描 78 文件无环（4 个外部模块跳过告警） |
| 组件递归环（全图含 `.astro`） | 2 | `ContentBlock.astro <-> FreeSizeMediaGroup.astro`、`ContentBlock.astro -> ContentBlock.astro`（Astro 结构递归，非初始化死锁） |
| CSS `!important` | 289 | `scripts/local-admin/styles.css` 210 处 + `src/styles/global.css` 79 处 |

> **工程健康补充**：仓库已有 19 个单测文件，但 `package.json` 缺少统一 `test` 脚本，`.github/workflows/deploy.yml` 亦未在构建前执行单测与 `astro check`。

---

## 6. 整改优先级清单（P0 / P1 / P2）

### P0：可安全删除 / 低风险高收益

| 编号 | 整改项 | 涉及文件 | 预估收益 | 潜在风险与注意事项 |
|---|---|---|---|---|
| P0-1 | 仅在 `dev` 环境加载 `@astrojs/react` | `astro.config.mjs` | 生产 JS 立减 **215.58 KB（gz 66.61 KB，-80.1%）** | 若后续前台引入 React island 需重新开启 |
| P0-2 | 移除重复的 `sitemap.xml.ts` | `src/pages/sitemap.xml.ts` | **-18 行**，消除双套站点地图 | 确认无外部硬编码 `/sitemap.xml`（`robots.txt` 已指 `sitemap-index.xml`） |
| P0-3 | 清理 Cloudflare 与 `/preview/` 遗留代码 | `public/.assetsignore`、`SiteLayout.astro`、`robots.txt`、`astro.config.mjs` | **-1 文件，~-15 行** | 若未来重启 Cloudflare Pages 或静态预览路径需恢复 |
| P0-4 | 归档/删除 `backups/` 人工快照 | `backups/`（8 文件） | **-672.5 KB，-8 文件** | 建议先打 git tag，依赖 Git 历史回退 |
| P0-5 | 清理死导出与 `astro check` 提示 | `mobile-override.js`、`media-caption.js`、`types.ts`、`PuckWorkEditor.jsx`、`app.js`、`photography-lightbox.js` | **~-10 行**，清零 4 条 `astro check` 提示 | 勿误删 6 处单测专用导出 |
| P0-6 | 经用户确认后清空管理回收站 | `src/data/content/trash/` + 19 个独占媒体 | `public/` 与 `dist/` 各减 **18.98 MB** | 须先与用户确认无需恢复且无活跃草稿/撤回栈引用 |
| P0-7 | 补齐 `vite` 声明与 `npm test` / `knip.json` | `package.json`、`knip.json` | 消除幽灵依赖与漏测风险 | 无运行风险 |

### P1：中低风险整理与优化

| 编号 | 整改项 | 涉及文件 | 预估收益 | 潜在风险与注意事项 |
|---|---|---|---|---|
| P1-1 | 用 `ffmpeg` 重编码 3 个超 50 MB 视频（及 44.7 MB `video.mp4`）并将 `gif.gif` 转为 MP4/WebP | `public/videos/works/**`、`public/images/works/product/gif.gif`、对应 JSON | `public/` 与 `dist/` 预计缩减 **~130–160 MB** | 变更扩展名需同步更新 JSON 与管理端校验；压缩后须人工验收画质 |
| P1-2 | 合并 17 组活跃字节级重复图片 | `public/images/**`、相关作品 JSON | `public/` 与 `dist/` 减 **5.75 MB（-17 文件）** | 跨作品共用路径后需验证 `storage.mjs` 引用计数不被误删 |
| P1-3 | 前台脚本路由级按需懒加载 | `[slug].astro`、`SiteLayout.astro`、`[category].astro` | 18 个非摄影详情页减 **10.92 KB（gz 3.82 KB）** JS | 须验证 `<ClientRouter />` 软导航切换后 `astro:page-load` 绑定与清理 |
| P1-4 | 合并 `jscpd` 重复代码与 9 组重复内联 SVG | `local-admin-integration.mjs`、`storage.mjs`、`PuckWorkEditor.jsx`、`ContentBlock.astro`、`[slug].astro` 等 | 预计净减 **~195 行**代码 | 须保持前台与管理端画布 WYSIWYG 一致性 |
| P1-5 | 评估重压 75 张 >500 KB 摄影 `.webp` | `public/images/works/photography/**` 等 | 预计可省 **15–25 MB** | 摄影作品对画质敏感，须设计师人工抽检 |
| P1-6 | 将回收站媒体隔离出 `public/` | `scripts/local-admin/storage.mjs`、对应单测 | 防止未来回收站内容反复膨胀 `dist/` | 须同步改造删除/恢复链路与单测 |

### P2：高风险重构

| 编号 | 整改项 | 涉及文件 | 预估收益 | 潜在风险与注意事项 |
|---|---|---|---|---|
| P2-1 | 按职责拆分 `PuckWorkEditor.jsx`（3,107 行）为 6–7 个子模块 | `src/components/admin/PuckWorkEditor.jsx` | 净减 **~150–250 行**，大幅提升可维护性 | **高风险**：Puck 上下文、拖拽状态与焦点保持极易回归 |
| P2-2 | 拆分 `scripts/local-admin/app.js` 与 `storage.mjs` | `scripts/local-admin/` | 净减 **~50–100 行**，职责清晰 | **高风险**：涉及原子写/回滚事务与 10+ 单测导出契约，改后须重启开发服 |
| P2-3 | 重构 CSS 架构（格式化 140 行压缩规则、模块化、用 `@layer` 替代 289 处 `!important`） | `src/styles/global.css`、`scripts/local-admin/styles.css` | 净减 **~200–350 行**样式 | **极高风险**：iOS Safari 真机灯箱补丁与 Puck 样式覆写极易产生视觉回归 |
| P2-4 | 拆分 `photography-lightbox.js`（414 行 / 单函数 371 行） | `src/lib/content/photography-lightbox.js` | 拆分为状态/几何、DOM/背景层、交互控制三模块 | **中高风险**：须严格保住 iOS Safari 底部导航栏毛玻璃独立背景层的定位与时序 |
| P2-5 | 评估 `research/index.html`（126.79 KB）分片策略及 6 种 0 实例内容块取舍 | `src/pages/works/[category].astro`、`ContentBlock.astro` | 减小单页 HTML 体积并消除 `FreeSizeMediaGroup` 环 | **中高风险**：须先与用户确认 CMS 组件保留范围 |
