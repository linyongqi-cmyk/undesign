# 修改记录

## 2026-12-30｜精简 Fade 作品日/英说明篇幅

- **改动**：
  - 将 [fade.json](src/data/content/works/product/fade.json) 的日文与英文作品说明由 4 段精简为 2 段（日文由约 543 字缩至 292 字，英文由 195 词缩至 123 词），去掉首段同义反复与第 3、4 段对三种漂白方法的重复列举，完整保留牛仔布痕迹、漂白透光差异、三种实验方式（随机揉折、金属网等人工物介入、参考绞染绑橡皮筋控制）及照明可视化内容。
- **验证**：
  - `npm run build` 通过（28 文件校验通过，56 页静态构建成功）；`natural-japanese` `lint.py` 确认无翻译腔残留。
  - 本轮缩短后的本地浏览器页面视觉排版未重新打开实测（未验证）。
- **版本与发布**：前端 1.19.3 / 管理端 1.15.2；未发布或推送。

## 2026-12-30｜全站三语文本去 AI 味润色、多语言对应修复与 Fade 英译补全

- **改动**：
  - 前台与管理端多语言代码修复：在 [navigation.ts](src/scripts/navigation.ts) 中让 `EN / JP` 切换按钮保留页面锚点，并在 Research Log 页面自动同步当前展开文章的 `#research-<slug>`；在 [ui-copy.js](src/lib/content/ui-copy.js)、[HomePage.astro](src/components/pages/HomePage.astro)、[AboutPage.astro](src/components/pages/AboutPage.astro) 与 [site.json](src/data/content/site.json) 中补齐首页 hero `aria-label`、肖像 `alt` 与自述语言切换 `aria-label` 的日文文案并去除站点描述中的破折号；在 [SourceCard.astro](src/components/content/SourceCard.astro)、[FreeSizeMediaGroup.astro](src/components/content/FreeSizeMediaGroup.astro) 与 [PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx) 中统一来源卡片按页面/画布语言渲染并补传 `articleLanguage`；在 [MediaCompositionItem.astro](src/components/content/MediaCompositionItem.astro) 统一外链箭头为 `↗`。
  - 新作品翻译与核心双语错位修复：为 [fade.json](src/data/content/works/product/fade.json) 补齐 4 段自然英文正文并精简日文冗余；修复 [about.json](src/data/content/about.json) 日文自述第 1 段异常断段（7 段合回 6 段）及第 5 段「僕/君」说话人颠倒；修复 [forgotten-umbrella.json](src/data/content/works/photography/forgotten-umbrella.json) 日文站内链接串入简体中文 `"相关内容"` 的问题并统一三篇伞系列文本；修复 [one-year.json](src/data/content/works/photography/one-year.json) 中 `img-8520-post.webp` 的 `IMG_8525` 编号笔误与 `IMG_8932` 时态偏差；修复 [hakobi.json](src/data/content/works/product/hakobi.json) `組み立て後` 笔误为 `収納時` 与 [taoreruna.json](src/data/content/works/product/taoreruna.json) 英文情绪偏差。
  - 全站英/日/中去 AI 味、语法与错字校对：清理全站英文多余的 `quiet`/`quietly`、`intricate`、`remarkable`、`serves as` 与机械对比句式；修正 `iki`（`とともの` / `３階段`）、`ialu-*` 4 篇（`溶け込みたい` / `灯る街灯` / `収納されておく` / 残缺句）、`sway`、`tsuyutama` 与 `one-year` 的日文语法/敬常体混用及 8 处 `〜することができる` 翻译腔；保留作者随笔原声前提下修正 [2507-wall.json](src/data/content/works/research/2507-wall.json)（`而为认知` / `高更鞋` / 漏标点 / 引号与省略号统一）与 [2205-fractal.json](src/data/content/works/research/2205-fractal.json)（`遗传算法的其核心`、并列顿号及算法段重复开头）；同步清理 [ice.json](src/data/content/works/product/ice.json) 末尾空段、[2602-snow.json](src/data/content/works/research/2602-snow.json) 链接大小写及多处 `Myxomycetes Chair` 大小写与规格格式。
- **验证**：
  - `npm run build` 通过（28 文件校验通过，56 页静态构建成功）；`npm run check` 通过（0 errors / 0 warnings）。
  - 复检脚本确认全站 `natural-japanese` `translationese_morph` 归零、无遗漏作品英译。
  - 本地浏览器验证 `http://localhost:4321/` 通过：核对 `/works/product/fade/` 与 `/ja/works/product/fade/` 双语切换、`/works/research/` 展开 `#.2503` 后点 `EN / JP` 自动跳至 `/ja/works/research/#research-2503-umbrella-v0` 并展开、`#.2507` 在英文页显示英文 `SourceCard`、`/ja/about/` 6 段自述与日文无障碍属性、`/ja/works/photography/forgotten-umbrella/` 日文内链。管理端 `/admin/` 画布 `SourceCardPreview` 与移动端页面未实测（未验证）。
- **版本与发布**：前端 1.19.2 / 管理端 1.15.2；未发布或推送。

## 2026-12-30｜开启「悬停继续播放」后同步移除左右切换按钮与手动点击控制

- **改动**：
  - 在 [CarouselControls.astro](src/components/content/CarouselControls.astro) 新增 `showControls` 属性（默认 `true`），并在 [ContentBlock.astro](src/components/content/ContentBlock.astro)、[MediaCompositionItem.astro](src/components/content/MediaCompositionItem.astro) 与 [FreeSizeMediaGroup.astro](src/components/content/FreeSizeMediaGroup.astro) 中传入 `showControls={!...continueOnHover}`；开启后前台不渲染 `.detail-image-carousel-controls` 与左右切换按钮，彻底取消悬停显隐和手动点击切换。
  - 在 [content-image-carousel.ts](src/scripts/content-image-carousel.ts) 放宽无控制按钮时的初始化条件（仅在未开启 `continueOnHover` 时要求并绑定左右按钮事件），确保纯自动播放模式下正常循环切图。
  - 在 [PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx) 将复选框文案更新为「悬停不暂停且隐藏左右切换按钮」。
- **验证**：
  - `npm run build` 通过（28 文件校验通过，56 页静态构建成功）。
  - 真实勾选保存后前台悬停无按钮且自动连播的动态效果未实测（未验证）。
- **版本与发布**：前端 1.19.1 / 管理端 1.15.1；未发布或推送。

## 2026-12-30｜为单个图片轮播组件新增「悬停继续播放」开关

- **改动**：
  - 数据模型与序列化：在 [types.ts](src/lib/content/types.ts) 中为独立 `imageCarousel`、组合内 `imageCarousel` 与自由尺寸组 `imageCarousel` 新增可选布尔字段 `continueOnHover`（默认缺省/关闭）；在 [puck-work-document.js](src/lib/admin/puck-work-document.js) 补齐 Puck 往返保留逻辑；在 [storage.mjs](scripts/local-admin/storage.mjs) 补齐三处布尔校验。
  - 后台管理界面：在 [PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx) 新增 `CarouselHoverPlaybackAction`（复选框「悬停时不暂停自动轮播」，默认关闭），接入独立图片轮播、组合内图片轮播与自由尺寸组内图片轮播；在 [action-icons.js](src/lib/admin/action-icons.js) 补充 Lucide `play` 图标路径，并在 [CanvasActionMenu.jsx](src/components/admin/CanvasActionMenu.jsx) 将该项归入「图片效果」分组。
  - 前台渲染与交互：在 [ContentBlock.astro](src/components/content/ContentBlock.astro)、[MediaCompositionItem.astro](src/components/content/MediaCompositionItem.astro) 与 [FreeSizeMediaGroup.astro](src/components/content/FreeSizeMediaGroup.astro) 上按需输出 `data-continue-on-hover="true"`；在 [content-image-carousel.ts](src/scripts/content-image-carousel.ts) 中检测到该属性时跳过初始 `:hover` 判断与 `pointerenter`/`pointerleave` 暂停监听，保持自动轮播。
- **验证**：
  - `npm run build` 通过（28 文件校验通过，56 页静态构建成功）。
  - 重启本地 Astro 开发服务（`http://127.0.0.1:4321`）并在浏览器中核对 `/admin/` 中 `Product → 樓` 的轮播组件设置开关默认未勾选且可正常切换（未写盘保存），以及前台 `/works/product/lou/` 的 3 处 `[data-image-carousel]` 默认不带 `data-continue-on-hover` 且零报错。真实落盘保存后前台悬停连播的动态轮播倒计时未实测（未验证）。
- **版本与发布**：前端 1.19.0 / 管理端 1.15.0；未发布或推送。

## 2026-12-21｜恢复 research-articles 静态导入以彻底消除首次跳转研究日志时序差异

- **改动**：
  - 在 [SiteLayout.astro](src/layouts/SiteLayout.astro) 中移除 `setupResearch` 懒加载 `void import('../scripts/research-articles')`，改为静态 `import '../scripts/research-articles'`。该脚本压缩后不足 2 KB，静态引入后首次进入网站即注册好 `astro:after-swap` / `astro:page-load` / `hashchange` 监听，避免首次跳转时错过 `astro:after-swap` 而在 View Transition 之后异步展开。
  - 在 [research-articles.ts](src/scripts/research-articles.ts) 的 `animateArticle` 中新增 `duration === 0` 保护，避免 0 时长动画在 `fill: 'both'` 下出现异常状态。
- **验证**：
  - `npm run build` 通过（28 文件校验通过，56 页静态构建成功）。
  - 本地浏览器验证 `http://127.0.0.1:4321`：桌面端（1440×900）从首页首次加载即加载 `research-articles.ts`，经 `Product → Lou → #research-2504-lou`、`unconventional-concept → #research-2205-fractal`、`unconventional-animation → #research-2205-fractal` 以及移动端（390×844）`Lou → #research-2504-lou` 首次点击均正常自动展开，无站点脚本报错。Safari/iOS 真机未实测（未验证）。
- **版本与发布**：前端 1.18.2 / 管理端 1.14.0；未发布或推送。

## 2026-12-20｜修复首次经站内超链接进入研究日志时未自动展开文章

- **改动**：在 [research-articles.ts](src/scripts/research-articles.ts) 模块初始化末尾立即调用 `openLinkedArticle()`。此前该脚本由 [SiteLayout.astro](src/layouts/SiteLayout.astro) 在检测到 `.research-item` 时异步动态导入，首次从其他页面经站内锚点跳转到研究日志时，脚本加载完成时 `astro:after-swap` 与 `astro:page-load` 已触发完毕，导致漏掉首次展开；第二次跳转因模块已加载注册监听器而正常。
- **验证**：`npm run build` 通过（28 文件校验，56 页静态构建成功）；浏览器首次跳转交互未实测（未验证）。
- **版本与发布**：前端 1.18.1 / 管理端 1.14.0；未发布或推送。

## 2026-12-20｜Research Log 双语化：日文日志英译、中文原稿保留与前后台双语联动

- **改动**：
  - 前台解锁 Research Log 英文渲染：更新 [locale.js](src/lib/content/locale.js)、[CategoryPage.astro](src/components/pages/CategoryPage.astro)、[ContentBlock.astro](src/components/content/ContentBlock.astro)、[MediaCaption.astro](src/components/content/MediaCaption.astro)、[SourceCard.astro](src/components/content/SourceCard.astro) 与 [ImageLinkLabel.astro](src/components/content/ImageLinkLabel.astro)，使 `/works/research/` 对日文原稿篇目渲染 `*En` 英文内容并应用 `IBM Plex Sans` 左对齐，同时让 `articleLanguage === 'zh'` 的中文长篇保持中文正文/图注与 `IBM Plex Sans SC` 原排版。
  - 管理端同步所见即所得：更新 [PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx)，为 Research Log 开放顶栏 `EN / JP` 画布切换、双语标题与正文/小标题/图注编辑，并保持中文原稿的 `IBM Plex Sans SC` 与日文 `SourceCard` 回退一致。
  - 按 `language-trilingual-writing-review` 与 `i18n-sync` 规范翻译并校对全部 7 篇研究日志：
    - 日文篇全译：[2605-umbrella-v1.json](src/data/content/works/research/2605-umbrella-v1.json)（补齐 `articleLanguage: "ja"`）、[2602-snow.json](src/data/content/works/research/2602-snow.json)（修正 `articleLanguage: "ja"`，标题 `#.2602　An Idle Snowy Afternoon`）、[2509-hit.json](src/data/content/works/research/2509-hit.json)（修正 `articleLanguage: "ja"`，标题 `#.2509　Patting`）、[2504-lou.json](src/data/content/works/research/2504-lou.json)（标题 `#.2504　Lou: Analysis and Application of Signs` + 2 段符号学正文）、[2503-umbrella-v0.json](src/data/content/works/research/2503-umbrella-v0.json)（标题、4 段正文、4 条分类图注、参考文献与站内链接）。
    - 中文篇保留正文：[2507-wall.json](src/data/content/works/research/2507-wall.json)（仅增英文页标题 `#.2507　Wall: Signs and Cognition (Chinese)`，正文/图注/参考卡片保持原稿）、[2205-fractal.json](src/data/content/works/research/2205-fractal.json)（统一英文标题格式 `#.2205　Fractal & Furniture (Chinese)` 并将文末 3 条日文站内链接补齐英文，中文正文/图注/文献保留原稿）。
- **验证**：
  - 英文完整性与风格脚本审计通过（0 处漏译，0 处 em dash/直引号/禁用赘词，仅保留 BGM 作者名 `四季佳饮`）；全部 7 篇经 `workToPuckDocument -> puckDocumentToWork -> validateWorkContent` 往返无损保留；`npm run validate:content`（28 文件通过）、`npm run check`（0 errors/0 warnings）、`npm test`（63/63 通过）、`npm run build`（56 页构建成功）。
  - 本地浏览器验证桌面（1440×900）的 `/works/research/`（全部 7 篇英文标题、5 篇日文译英内容、2 篇中文原文保留与 `2205-fractal` 文末英文链接）、`/ja/works/research/`（日文回归无损）、移动端（390×844）的 `2503-umbrella-v0` 滚动入场四图横滑区与 `2507-wall` 无横向溢出，以及 `/admin/` 中 `2503-umbrella-v0`（`EN / JP` 切换）与 `2507-wall`（英文标题 + 中文正文）。管理端界面真实点击「保存」与手机真机实测未执行（未验证）。
- **版本与发布**：前端 1.18.0 / 管理端 1.14.0；未发布或推送。

## 2026-12-20｜缩小侧栏 EN / JP 切换字号至 14px

- **改动**：在 [global.css](src/styles/global.css) 中将 `.nav-lang` 提升为 `.nav-link.nav-lang` 并设置 `font-size: 14px`（与二级导航 `.nav-sublink` 一致，覆盖后方的 `.nav-link { font-size: 20px }`）；在 [styles.css](scripts/local-admin/styles.css) 中为 `.admin-canvas .canvas-home-navigation .nav-lang` 同步设置 `font-size: clamp(9px, 1.0cqw, 12px)`。
- **验证**：`npm run build` 通过（28 文件校验，56 页静态构建成功）；浏览器未重复打开核对（未验证，纯字号微调）。
- **版本与发布**：前端 1.17.6 / 管理端 1.13.2；未发布或推送。

## 2026-12-20｜侧栏 EN / JP 移至 CONTACT 下方同级并改为整按钮循环切换

- **改动**：
  - 在 [site-navigation-markup.js](src/lib/site-navigation-markup.js) 中将语言切换移入 `<nav>` 内 `CONTACT` 下方，由双链接 `div.sidebar-lang` 改为单个循环切换链接 `<a class="nav-link nav-lang" data-lang-switch>`（当前为英文时指向日文对应页，反之亦然；`EN`/`JP` 为内部状态 `span`）。
  - 在 [ui-copy.js](src/lib/content/ui-copy.js) 中将不再使用的 `languageAria` 替换为 `switchLanguageAria`（`Switch language to Japanese` / `英語に切り替える`）。
  - 在 [navigation.ts](src/scripts/navigation.ts) 中排除 `[data-lang-switch]` 不参与常规导航 `.active` 高亮，并在 `astro:after-swap` 时同步更新目标 `href`、`hreflang`、`aria-label` 与内部 `[data-lang-option]` 激活态。
  - 在 [global.css](src/styles/global.css) 中删除旧 `.sidebar-lang*` 规则（含桌面/移动端首页独立覆写），新增 `.nav-lang` / `.nav-lang-option` / `.nav-lang-sep` 同级样式；在 [styles.css](scripts/local-admin/styles.css) 中为 `.canvas-home-navigation` 补齐对应 `.nav-lang` 样式以保持管理端首页预览一致。
- **验证**：`npm run check`（105 文件 0 errors/0 warnings、6 hints）与 `npm run build`（28 文件校验、56 页静态构建）通过；本地浏览器（`http://localhost:4321`）实测桌面端（1440×900）`/works/research/`（`CONTACT→EN/JP` 与 `ABOUT→WORKS` 间距均为 `36px`，无残留 `.sidebar-lang`，直接点击当前激活态 `EN` / `JP` 文字分别循环切换至 `/ja/works/research/` 与 `/works/research/`）、侧栏切换至 `/about/`（`href` 同步更新为 `/ja/about/` 且 `<a>` 本身未误加 `.active`，点击直达 `/ja/about/`）、桌面首页 `/`（`36px` 间距、封面对比度清晰）、管理端 `/admin/` 首页预览（`CONTACT` 下方 `EN` 加粗、`JP` 弱化），以及移动端（390×844）内页抽屉（`23px` 间距，点击切换并自动收起抽屉）与移动首页（居中 `195.00px`，`23px` 间距）均符合预期。手机真机未实测（未验证）。
- **版本与发布**：前端 1.17.5 / 管理端 1.13.1；未发布或推送。

## 2026-12-20｜修复前台内容群组内小标题下间距被层叠覆盖的回归

- **改动**：在 [global.css](src/styles/global.css) 中将 `.detail-subheading.text-style-subheading` 的默认 `margin: 0 0 var(--text-paragraph-spacing, 12px)` 从第 518 行上移至第 125 行（与其他文本类型默认外边距规则同处），并将第 358 行 `.research-copy > h2` 扩展为 `.research-copy > :is(h2, .detail-subheading)`；不新增 `!important` 或文末补丁，使 `.site-main .research-component-group > *` 与 `.research-copy` 的 `margin: 0` 正常生效，同时保留 [site.json](src/data/content/site.json) 中 `subheading.paddingBottom: 2` 原配置不变。
- **验证**：`npm run build` 通过（`validate:content` 28 文件通过，56 页静态构建成功）；本地浏览器（`http://localhost:4321`）实测桌面端（1440×900）`#research-2507-wall`（盒间距 `0px`，`h2` 高 `24.40px` = `14×1.6 + 2px`）、`#research-2205-fractal`（`h2` 高 `24.40px`，盒间距 `-0.43px` 亚像素误差）、`/works/visual/undesign/`（盒间距 `0px`）、管理画布 `/admin/` `2507-wall`（缩放 `0.52` 下盒间距 `0px`，还原高度 `24.40px`）及移动端（390×844）`#research-2507-wall`（盒间距 `0px`）均与管理画布一致。未执行真机实测与浏览器 `getComputedStyle` 直接读取（沙箱未暴露，通过内联样式、加载样式表层叠及 `boundingBox()` 尺寸核对）。
- **版本与发布**：前端 1.17.4 / 管理端 1.13.0；未发布或推送。

## 2026-12-20｜更正 About 英文与日文自述落款日期为 2024 年 4 月 5 日

- **改动**：将 [about.json](src/data/content/about.json) 中 `biographyEn`（`April 6, 2024` → `April 5, 2024`）与 `biographyJa`（`四月六日` → `四月五日`）的落款日期统一更正为 2024 年 4 月 5 日，与 `biographyZh` 保持一致。
- **验证**：`npm run build` 通过（含 `validate:content` 28 文件校验，56 页静态构建成功）；本地浏览器未重复打开确认（未验证，纯日期字面修改）。
- **版本与发布**：前端 1.17.3 / 管理端 1.13.0；未发布或推送。

## 2026-12-20｜英文版改造阶段 3：非研究作品与 About 英文翻译及 sourceCard 高度溢出修复

- **改动**：
  - 按确认译名与 `language-trilingual-writing-review` / `i18n-sync` 规范，为 [about.json](src/data/content/about.json)（4 条院校/出生地履历 `facts[].textEn` 与 6 段文学体 `biographyEn`）及 20 个含文本非研究作品（Product 13 篇含 `IAlu` 4 篇统一系列导语与注记、`lou`、`hakobi`、`myxomycetes-chair`、`akaaotake`、`taoreruna`、`iki`、`tsuyutama`、`ice`、`sway`；Visual 4 篇；Photography 3 篇含 `one-year` 13 条摄影故事与 `forgotten-umbrella` 36 处分类标签；`fade` 无待译文案；Research Log 7 篇保持原稿未动）补齐内联 `*En` 英文字段。
  - 修复 [global.css](src/styles/global.css) 中 `.media-caption-unit > .source-media-card` 误泄露 `height: 100%` 至独立免责声明卡片的问题，将 `height: 100%` 收窄至 `.free-size-media-item > .media-caption-unit > .source-media-card`，使前台独立 `sourceCard` 在英文或长链接换行时与管理画布一致地自适应增高，消除上下裁切。
- **验证**：
  - 英文完整性与风格脚本审计通过（0 处遗漏译文，0 处 em dash/直引号/禁用赘词，4 篇 `IAlu` 系列导语与注记 100% 一致）；`npm run validate:content`（28 文件通过）、`npm run check`（0 errors/0 warnings）、`npm test`（63/63 通过）、`npm run build`（56 页构建成功）；Node 脚本实测 `about.json` 与全部 21 个非研究作品经 `workToPuckDocument -> puckDocumentToWork -> validateWorkContent` 往返后所有 `*En` 字段 100% 无损保留。
  - 本地浏览器验证桌面（1440×900）与移动端（390×844）的英文前台（`/about/`、`/works/product/`、`ialu-spongelamp`、`ialu-barchair`、`ialu-trolley`、`sway`、`unconventional-concept`、`undesign`、`one-year` 灯箱、`forgotten-umbrella` 灯箱）、日文回归（`/ja/about/`、`/ja/works/product/iki/`、`/ja/works/photography/one-year/`）及管理端 `/admin/`（About `En/Ja`、`IAlu SpongeLamp`、`One Year of Memories`），4 处 `sourceCard` 均无溢出（上下内边距 `+21.96px` 至 `+56.21px`）。管理端界面真实点击「保存」落盘与手机真机实测未执行（未验证）。
- **版本与发布**：前端 1.17.2 / 管理端 1.13.0；未发布或推送。

## 2026-12-20｜英文版改造阶段 2：本地管理端双语编辑与 `*En` 存储校验

- **改动**：
  - 扩展 [media-caption.js](src/lib/content/media-caption.js)、[puck-work-document.js](src/lib/admin/puck-work-document.js) 与 [storage.mjs](scripts/local-admin/storage.mjs)，完整保留并校验作品与 About 中全部可选 `*En` 字段（标题、类型、正文段落、小标题、备注、引用、参数项、站内/站外链接、图片 alt/图注/摄影说明/链接文字、免责声明、履历与英文自述）。
  - 在 [PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx) 与 [styles.css](scripts/local-admin/styles.css) 中新增 `CanvasLocaleContext` 与画布顶栏 `EN / JP` 切换（Research Log 隐藏），所有文本与媒体说明控件按当前画布语言隔离读写日/英字段，未译字段以淡色原文回退提示，免责声明与摄影灯箱预览随语言同步切换。
  - 在 [app.js](scripts/local-admin/app.js) 与 [preview.js](scripts/local-admin/preview.js) 中为 About 编辑器新增 `英文 (En)` 预览与编辑模式（标题仅显示 `LIN YONGQI`，支持编辑 `facts[].periodEn / textEn` 与 `biographyEn`，未填处显示日文参考占位）。
- **验证**：已重启本地 Astro 开发服务（加载新 `storage.mjs`）；`npm run check`（0 errors/0 warnings）、`npm test`（63/63 通过）、`npm run build`（56 页构建成功）；本地浏览器实测 `/admin/` 中 About（`En / Ja / Zh` 切换）、`IAlu SpongeLamp`（`EN / JP` 字段隔离、`SourceCard` 双语预览、轮播等宽无回归）、Research Log（隐藏切换）与 Photography（`一年間の記憶`）全部通过；真实点击保存写入 `*En` 落盘将在阶段 3 翻译时一并实测（未验证）。
- **版本与发布**：前端 1.17.1 / 管理端 1.13.0；未发布或推送。

## 2026-12-20｜全站与管理端升级为自托管 IBM Plex Sans 三语同源切片字体

- **改动**：
  - 从官方 `@ibm/plex-sans@2.0.0`、`@ibm/plex-sans-jp@3.0.0`、`@ibm/plex-sans-sc@1.1.0` 提取 `unicode-range` 按需 `.woff2` 分片（EN 300/300i/400/400i/500/600 仅 Latin1–3+Pi 共 332 KB；JP 300/400/500/600；SC 300/400/500）与 OFL 许可至 `public/fonts/plex/`，生成使用相对路径与 `font-display: swap` 的 `en.css` / `jp.css` / `sc.css`。
  - 在 [SiteLayout.astro](src/layouts/SiteLayout.astro)、[AboutPage.astro](src/components/pages/AboutPage.astro)、[CategoryPage.astro](src/components/pages/CategoryPage.astro)、[global.css](src/styles/global.css)、[locale.js](src/lib/content/locale.js)、[media-caption-style.js](src/lib/content/media-caption-style.js)、[biography-style.js](src/lib/content/biography-style.js)、[SourceCard.astro](src/components/content/SourceCard.astro) 与 [site.json](src/data/content/site.json) 中移除全部 Google Fonts 外链并切换为 `IBM Plex Sans` 三语同源栈（`sc.css` 仅在含中文的 `/ja/about/` 与 Research Log 按需加载）。
  - 在 [index.html](scripts/local-admin/index.html)、[styles.css](scripts/local-admin/styles.css)、[PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx)、[app.js](scripts/local-admin/app.js) 与 [DESIGN.md](DESIGN.md) 中同步切换至自托管 IBM Plex 字体，移除管理端被 CSP 拦截的 Google Fonts `@import`。
- **验证**：`npm run check`（0 errors/0 warnings）、`npm test`（63/63 通过）、`npm run build`（56 页构建成功）；本地浏览器验证 `/contact/`、`/ja/about/`（含点击 Chinese 后懒加载 19 片 `sc/*.woff2`）、`/works/product/ialu-spongelamp/`（含真斜体 `LightItalic-Latin1`）与 `/admin/` 均 0 次请求 Google Fonts，管理端消除 Google Fonts CSP 报错（仅第三方 `@puckeditor/core` 内置 `rsms.me` 样式受 CSP 拦截）；手机真机与 GitHub Pages 子路径部署未实测（未验证）。
- **版本与发布**：前端 1.17.1 / 管理端 1.12.26；未发布或推送。

## 2026-12-20｜英文版改造阶段 1：前台双语静态路由、侧栏切换、英文排版与 UI 文案

- **改动**：
  - 新增共享多语言工具 [locale.js](src/lib/content/locale.js) 与双语 UI 词典 [ui-copy.js](src/lib/content/ui-copy.js)，在 [types.ts](src/lib/content/types.ts) 中扩展 `*En` 可选字段（未翻译字段自动回退原稿，Research Log 保持原文与原字体）。
  - 将 5 类前台页面抽为共享组件（`src/components/pages/`），建立英文默认根路径 `/` 与日文 `/ja/` 两套静态路由（共 56 页）；About 英文版仅展示 `LIN YONGQI` 与英文内容（不渲染语言切换栏），日文版保留 `林永祺 LIN YONGQI` 与日中切换。
  - 在 [site-navigation-markup.js](src/lib/site-navigation-markup.js)、[SiteNavigation.astro](src/components/SiteNavigation.astro)、[navigation.ts](src/scripts/navigation.ts) 与 [global.css](src/styles/global.css) 中于侧栏底部新增 `EN / JP` 语言切换，按语言隔离 `transition:persist`、支持跨页自动同步对应语言链接，并接入首页封面反色与手机首页/抽屉动效。
  - 更新 [SiteLayout.astro](src/layouts/SiteLayout.astro)（`<html lang>`、`hreflang`、`og:locale`）、内容组件（英文优先 `Inter` 字体与左对齐、站内链接自动带语言前缀、免责声明 `SourceCard` 与轮播无障碍文案双语化）及 [photography-lightbox.js](src/lib/content/photography-lightbox.js)（全量灯箱控件双语化）。
- **验证**：`npm run check`（105 文件 0 errors/0 warnings）、`npm test`（63/63 通过）、`npm run build`（56 页构建成功）；本地浏览器验证桌面（1440×900）与移动端（390×844）的 `/`、`/about/`、`/ja/about/`、`/works/product/ialu-spongelamp/`、`/ja/works/product/ialu-spongelamp/`、`/works/photography/one-year/`（灯箱英文文案）及 `/works/research/`，无控制台报错；阶段 2 管理端编辑与阶段 3 正文英文翻译尚未开始（未验证）。
- **版本与发布**：前端 1.17.0 / 管理端 1.12.25；未发布或推送。

## 2026-12-20｜修复管理端横排群组内轮播图比例自锁为 1:1 的问题

- **改动**：在 [layout-group.js](src/lib/content/layout-group.js) 的 `aspectRatio` 中补充对 `data-layout-video-frame` 与 `[data-fixed-layout-carousel], [data-fixed-layout-carousel] .puck-image-viewport` 的过滤，避免后台轮播图在图片加载后读回自身写入的 `--layout-carousel-ratio` 兜底值 `1`；同时在 `mediaRatio` 中为后台轮播图补充 `.puck-image-viewport img[src]` 回退选择器，兼容手机画板不渲染缩略图栏的场景。
- **验证**：`npm run build` 通过（28 页构建成功）；本地浏览器对照检查 `IAlu SpongeLamp` 的管理画布（桌面与手机画板）及前台页面（1440×900 桌面与 390×844 移动端），两组含轮播的横排群组均恢复为 `--layout-carousel-ratio: 0.6667`、`50% : 50%` 等宽且无左右留白；更换轮播首图动态重算未实机操作验证（未验证）。
- **版本与发布**：前端 1.16.6 / 管理端 1.12.25；未发布或推送。

## 2026-12-06｜第三批收尾：为后台保留的 `!important` 补齐同行原因注释

- **改动**：为 [styles.css](scripts/local-admin/styles.css) 中保留的 73 行 `!important` 规则逐行补充注释原因（区分覆盖 `@puckeditor/core` 第三方样式与覆盖内联/高权重状态样式），符合 CSS 编写规范。
- **验证**：`npm run build` 通过（28 页构建成功）；仅增补注释，无样式行为变更。
- **版本与发布**：前端 1.16.6 / 管理端 1.12.24；未发布或推送。

## 2026-12-06｜修复手机端横向滚动组图片不显示问题

- **改动**：在 [scroll-reveal.ts](src/scripts/scroll-reveal.ts) 的 `REVEAL_SELECTOR` 中加入 `.site-main [data-mobile-layout="scroll"]`，使横向滚动容器作为整体触发入场动画，避免横向溢出视口的子图停留在 `opacity: 0`；在 [global.css](src/styles/global.css) 中为 3 处覆盖 `layout-group.js` 内联 `width/height/flex` 的手机端 `[data-layout-item]` 规则恢复 `!important` 并注明原因。
- **验证**：`npm run build` 通过（28 页构建成功）；手机真机 `lou` 等作品页待用户刷新确认（未验证）。
- **版本与发布**：前端 1.16.6 / 管理端 1.12.24；未发布或推送。

## 2026-12-06｜第二批 CSS `!important` 根因清理（前台 `global.css` -47 处）

- **改动**：在 [global.css](src/styles/global.css) 中为手机端隐藏与布局覆写规则统一补齐 `.site-main` 前缀权重，清除 `research-component-group`、`layout-side-items`、`photographyGallery2` 与 `.admin-entry` 中的自有互搏 `!important`，前台 `!important` 从 79 处降至 32 处（净减 47 处；保留无障碍降级、视图过渡及覆盖内联 `style` 的必要规则以防视觉回归）。
- **验证**：`npm run build` 通过（28 页构建成功）；桌面与手机真机前台视觉验收待用户刷新确认（未验证）。
- **版本与发布**：前端 1.16.5 / 管理端 1.12.24；未发布或推送。

## 2026-12-06｜第一批 CSS `!important` 根因清理（后台 `styles.css` -100 处）

- **改动**：在 [styles.css](scripts/local-admin/styles.css) 中合并/删除重复打架规则（`.canvas-cover-image`、`select` 旧规则、`.canvas-category-header`、`.canvas-zoom-value`、`.admin-topbar` 按钮尺寸），为首页画布 Hero/导航补齐 `.admin-canvas` 作用域前缀，为手机画布布局规则统一补齐 `.puck-work-preview` 前缀，将后台 `!important` 从 210 处降至 110 处（净减 100 处）。
- **验证**：`npm run build` 通过（28 页构建成功）；管理端浏览器视觉验收待用户刷新确认（未验证）。
- **版本与发布**：前端 1.16.4 / 管理端 1.12.24；未发布或推送。

## 2026-12-06｜修复后台组件编辑器交互打架、半成品 Bug 与死代码

- **改动**：在 [PuckWorkEditor.jsx](src/components/admin/PuckWorkEditor.jsx) 中统一 `CanvasPopoverAction` 的 `Escape` 拦截并在 `useCanvasGroupSelection` 与 `PuckDispatchBridge` 中补齐弹窗白名单；将 `PuckFreeSizeGroup` 内联 `ref` 抽为独立 `FreeSizeSelectItemButton` 组件避免 `registerOverlayPortal` 泄漏；排除 `videoEmbed` 外层重复操作栏；将多图组合轮播项的 `supportsCrop` 收敛为仅单图可用；为 `PhotographyGalleryCanvas` 拖拽排序补齐空文本校验。在 [template-transition.js](src/lib/admin/template-transition.js) 中对齐 `splitDetail` 边界判定（补上 `displayHeight` 与 `blockIndent`）。清理 [CanvasActionMenu.jsx](src/components/admin/CanvasActionMenu.jsx)、[puck-work-document.js](src/lib/admin/puck-work-document.js) 与 [app.js](scripts/local-admin/app.js) 中的不可达死代码。
- **验证**：`npm run check`（0 errors/0 warnings）、`npm test`（63/63 通过）、`npx knip`（0 问题）、`npm run build`（28 页构建通过）；浏览器管理端实机交互待用户刷新验证（未验证）。
- **版本与发布**：前端 1.16.4 / 管理端 1.12.23；未发布或推送。

## 2026-12-06｜清理废弃目录、压缩动图、前台脚本懒加载与重复代码合并

- **改动**：删除历史遗留的 `backups/` 与 `studio/` 目录；使用 `ffmpeg` 将 `public/images/works/product/gif.gif`（8.1MB）转为 1280×720 动图 [gif.webp](public/images/works/product/gif.webp)（393KB）并更新 [ice.json](src/data/content/works/product/ice.json)；在 [\[slug\].astro](src/pages/works/%5Bcategory%5D/%5Bslug%5D.astro) 与 [SiteLayout.astro](src/layouts/SiteLayout.astro) 中将 `photography-lightbox.js`、`work-masonry.js`、`research-articles.ts` 改为按 DOM 存在条件动态导入（`_slug_` 脚本 11KB → 1.5KB，`SiteLayout` 脚本 13KB → 9.0KB）；抽取共享裁剪样式 [image-crop-style.ts](src/lib/content/image-crop-style.ts)、轮播控制条与箭头 SVG 组件 [CarouselControls.astro](src/components/content/CarouselControls.astro)，并合并 [local-admin-integration.mjs](scripts/local-admin-integration.mjs) 中的 `readRequestBuffer` 流读取逻辑。
- **验证**：`npm run check`（93 文件 0 errors/0 warnings/0 hints）、`npm test`（63/63 通过）、`npx knip`（0 问题）、`npm run build`（28 页构建成功）；浏览器与真机交互未验证。
- **版本与发布**：前端 1.16.4 / 管理端 1.12.22；未发布或推送。

## 2026-12-03｜固定标签页标题与补充社交分享卡片图片

- **改动**：在 [SiteLayout.astro](src/layouts/SiteLayout.astro) 中将 `<title>` 固定为 `siteSettings.siteTitle || 'LIN YONGQI'`（不再随作品/页面标题拼接）；将用户提供的分享图保存至 [og-image.jpg](public/images/brand/og-image.jpg)，并在 `<head>` 中补充 `og:image`、`twitter:card`（`summary_large_image`）与 `twitter:image`。
- **验证**：`npm run build` 通过（28 个页面构建成功）；社交平台实际抓取卡片效果未验证（需部署公网后测试）。
- **版本与发布**：前端 1.16.3 / 管理端 1.12.21；未发布或推送。

## 2026-12-02｜补齐多图组合排版等媒体模块的滚动入场动画

- **改动**：在 [scroll-reveal.ts](src/scripts/scroll-reveal.ts) 的 `REVEAL_SELECTOR` 中补充 `.site-main figure.detail-media-composition-item`、`.site-main .detail-wide-media` 与 `.site-main .free-size-video`，覆盖 `mediaComposition` 多图组合排版（如 `hakobi` 作品详情页）中的图片与宽幅/视频媒体项。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；浏览器与手机真机 `hakobi` 详情页动画待用户刷新确认（未验证）。
- **版本与发布**：前端 1.16.2 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜首屏可见图片模块同步纳入入场动画

- **改动**：调整 [scroll-reveal.ts](src/scripts/scroll-reveal.ts)，首屏已可见的图片模块不再直接跳过动画，而是先置为 `hidden` 再经双 `requestAnimationFrame` 按 `40ms` 错落（上限 `240ms`）执行相同的 `28px` 上浮淡入动画，使打开页面与向下滚动的视觉节奏保持一致（仍为单次触发）。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；浏览器与手机真机首屏入场观感待用户刷新确认（未验证）。
- **版本与发布**：前端 1.16.1 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜新增全站图片模块滚动入场动画

- **改动**：新增 [scroll-reveal.ts](src/scripts/scroll-reveal.ts) 并在 [SiteLayout.astro](src/layouts/SiteLayout.astro) 中引入，在 [global.css](src/styles/global.css) 中新增 `[data-scroll-reveal]` 动画样式。覆盖 Works / Visual / Photography 等所有分类列表卡片（`.work-card`）、各作品详情页图片与视频模块（`.detail-image`、`.detail-image-pair > figure`、`.detail-image-carousel`、`.split-detail-image`、`.article-detail-image`、`.photography-detail-image`、`.free-size-media-frame`、`.detail-video`）及 About 人像（`.portrait`）；首屏已可见元素直接展示，视口下方元素首次滑入时以 `28px` 上浮（`650ms cubic-bezier(0.22, 1, 0.36, 1)`）+ 淡入（`550ms ease-out`）单次播放（同批 `40ms` 轻错落，上限 `200ms`），自动兼容 Astro `ClientRouter` 切页与 `prefers-reduced-motion`。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；桌面与手机浏览器滚动手感待用户实测（未验证）。
- **版本与发布**：前端 1.16.0 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜修复摄影灯箱“查看更多”打开时顶部变不透

- **改动**：在 [global.css](src/styles/global.css) 的 `@media(max-width:1024px)` 中将 `.photography-lightbox-reader` 的 `background` 设为 `transparent`（移除 `position: fixed; inset: 0` 的 `rgba(251,251,250,.55)` 全屏有色遮罩），改由 `.photography-lightbox:has(.photography-lightbox-reader[data-open="true"]) .photography-lightbox-stage` 降至 `opacity: .45` 保留焦点层次。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iPhone iOS 26 Safari 真机待实测（未验证）。
- **版本与发布**：前端 1.15.22 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜摄影灯箱打开时隐藏移动端顶部栏

- **改动**：在 [global.css](src/styles/global.css) 中新增 `body:has(.photography-lightbox) .mobile-topbar{display:none}`，在摄影灯箱打开期间隐藏固定顶部栏，消除右上角 Logo 被毛玻璃模糊透出的黑块并解除固定顶栏对顶部的遮挡。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iPhone iOS 26 Safari 真机待实测（未验证）。
- **版本与发布**：前端 1.15.21 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜修复收起态侧边栏阴影渗入页面左侧

- **改动**：在 [global.css](src/styles/global.css) 的 `@media(max-width:720px)` 与 `@media(min-width:721px) and (max-width:1024px)` 中，将 `.sidebar` 的 `box-shadow: 10px 0 38px #00000012` 移至 `.sidebar.is-open`，收起态设为 `box-shadow: none`，避免收起时 `translateX(-105%)` 仍向屏幕左侧渗出阴影并与 `.mobile-topbar` 形成分界。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；浏览器与真机视觉待用户刷新确认（未验证）。
- **版本与发布**：前端 1.15.20 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜内页移动端顶部栏改为纯不透明白色

- **改动**：在 [global.css](src/styles/global.css) 中将 `body:not(:has(.home-hero)) .mobile-topbar` 的背景由 `rgba(251,251,250,.92)` 改为纯不透明 `#fbfbfa`，并移除 `backdrop-filter: blur(8px)` 与 `-webkit-backdrop-filter: blur(8px)`。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；手机真机视觉未验证（未验证）。
- **版本与发布**：前端 1.15.19 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜首页展开菜单全屏模糊适配与摄影灯箱顶部延伸

- **改动**：在 [global.css](src/styles/global.css) 中将移动端首页（`<=1024px`）展开菜单的模糊与半透明白膜从 `.sidebar::before`（`fixed`）改为直接作用在 `.home-hero > img`（`filter: blur(6px)`）与 `.home-hero::after`（随 `.home-hero` 上下延伸 `180px`），避免展开菜单时 Safari 上下工具栏退化为实心灰条；在 [photography-lightbox.js](src/lib/content/photography-lightbox.js) 中将毛玻璃背景层顶部由 `Math.max(0, scrollY - 120)` 调整为 `scrollY - 180`、高度补齐为 `+360`，以向上延伸覆盖顶部地址栏背后；内页保持原有白色顶部栏不变；在 [astro.config.mjs](astro.config.mjs) 中放行 `.local` 开发主机名。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iPhone iOS 26 Safari 真机展开首页菜单与摄影灯箱顶部透出效果待实测（未验证）。
- **版本与发布**：前端 1.15.18 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜适配移动端首页 iOS 26 Safari 上下工具栏全透

- **改动**：调整 [SiteLayout.astro](src/layouts/SiteLayout.astro) 仅在非首页输出 `<meta name="theme-color" content="#fbfbfa" />`；调整 [global.css](src/styles/global.css) 在 `max-width: 1024px` 下将 `body.home-layout .home-hero` 从 `position: fixed` 改为文档流 `height: calc(100dvh + 360px)`、`touch-action: none`、底色 `#171717` 并清空 `.site-main` 内边距，同时将首页收起态 `.sidebar::before` 的 `backdrop-filter` 设为 `none`（仅 `.is-open` 启用）；在 [home-carousel.ts](src/scripts/home-carousel.ts) 中新增移动端 `180px` 瞬时预滚与滚动/尺寸变更锁定逻辑（随 `AbortController` 在路由切离首页时自动卸载）。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iPhone iOS 26 Safari 真机上下工具栏全透与左右滑切封面未验证（未验证）。
- **版本与发布**：前端 1.15.17 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜完成媒体瘦身（P0-6/P1-1/P1-2）与回收站媒体隔离（P1-6）

- **改动**：按用户确认执行 P0-6（清空 `src/data/content/trash/` 5 份测试作品及 19 个独占媒体，释放 18.98 MB）、P1-2（合并 17 组活跃重复图片、更新 14 份内容 JSON 并删除 17 个重复文件，释放 5.75 MB）、P1-1（将 `iki.mp4`、`dsc-2512-post.mp4`、`dsc-3268.mp4`、`video.mp4` 原版备份至 `临时图片库/original-videos-backup/` 后替换为 1080p 压制版，保留 `gif.gif` 与 `ice.json` 原样不动，并删除临时脚本 `compress-media-preview.sh`）、P1-6（改造 `scripts/local-admin/storage.mjs` 将移入回收站的独占媒体隔离至 `.local-admin/trash-media/`，恢复时迁回、上传自动避让、prune 自动隔离，并新增 `scripts/local-admin-trash-media.test.mjs`）。
- **验证**：`npm test` 通过（20 个测试文件 / 63 个用例全通过）；`npm run check` 通过（0 errors / 0 warnings / 0 hints）；`npx --yes knip --no-progress` 0 告警通过；`npm run build` 通过（28 个作品内容校验通过，28 个静态页面构建完成，`dist/` 总体积由 451 文件 / 449.00 MB 降至 415 文件 / 221.32 MB，-50.7%）；已重启本地 Astro 开发服务（`http://127.0.0.1:4321`）并核验 `/admin/`、`/__local-admin/api/content`、`/__local-admin/api/trash`（`{"entries":[]}`）与 `/works/product/iki/` 均返回 HTTP 200；浏览器页面视觉与视频播放未手工点击验证（未验证）。
- **版本与发布**：前端 1.15.16 / 管理端 1.12.21；未发布或推送

## 2026-12-02｜执行 P0 代码与配置清理并补齐测试与 knip 工程配置

- **改动**：按 `AUDIT_REPORT.md` 执行 P0-1/2/3/5/7（未动 `backups/`、回收站及媒体文件）：在 `astro.config.mjs` 中将 `@astrojs/react` 包装为仅 `dev` 加载并移除 `sitemap` 的 `/preview` 过滤；删除重复的 `src/pages/sitemap.xml.ts` 与 `public/.assetsignore`；移除 `SiteLayout.astro` 与 `public/robots.txt` 中废弃的 `preview` 逻辑；清理 `mobile-override.js`、`media-caption.js`、`types.ts` 中的 1 处死导出与 9 处冗余 `export`（保留 6 处单测导出），并修复 `PuckWorkEditor.jsx`、`photography-lightbox.js`、`scripts/local-admin/app.js` 的 4 条 `astro check` 提示；在 `package.json` 补齐 `vite` devDependency 与 `npm test` 脚本并同步 `package-lock.json`，新增 `knip.json`。
- **验证**：`npm test` 通过（19 个测试文件 / 59 个用例全通过）；`npm run check` 通过（0 errors / 0 warnings / 0 hints）；`npx --yes knip --no-progress` 0 告警通过；`npm run build` 通过（28 个静态页面，`dist/_astro/` JS 从 269.0 KB / gz 85.18 KB 降至 53.37 KB / gz 18.56 KB，零 `client.*.js`）；本地开发服 `http://127.0.0.1:4321/admin/` 与 `PuckWorkEditor.jsx` 均返回 HTTP 200；真机浏览器交互未测试（未验证）。
- **版本与发布**：前端 1.15.15 / 管理端 1.12.20；未发布或推送

## 2026-12-02｜全项目代码冗余与健康度体检并生成 AUDIT_REPORT.md

- **改动**：不修改业务代码，运行命令行统计、`knip`、`jscpd`、`madge`、`astro check`、`npm run build` 及静态资源/依赖图自检脚本，从 6 个维度完成全仓体检并在根目录生成 `AUDIT_REPORT.md`。
- **验证**：`npm run build` 通过（28 个作品内容校验通过，28 个静态页面构建完成）；`npm run check` 通过（0 errors / 0 warnings / 4 hints）；`git status` 确认无业务代码与 `package.json` 改动；页面视觉表现未变更（未验证）。
- **版本与发布**：前端 1.15.14 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜将灯箱毛玻璃背景拆分为文档流 absolute 独立层以覆盖底部导航栏下方

- **改动**：在 `src/lib/content/photography-lightbox.js` 与 `src/styles/global.css` 中将毛玻璃背景层拆分为独立的文档流 `position: absolute` 元素 `.photography-lightbox-backdrop`（`z-index: 999`，根据 `scrollY` 与 `Math.max(window.innerHeight, window.screen.height, clientHeight) + 320` 动态定位，在 `resize` 时同步更新并在关闭时移除），前景容器 `.photography-lightbox` 保持 `position: fixed; background: transparent` 承载关闭按钮、图片舞台与说明抽屉，绕开 iOS Safari 在底部导航栏唤醒时对 `position: fixed` 合成层的视口裁剪限制。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.14 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜将摄影灯箱容器从原生 dialog 改为普通 fixed 浮层以绕开 Safari Top Layer 裁剪

- **改动**：将 `src/lib/content/photography-lightbox.js` 中的灯箱根节点从 `<dialog>`（`showModal()` Top Layer）替换为普通 `<div role="dialog" aria-modal="true">`，移除 `showModal()`/`close()`/`cancel` 依赖并保留键盘 `Escape`/左右切换与空白点击关闭逻辑；在 `src/styles/global.css` 中将选择器改为 `.photography-lightbox`，直接由普通 `position: fixed; inset: 0; height: 100lvh` 容器承担半透明白底与 `backdrop-filter: blur(14px)`，解决 iOS Safari Top Layer 在底部导航栏上方强制裁剪导致导航栏下方无毛玻璃的根因。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.13 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜将灯箱毛玻璃移回 dialog::backdrop 以覆盖底部导航栏区域

- **改动**：在 `src/styles/global.css` 中将摄影灯箱的半透明白底与 `backdrop-filter: blur(14px)` 从 `dialog.photography-lightbox` 本体移回 `dialog.photography-lightbox::backdrop`（同时为 `::backdrop` 指定 `position: fixed; inset: 0; width: 100vw; height: 100vh; height: 100lvh`），并将 `dialog.photography-lightbox` 本体设为 `background: transparent`，避免之前 `1.15.10` 将 `::backdrop` 设为透明后在 iOS Safari 底部导航栏唤醒时导航栏区域缺失毛玻璃。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.12 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜使用 100lvh 强制灯箱毛玻璃覆盖 Safari 底部导航栏下方

- **改动**：在 `src/styles/global.css` 中将 `dialog.photography-lightbox` 的高度从 `100vh` 升级为 `100lvh`（保留 `100vh` 兜底），避免 iOS Safari 在导航栏唤醒状态下打开 `<dialog>` 时将 `100vh` 裁剪在导航栏上方导致底部无毛玻璃。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.11 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜修复 iOS Safari 灯箱毛玻璃裁剪与手滑唤醒导航栏问题

- **改动**：在 `src/styles/global.css` 中将毛玻璃背景（`background: rgb(255 255 255 / .78)` 与 `backdrop-filter: blur(14px)`）从 `dialog.photography-lightbox::backdrop` 移至 `dialog.photography-lightbox` 自身（`::backdrop` 设为透明），避免 iOS Safari 对 Top Layer `::backdrop` 裁剪导致底部露出清晰原图；同时为 `dialog.photography-lightbox` 增加 `touch-action: none; overscroll-behavior: contain`，防止手指在灯箱上滑动时唤醒 Safari 底部导航栏。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.10 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜修复摄影灯箱 JS 使用 window.innerHeight 导致的缩放跳动

- **改动**：在 `src/lib/content/photography-lightbox.js` 的 `resizeFrame()` 中将高度基准从 `window.innerHeight` 改为 `stage.clientHeight || window.innerHeight`，使 JS 计算的图片尺寸与 `.photography-lightbox-stage` 的 `100svh` 保持一致，避免 iOS Safari 工具栏显隐触发 `resize` 时图片大小跳动。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现及用户反馈的新 bug 待确认（未验证）。
- **版本与发布**：前端 1.15.9 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜分离摄影灯箱背景层与图片舞台高度基准

- **改动**：在 `src/styles/global.css` 中将 `dialog.photography-lightbox` 高度设为 `100vh`（让毛玻璃 `::backdrop` 完整延伸至 iOS Safari 底部导航栏下方，消除水平截断线），同时将 `.photography-lightbox-stage` 设为 `inset: 0 0 auto; height: 100svh`（配合 `.photography-lightbox-frame` 的 `max-height: calc(100svh - 76px)`），保持图片在安全区域内居中且不随工具栏显隐缩放跳动。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.8 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜将摄影灯箱高度基准回退至 100svh

- **改动**：在 `src/styles/global.css` 中将 `dialog.photography-lightbox` 的高度与 `.photography-lightbox-frame` 的 `max-height` 从 `100vh` 回退至 `100svh`（保留 `100vh` 作为旧浏览器兜底）。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）。
- **版本与发布**：前端 1.15.7 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜将摄影灯箱高度基准改为 100vh（真机对比测试）

- **改动**：在 `src/styles/global.css` 中将 `dialog.photography-lightbox` 的高度改为 `100vh`，并将 `.photography-lightbox-frame` 的 `max-height` 改为 `calc(100vh - 76px)`，供 iOS Safari 真机对比测试。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.6 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜固定摄影灯箱高度基准为 100svh

- **改动**：在 `src/styles/global.css` 中将 `dialog.photography-lightbox` 的 `height: 100dvh` 改为 `height: 100svh`，并将 `.photography-lightbox-frame` 的 `max-height: calc(100dvh - 76px)` 改为 `max-height: calc(100svh - 76px)`，避免 iOS Safari 地址栏与底部导航栏显隐时图片尺寸发生缩放跳动。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；iOS Safari 真机表现待实测（未验证）。
- **版本与发布**：前端 1.15.5 / 管理端 1.12.19；未发布或推送

## 2026-11-30｜修复摄影灯箱退出后图片残留黑色选定框

- **改动**：在 `src/lib/content/photography-lightbox.js` 的 `finish()` 中移除退出灯箱时强制调用 `returnFocus.focus({ preventScroll: true })` 的逻辑，避免关闭灯箱（点击或按 Esc）后触发 `.photography-lightbox-trigger:focus-visible` 导致图片残留黑色选定框。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；浏览器交互效果待页面实测（未验证）。
- **版本与发布**：前端 1.15.4 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜修复代码审查发现的移动端手感、动效与性能问题

- **改动**：在 `src/styles/global.css` 中将 `.photography-lightbox-read-more` 改为 `inline-block` 使 `:active` 按压缩放生效，将多处裸 `:hover` 包裹进 `@media (hover: hover) and (pointer: fine)` 消除触屏粘滞，为手机端灯箱关闭按钮补齐 `env(safe-area-inset-*)`，将残余 `100vh`/`72vh` 升级为 `100svh`/`72dvh`，并统一侧栏子菜单展开缓动曲线；在 `src/lib/content/photography-lightbox.js` 中用 `requestAnimationFrame` 合并 `resize` 重排，并单独处理 `pointercancel` 防止手势中断时误关阅读抽屉；在 `src/scripts/home-carousel.ts` 中将 `resize` 监听绑定到 `carouselAbort.signal` 避免切页后常驻。
- **验证**：`npm run build` 通过（28 个静态页面构建完成）；手机真机手感与连续 resize 表现待实测（未验证）。
- **版本与发布**：前端 1.15.3 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜移除摄影放大窗完整说明阅读框的关闭按钮与描边

- **改动**：在 `src/lib/content/photography-lightbox.js` 与 `src/styles/global.css` 中，移除完整说明阅读框的关闭按钮（`.photography-lightbox-reader-close`）并去掉桌面及移动端面板的描边（`border: 0`），同时将桌面阅读框四边内边距统一为 `28px`（点空白或按 `Esc` 即可关闭，手机端仍支持下拉关闭）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；页面视觉待刷新确认（未验证）。
- **版本与发布**：前端 1.15.2 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜摄影放大窗 Read more 调整至第 3 行行内并距行尾留 3 字符空间

- **改动**：在 `src/lib/content/photography-lightbox.js` 与 `src/styles/global.css` 中，将 `Read more` 按钮改为内联排布在说明段落 `<p>` 内部，并设置 `margin: 0 3em 0 0`（在行尾预留 3 个字符宽度）；超长时通过快速二分截断算法在 `… ` 后精确落位在第 3 行内，桌面与移动端均不再掉到第 4 行行首。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；桌面与手机端视觉待刷新确认（未验证）。
- **版本与发布**：前端 1.15.1 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜摄影放大窗说明改为三端统一 3 行截断 + Read more 纸白阅读层

- **改动**：在 `src/lib/content/photography-lightbox.js` 与 `src/styles/global.css` 中，移除原手机端底部居中触发箭头，改为桌面/平板/手机三端统一的图片下方 `>` 展开开关 + 最多 **3 行**截断（`-webkit-line-clamp: 3`），仅在实际超出 3 行时自动显示 `Read more` 按钮；点击 `Read more` 后，桌面端弹出居中极简纸白阅读框（`max-width: 540px`、`#fbfbfa`、`1px solid #d8d8d6`、右上角细线 `×`、`200ms` 缓出），手机/平板端弹出纸白底部抽屉（`max-height: 60dvh`、`380ms cubic-bezier(0.32, 0.72, 0, 1)` + 1:1 跟手下拉关闭 + 底部安全区适配）；按 `Esc` 或点击遮罩空白处优先关闭阅读层。
- **验证**：`npm run check`（0 errors, 0 warnings）与 `npm run build`（28 个内容文件与 28 个静态页面）全部通过；桌面与手机真机视觉及手势待实测（未验证）。
- **版本与发布**：前端 1.15.0 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜手机原生体验补齐与按钮按压反馈优化

- **改动**：在 `src/layouts/SiteLayout.astro` 为 `viewport` 补加 `viewport-fit=cover` 使 iOS `env(safe-area-inset-*)` 生效；在 `src/styles/global.css` 为 `html` 增加 `-webkit-tap-highlight-color: transparent` 与 `-webkit-text-size-adjust: 100%`，为 `a, button` 增加 `touch-action: manipulation`，为 `button` 增加 `user-select: none`，将 `.site-main` 改为 `min-height: 100svh`，将 `.detail-image-carousel-controls button:hover` 缩放包裹进 `@media (hover: hover) and (pointer: fine)`，删除未使用的 `@keyframes hero-appear`，并为交互按钮补上 `120ms cubic-bezier(0.23, 1, 0.32, 1)` 的 `:active` 按压缩放反馈。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；手机真机触控与安全区效果待实测（未验证）。
- **版本与发布**：前端 1.14.2 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜为手机/平板端首页 Logo 展开导航栏补齐协同过渡动画

- **改动**：在 `src/styles/global.css` 的 `@media(max-width:1024px)` 首页侧栏规则中，移除 `display: none` 硬切，改为纯 GPU 属性（`transform` + `opacity`）协同动画：`.brand` 从居中平滑上移（`280ms cubic-bezier(0.23, 1, 0.32, 1)`），`nav` 延迟 `40ms` 淡入并上移 `12px`（`260ms`），`.sidebar-note` 延迟 `70ms` 淡入（`220ms`）；收起时全部去掉延迟同步退场（`160–180ms`），且随时可打断反向。
- **验证**：`npm run build` 通过（28 个内容文件与 28 个静态页面构建完成）；手机真机实测待用户刷新确认（未验证）。
- **版本与发布**：前端 1.14.1 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜摄影放大窗手机/平板端说明改为纸白底部抽屉面板并支持下拉关闭

- **改动**：在 `src/lib/content/photography-lightbox.js` 与 `src/styles/global.css` 中，针对 `≤ 1024px` 视口实现方案 B：底部居中新增 `44×44px` 触控热区的极细向上箭头触发按钮；点击后从底部滑出不透明纸白 `#fbfbfa` + 顶部 `1px solid #d8d8d6` 细线直角面板（`380ms cubic-bezier(0.32, 0.72, 0, 1)`，最高 `50dvh` 内部独立滚动并适配底部安全区）；面板顶部居中提供 `32×3px` 拖拽条，支持点击收起与 1:1 跟手下拉关闭（下滑超过高度 `40%` 或速度 `> 0.45px/ms` 自动收起，向上过拖 `0.2×` 阻尼）；桌面端（`> 1024px`）保持原样不变。
- **验证**：`npm run check`（0 errors, 0 warnings）与 `npm run build`（28 个内容文件与 28 个静态页面）全部通过；手机真机手势手感待实测（未验证）。
- **版本与发布**：前端 1.14.0 / 管理端 1.12.19；未发布或推送

## 2026-11-29｜修复放大窗关闭按钮、抽屉顶栏阴影、研究日志灰线残留与全站中日文避头尾

- **改动**：在 `src/lib/content/photography-lightbox.js` 与 `src/styles/global.css` 中，将摄影放大窗关闭按钮由文本 `×` 改为 Lucide `x` SVG（线宽 `1.5`），并将弹窗打开时的初始焦点设为 `<dialog>` 以消除初始焦点黑框；在 `src/styles/global.css` 中为非首页手机/平板 `.mobile-topbar` 增加抽屉打开时的上移淡出过渡（`240ms cubic-bezier(0.23, 1, 0.32, 1)`）；将 `.research-item::before` 定位改为 `inset: -1px 0 auto` 严丝合缝覆盖原有灰线；为全站 `body` 统一开启 `line-break: strict`、`hanging-punctuation: allow-end`、`overflow-wrap: break-word`（替换原 `anywhere`）及标题 `text-wrap: balance`。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；浏览器与手机端实测未执行（未验证）。
- **版本与发布**：前端 1.13.29 / 管理端 1.12.19；未发布或推送

## 2026-11-28｜修复前台动效审查项（去 font-weight 过渡、消除 backdrop-filter 动画与曲线收紧）

- **改动**：在 `src/styles/global.css` 中移除 `.nav-link` 与首页侧栏链接的 `font-weight` 过渡；将 `.work-image-wrap img` 过渡收紧至 `240ms cubic-bezier(0.23, 1, 0.32, 1)` 并用 `@media (hover: hover) and (pointer: fine)` 隔离 `.work-card:hover img`；将移动端首页 `.sidebar` 改为固定 `backdrop-filter: blur(6px)` 伪元素并仅动画 `opacity`；将移动/平板侧边抽屉曲线改为 `320ms cubic-bezier(0.32, 0.72, 0, 1)`；将 `.research-item::before` 收紧至 `240ms`；优化 `@media (prefers-reduced-motion: reduce)` 仅关闭位移动画、保留 `150ms` 温和透明度与颜色过渡。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；浏览器/真机动画手感未实测（未验证）。
- **版本与发布**：前端 1.13.28 / 管理端 1.12.19；未发布或推送

## 2026-11-28｜修复 ponytail-audit 体检项：类型错误、原子写入、50MB 视频上限与存储测试

- **改动**：在 `src/lib/content/photography-gallery-layout.js` 中为 `PhotographyGalleryItem` 补全 `width`/`height` 类型声明；在 `scripts/local-admin/storage.mjs` 中将 `atomicJsonWrite` 临时文件名由 `Date.now()` 改为 `randomUUID()` 避免同毫秒 `EEXIST` 冲突，并将 `MAX_VIDEO_BYTES` 由 200MB 调整为 50MB；新增 `scripts/local-admin/storage.test.mjs` 覆盖 50MB 上限、路径防穿越、并发版本冲突 `409` 与媒体保护；清理 `about.astro`、`contact.astro`、`CanvasActionMenu.jsx`、`photography-lightbox.js` 与 `PuckWorkEditor.jsx` 中的未用变量与冗余 `await`。
- **验证**：`node --test scripts/local-admin/storage.test.mjs` 4/4 通过；`npm run check` 0 errors 0 warnings；`npm run build` 通过（28 个内容文件与 28 个静态页面全部构建完成）；本地开发服务需重启以加载 `storage.mjs` 改动（未重启）。
- **版本与发布**：前端 1.13.27 / 管理端 1.12.19；未发布或推送

## 2026-11-28｜回退手机版摄影放大窗图片上移改动

- **改动**：回退 `src/styles/global.css` 中 `@media(max-width:720px)` 下 `.photography-lightbox-layout` 的 `top:38%` 定位与 `.photography-lightbox-frame` 的 `max-height:64dvh`，恢复原有全屏居中布局。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build`）。
- **版本与发布**：前端 1.13.21 / 管理端 1.11.8；未发布或推送

## 2026-11-28｜手机版摄影放大窗图片整体上移至屏幕垂直 38% 处

- **改动**：在 `src/styles/global.css` 的 `@media(max-width:720px)` 中，将 `.photography-lightbox-layout` 设为 `position:fixed; left:50%; top:38%; transform:translate(-50%,-50%)`，使图片中心点位于屏幕垂直 `38%` 处（35%–40% 区间）；同时将 `.photography-lightbox-frame` 最大高度设为 `64dvh`，避免竖图顶部超出屏幕并为下方说明文字留出空间。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build` 与真机实测）。
- **版本与发布**：前端 1.13.22 / 管理端 1.11.8；未发布或推送

## 2026-11-27｜「缩放基点」三点图标改为实心圆点

- **改动**：在 `src/components/admin/ImageHoverSettings.jsx` 中为「缩放基点」图标的 3 个 `<circle>` 补加 `fill="currentColor"`，修复全局 `fill: none` 导致 `r="2"` 放大圆点呈空心的问题。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.26 / 管理端 1.12.18；未发布或推送

## 2026-11-27｜调整「缩放基点」图标对应圆点至 2 倍并拉开间距

- **改动**：在 `src/components/admin/ImageHoverSettings.jsx` 中将「缩放基点」三点图标的对应方向圆点半径由 `1.25` 调整为 `2`（放大至 2 倍），同时将三点水平位置由 `5 / 12 / 19` 拉开至 `4.5 / 12 / 19.5`，保证放大后与邻近点间距均衡不拥挤。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.26 / 管理端 1.12.17；未发布或推送

## 2026-11-27｜图片悬停「缩放基点」改为三点图标按钮组

- **改动**：在 `src/components/admin/ImageHoverSettings.jsx` 与 `scripts/local-admin/styles.css` 中，将「缩放基点」下拉框替换为 3 个并排的 `admin-icon-button`（左中 / 居中 / 右中），基于 Lucide `ellipsis` 三点图标并将对应方向的圆点半径放大至 `1.25` 倍（`r="1.25"`），激活态为黑底白图标 `#202020`。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.26 / 管理端 1.12.16；未发布或推送

## 2026-11-27｜统一收紧 7 类管理端展开设置面板内部间距

- **改动**：在 `scripts/local-admin/styles.css` 中为布局/显示模式、整体缩进、文字说明/图片链接、图片悬停效果、文字样式、手机端排版、分类设置共 7 类展开面板统一应用紧凑规格：内边距 `8px`、字段间距 `8px`（清零内部 `.canvas-field` 默认上下外边距，消除双重叠加）、标签间距 `4px`、输入框与下拉框高度 `28px`。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.26 / 管理端 1.12.15；未发布或推送

## 2026-11-27｜优化作品缩略图卡片标题底衬渐变，消除中上部横线

- **改动**：在 `src/styles/global.css` 中将 `.work-hover-title` 的 `linear-gradient(transparent 38%, #0009)` 调整为从 `60%` 起的多段缓动渐变（`rgba(0,0,0,0) 60%, rgba(0,0,0,.06) 72%, rgba(0,0,0,.22) 86%, rgba(0,0,0,.48) 100%`），收低阴影覆盖高度至文字上方一点并消除线性渐变拐点横线。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；前台 `/works/visual/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.26 / 管理端 1.12.14；未发布或推送

## 2026-11-27｜移除顶栏缩放百分比并严格统一顶栏所有按钮尺寸

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 中移除顶栏 `<output className="canvas-zoom-value">` 缩放百分比显示，并在 `scripts/local-admin/styles.css` 中隐藏 `.canvas-zoom-value`，同时将 `.admin-topbar :is(.admin-icon-button, .canvas-viewport-switch button)` 严格锁定为 `30×30px` 正方形（`box-sizing: border-box; padding: 0`）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.14；未发布或推送

## 2026-11-27｜优化图片轮播间隔面板、关闭按钮比例与群组提示文案

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 中将群组多选提示精简为「只能选择单独且连续文字组件」；优化 `PuckCarouselSettingsPanel`，标题改为「图片轮播间隔/s」、删去下方「切换间隔（秒）」文字提示，并将关闭与确定按钮并排移至右上角（输入框铺满整行）；在 `CanvasActionMenu.jsx` 与 `MobileOverrideControls.jsx` 中将关闭按钮由纯字符 `×` 改为标准正方形 `admin-icon-button` + Lucide `x` SVG。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.13；未发布或推送

## 2026-11-27｜调整右边栏「文字群组」文案、靠右对齐与群组图标

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 与 `scripts/local-admin/styles.css` 中，将 `Add Text` 标题右侧按钮文案改为「文字群组」，将多选操作条 `.puck-research-group-toolbar` 改为靠右对齐（`justify-content: flex-end`），并将「群组」按钮替换为 Lucide `group` 图标按钮（`admin-icon-button`）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.12；未发布或推送

## 2026-11-27｜修复首页封面预览对齐并将顶栏视口切换改为 Lucide 图标

- **改动**：在 `scripts/local-admin/styles.css` 中为 `.canvas-home-hero` 补充 `width: 100%`，修复宽屏受 `max-height` 约束按 `16/9` 缩窄导致与下方 3 列缩略图右边缘不对齐的问题；在 `src/components/admin/PuckWorkEditor.jsx` 中将顶栏「桌面 / 手机」视口切换按钮替换为 Lucide `monitor` 与 `smartphone` 图标（`admin-icon-button`，纳入 `--admin-icon-stroke: 1.7` 统一线宽）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.11；未发布或推送

## 2026-11-27｜将散落的保存/取消图标收敛至 action-icons.js 统一维护

- **改动**：在 `src/components/admin/ImageHoverSettings.jsx` 中导入 `adminActionPaths` 复用 `save` 路径；在 `src/lib/admin/image-crop-editor.js` 中导入 `adminActionIcon` 复用 `close` 与 `save` 图标，消除重复内联 SVG 字符串（行为与视觉完全不变）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.10；未发布或推送

## 2026-11-27｜「分类排序」上下按钮统一为 Lucide arrow-up/down 图标

- **改动**：在 `scripts/local-admin/app.js` 中将「分类排序」的 `↑` / `↓` 纯字符按钮替换为 `adminActionIcon('up')` 与 `adminActionIcon('down')`（Lucide `arrow-up` / `arrow-down` SVG），并在 `scripts/local-admin/styles.css` 中将 `.icon-button` 纳入居中对齐与 `14×14px` 图标尺寸规范。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.9；未发布或推送

## 2026-11-27｜修复「站内超链接」图标缩放并将全部拖拽手柄换为 Lucide grip-vertical

- **改动**：在 `scripts/local-admin/styles.css` 中移除历史遗留的 `.puck-content-type-icon--internal-link>svg{transform:scale(.84)}` 规则，恢复「站内超链接」图标正常尺寸与线宽；将 `scripts/local-admin/preview.js`（4 处）与 `scripts/local-admin/app.js`（1 处）共 5 处 `⠿` 字符拖拽手柄统一替换为 Lucide `grip-vertical` SVG，并纳入 `--admin-icon-stroke: 1.7` 统一线宽。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.8；未发布或推送

## 2026-11-27｜更换「适应宽度」图标并将顶栏状态条改为纯黑白

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 与 `scripts/local-admin/app.js` 中将两处「适应宽度」按钮图标换为 Lucide `ruler-dimension-line`；在 `scripts/local-admin/styles.css` 中强化 `#canvas-edit-status .puck-group-breadcrumb` 样式为纯黑白极简风（白底 `#fff`、`#d5d5d2` 细边、深灰/黑字，彻底去除蓝色）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.7；未发布或推送

## 2026-11-27｜文字样式面板内边距与文字装饰图标换为 Lucide 标准 SVG

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 中将上/下/左/右内边距图标替换为 Lucide `margin-top` / `margin-bottom` / `margin-left` / `margin-right`（`24×24`），将下划线 / 删除线 / 斜体按钮替换为 Lucide `underline` / `strikethrough` / `italic` SVG 图标；在 `scripts/local-admin/styles.css` 中将 `.puck-padding-control svg` 纳入 `--admin-icon-stroke: 1.7` 统一线宽规则。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.6；未发布或推送

## 2026-11-27｜修正保存按钮尺寸、更换显示宽度图标并将状态条移至标题右侧

- **改动**：在 `scripts/local-admin/styles.css` 中将 `.button.admin-icon-button` / `.admin-icon-button` 固定为 `30×30px` 正方形（`flex: none; padding: 0`，内图标 `15×15px`）；在 `src/lib/admin/action-icons.js` 中将「显示宽度」（`width`）图标换为 Lucide `chevrons-left-right-ellipsis`；在 `scripts/local-admin/index.html`、`PuckWorkEditor.jsx` 与 `styles.css` 中将「画布 / 群组内编辑」状态条移至 `Portfolio Manager` 右侧（`#canvas-edit-status`），并改为与整站一致的极简灰阶样式（`#f4f4f1` 浅灰底、`#d8d8d6` 细边、`2px` 圆角、深灰/黑字）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.5；未发布或推送

## 2026-11-27｜「文字说明」换 Lucide list-plus 并将全部「取消」统一为「X」图标按钮

- **改动**：在 `src/lib/admin/action-icons.js` 与 `src/components/admin/PuckWorkEditor.jsx` 中将「文字说明」（`caption`）图标换为 Lucide `list-plus`；将 `scripts/local-admin/index.html`（2 处）、`PuckWorkEditor.jsx`（2 处）与 `src/lib/admin/image-crop-editor.js`（1 处）共 5 处「取消 / Cancel」按钮全部统一替换为 Lucide `x` 图标按钮（`admin-icon-button`，保留 `aria-label="取消"` 与 `title="取消"`）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.4；未发布或推送

## 2026-11-27｜统一链接/显示模式/文字说明图标并将全部「应用」改为「保存」图标按钮

- **改动**：在 `src/lib/admin/action-icons.js` 与 `src/components/admin/PuckWorkEditor.jsx` 中，将站内超链接（`InternalLinkBlock`）与图片链接文字（`link`）图标换为 Lucide `link-2`，将显示模式（`size`）与文字说明（`caption`）图标换为 Lucide `view`；将 `PuckWorkEditor.jsx`（7 处）、`ImageHoverSettings.jsx`（1 处）与 `image-crop-editor.js`（1 处）共 9 处「应用」按钮全部统一替换为与顶栏一致的黑底白图标 Lucide `save` 保存按钮（`button button-dark admin-icon-button`）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.3；未发布或推送

## 2026-11-27｜按精确镜像步骤调整「正文小标题」图标

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 中，将原 Lucide `summary` 图标严格执行垂直镜像 + 水平镜像，并将镜像后的底部横线由 `M9 20h8` 补长至 `M17 20H5`（与中间横线 `M17 15H5` 等长右对齐）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.2；未发布或推送

## 2026-11-27｜更换「正文小标题」图标为右上角指左箭头版 Lucide summary

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 中将 `SubheadingBlock` 图标替换为基于 Lucide `summary` 改造的 SVG（右侧竖线向上经右上角圆弧向左折出并指向左侧箭头，下方配三条左对齐文字横线），自动继承统一线宽 `--admin-icon-stroke: 1.7`。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.1；未发布或推送

## 2026-11-27｜后台管理端图标升级为 Lucide 标准 SVG 并统一线宽

- **改动**：在 `scripts/local-admin/index.html`、`scripts/local-admin/preview.js`、`src/lib/admin/action-icons.js`、`src/components/admin/PuckWorkEditor.jsx`、`CanvasActionMenu.jsx`、`ImageHoverSettings.jsx`、`MobileOverrideControls.jsx` 中将全部可匹配的后台操作与组件抽屉图标替换为 Lucide 标准 24×24 SVG；在 `scripts/local-admin/styles.css` 中新增 `:root { --admin-icon-stroke: 1.7; }`，统一所有 Lucide 图标与保留的专用自定义图标（`width`/`size`/`spacing`/`caption`/`SubheadingBlock`/`SourceCardBlock`/`Placement`）的线宽与圆角端点。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面图标视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.12.0；未发布或推送

## 2026-11-26｜代码清理与群组退出边界加固

- **改动**：清理 `src/lib/content/layout-group.js` 中无效的 `DraggableComponent` 宽度兜底代码；在 `src/components/admin/PuckWorkEditor.jsx` 中移除 `useCanvasGroupSelection` 历史遗留的 `enterOnPointerDown` 参数，并在 `closeOutside` 中排除 `.puck-group-breadcrumb` 防止点击顶部栏「画布」触发双重退出。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面交互未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.11.24；未发布或推送

## 2026-11-26｜修复 About 页桌面端肖像图比例异常

- **改动**：在 `src/styles/global.css` 中为 `.portrait img` 补充 `height: auto`，修复补齐 `width`/`height` 属性后桌面端肖像图高度未按比例缩放导致的纵向裁切变形问题。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；`/about/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.25 / 管理端 1.11.23；未发布或推送

## 2026-11-26｜修正右边栏「多选成组」按钮字号、高度与对齐

- **改动**：在 `scripts/local-admin/styles.css` 中将 `#admin-tools .puck-drawer-group-header` 与 `#admin-tools .puck-text-group-toggle` 移至 `#admin-tools .puck-drawer-groups h3` 之后，消除 `h3` 底部 `8px` 外边距导致的错位，并将按钮统一调整为 `font-size: 11px`、`height: 24px`、`padding: 0 8px`、`border-radius: 2px`。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.23；未发布或推送

## 2026-11-26｜统一右边栏「多选成组」按钮 UI 风格

- **改动**：在 `scripts/local-admin/styles.css` 中将 `.puck-text-group-toggle` 调整为与管理端既有按钮一致的极简灰阶样式（透明底、`var(--admin-ui-radius, 2px)` 圆角、`var(--admin-ui-border)` 细边、`var(--admin-ui-font)` 字体，悬停边框变 `#202020`、激活态为黑底白字 `#202020`）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.22；未发布或推送

## 2026-11-26｜右边栏「选择文字组件」收纳至 Add Text 标题右侧

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 与 `scripts/local-admin/styles.css` 中，移除原本孤立在基本信息与 `Add Text` 之间的「选择文字组件」独立区块，将其移至 `Add Text` 标题行右侧并更名为紧凑按钮「多选成组」；开启多选态后在 `Add Text` 标题下方就近展开「已选 N / 群组 / 取消」操作条。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉与交互未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.21；未发布或推送

## 2026-11-26｜将群组编辑状态条移至顶部栏并移除退出按钮

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 中将 `画布 / 群组内编辑` 状态条改为通过 `createPortal` 渲染至顶部栏 `#canvas-toolbar`，并移除无效的“退出”按钮；在 `scripts/local-admin/styles.css` 中将 `.puck-group-breadcrumb` 调整为顶部栏内联状态样式。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.20；未发布或推送

## 2026-11-26｜浏览器实测修复 .is-overflow-right 群组蓝框漏掉右侧文字

- **改动**：通过浏览器检查真实 DOM 确认 Hakobi 该群组为 `MediaCompositionBlock` 的 `.is-overflow-right`（总宽度变量为 `--puck-group-actions-left: 1080px`），而 Puck 选框层渲染在独立 Portal 中仅测量左栏 `648px`。在 `scripts/local-admin/styles.css` 中将 `.puck-media-composition-editor.is-overflow-right` 的点击感应层与 `::after` 蓝框宽度扩展至 `max(100%, var(--puck-group-actions-left, 100%))`，并在该群组悬停/选中时隐藏左栏 Portal 选框，避免双框重叠。
- **验证**：已在本地浏览器实测 `http://localhost:4321/admin/` 的 Hakobi 页面并截图确认，单层 `2px` 圆角蓝框完整包裹左侧两张图片与右侧日文段落，无左栏重复框；`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.19；未发布或推送

## 2026-11-26｜根因修复侧栏图文群组选中蓝框漏掉右侧文字

- **改动**：在 `src/lib/content/layout-group.js` 中，将计算出的总宽度变量 `--canvas-selection-width` 从 `[data-puck-component]` 改为写入其外层共同父级 `[class*="DraggableComponent"]`（并覆盖所有 `[data-content-layout="side"]` 群组），使兄弟节点 `DraggableComponent-overlayWrapper` 能真正继承到包含右侧伴随文字的总宽度。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.18；未发布或推送

## 2026-11-26｜修复侧栏图文群组选中蓝框漏掉右侧文字

- **改动**：在 `scripts/local-admin/styles.css` 中将 `.puck-research-group-editor[data-group-mode="group"]` 改为 `outline: none`，不再由仅覆盖左栏的内层容器重复画框，统一交由已应用 `--canvas-selection-width` 总宽度的外层 `DraggableComponent-overlay` 绘制 `2px` 圆角蓝框，完整包裹左侧图片与右侧伴随文字。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.17；未发布或推送

## 2026-11-26｜彻底修复进组后连续点击单图冒出外层群组蓝框

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 的 `useCanvasGroupSelection` 中，当 `editingChildren` 为 `true` 时将 `groupRef.current` 注册为 `registerOverlayPortal(groupRef.current, { disableDrag: true })`，阻止点击组内图片时事件冒泡重新选中外层 Puck 群组；同时在 `scripts/local-admin/styles.css` 中对包含 `[data-group-mode="children"]` 的外层 `DraggableComponent-overlayWrapper` 直接 `display: none !important`，彻底撤掉外层遮挡与蓝框。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面交互未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.16；未发布或推送

## 2026-11-26｜统一画布所有蓝框粗细为 2px 并修复进组点图冒出外层群组框

- **改动**：在 `scripts/local-admin/styles.css` 中将画布内所有实线蓝框（外层组件/群组悬停与选中框、组内单图悬停与选中框、文字多选框、自由尺寸子项选中框）统一为 `2px solid #3b82f6` 与 `4px` 圆角（画布组件统一 `outline-offset: 4px`）；在 `.puck-work-preview [class*="DraggableComponent"]:has([data-group-mode="children"])` 状态下强制隐藏外层 `DraggableComponent-overlay`，彻底避免进组后连续点击多张图片时冒出整个群组实线蓝框。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉与交互未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.15；未发布或推送

## 2026-11-26｜统一画布类 Figma 编组交互与层级路径条

- **改动**：在 `src/components/admin/PuckWorkEditor.jsx` 的 `useCanvasGroupSelection` 中将三类群组统一为「单击选中群组 → 双击或按 Enter 进入组内编辑 → 按 Esc 或点击外部逐层退出」，进组时在群组左上角外侧渲染极简层级路径条（`画布 / 群组内编辑 · 退出`）；在 `scripts/local-admin/styles.css` 中清理旧的 `#8b8b88` / `#8ca9ca` / `#3487ff` 混用边框，统一为 `#3b82f6` 圆角蓝框体系（选组实线蓝框、进组后外层退为淡蓝虚线框、组内单图悬停与选中亮实线圆角蓝框）。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面交互与视觉未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.14；未发布或推送

## 2026-11-26｜修复画布文本框底部多余留白并理顺图片与群组高亮逻辑

- **改动**：修改前先创建本地 git 回退点 `47de117`（前端 1.13.24 / 管理端 1.11.12，未推送）；在 `src/components/admin/PuckWorkEditor.jsx` 的 `PuckInlineTextBlock` 中将最后一个段落的内联 `marginBottom` 置为 `0`，使高亮框底部紧贴文字且与前台 `p:last-child` 保持一致；在 `scripts/local-admin/styles.css` 中补充 `.puck-image-editor` / `.puck-video-editor` / `.puck-image-carousel-editor` 悬停时强制显示所属 `DraggableComponent-overlay` 的圆角蓝框（透明底色），并在群组内有子组件悬停或选中时隐藏外层群组框，防止双框打架。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉与交互未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.13；未发布或推送

## 2026-11-26｜管理端画布高亮框按方案 A 统一为单层圆角蓝框

- **改动**：在 `scripts/local-admin/styles.css` 中将 Puck 原生组件悬停/选中框（`DraggableComponent-overlay`）统一改造为 `1.5px solid #3b82f6`、`outline-offset: 4px`、`border-radius: 4px`、`box-shadow: none` 与 `rgba(59, 130, 246, 0.06)` 淡蓝底色；图片/视频/轮播组件保持透明底色以免影响色准；移除画布内可编辑文字块重复的 `:hover` 外框，并在双击进入打字态（`:focus-within`）时隐藏外层组件框，消除双层蓝框重叠。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；本地 `/admin/` 页面视觉与交互未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.12；未发布或推送

## 2026-11-26｜扩大手机端菜单热区并补齐详情页与 About 图片尺寸

- **改动**：在 `src/styles/global.css` 的移动端媒体查询中，将 `.mobile-menu-toggle` 点击热区扩大至 `44px × 44px`（配合 `padding: 12px 10px` 与位置微调，保持三条横线视觉大小与左对齐不变）；在 `src/pages/about.astro` 与 `src/pages/works/[category]/[slug].astro` 中复用构建期 `thumbnailMetadata`，为 About 肖像图及四类作品详情模板图片补齐 `width`/`height` 属性以减少加载跳动。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；移动端触控手感与页面加载表现未实测（未验证）。
- **版本与发布**：前端 1.13.24 / 管理端 1.11.11；未发布或推送

## 2026-11-26｜管理端统一应用蓝色高亮提示框

- **改动**：在 `scripts/local-admin/styles.css` 中将管理端交互控件与复合输入框的 `:focus-visible` / `:focus-within` 统一为 `1.5px solid #3b82f6`（`outline-offset: 2px; border-radius: 4px`）；为画布内可编辑文字块（`.puck-inline-editable`、`.puck-inline-description`、`.puck-paragraph-editor`、`.puck-inline-textarea`、`.canvas-category-header h2 [contenteditable]`）的 `:hover` 与 `:focus-visible` 启用 `1.5px solid #3b82f6`、`outline-offset: 4px`、`border-radius: 4px` 与 `rgba(59, 130, 246, 0.06)` 淡蓝底色。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；管理端页面视觉与交互未实测（未验证）。
- **版本与发布**：前端 1.13.23 / 管理端 1.11.11；未发布或推送

## 2026-11-26｜按 web-design-guidelines 优化管理端与前台细节

- **改动**：管理端在 `scripts/local-admin/index.html`、`src/components/admin/TextColorPicker.jsx`、`src/components/admin/ImageHoverSettings.jsx` 中为非账号表单控件补充 `name`、`autocomplete="off"` 与 `spellcheck="false"`；在 `scripts/local-admin/styles.css` 中为拾色器与手机端宽度滑块 `<output>` 启用 `font-variant-numeric: tabular-nums`，为 `.create-dialog` 与 `.puck-component-settings-menu` 增加 `overscroll-behavior: contain`；在 `src/styles/global.css` 的 `@media(max-width:1024px)` 中隐藏 `.admin-entry`（手机和平板不显示后台入口）。前台在 `src/layouts/SiteLayout.astro` 与 `src/lib/site-navigation-markup.js` 中为 logo 补全 `width="196" height="87"`，并为 `<title>` 及品牌链接添加 `translate="no"`。
- **验证**：`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；管理端与前台页面交互及移动端隐藏后台入口效果未实测（未验证）。
- **版本与发布**：前端 1.13.23 / 管理端 1.11.10；未发布或推送

## 2026-11-26｜按 modern-web-guidance 完成 6 处 Web 平台写法现代化

- **改动**：`src/components/admin/PuckWorkEditor.jsx` 参数编辑 `<textarea>` 启用 CSS `field-sizing: content`（配套 `width: 100%`、`height: auto`、`min-block-size: 3lh`），并在 `resizeTextArea` 中增加 `CSS.supports?.('field-sizing', 'content')` 降级守卫；`src/lib/content/index.ts` 与 `src/lib/content/layout-group.js` 将 `[...arr].sort()` 替换为 `.toSorted()`；`src/lib/admin/image-crop-editor.js` 将 `variantsBar.innerHTML = ''` 及循环 `append` 替换为 `.replaceChildren()` / `.replaceChildren(...buttons)`；`src/lib/admin/component-clipboard.js` 将 `JSON.parse(JSON.stringify(value))` 替换为 `structuredClone(value)`。
- **验证**：`npx -y modern-web-guidance@latest legacy-scan src --json` 报告 `0` 处旧模式；`npm run build` 通过（28 个内容文件校验通过，28 个静态页面构建完成）；管理端与前台页面视觉/交互未实测（未验证）。
- **版本与发布**：前端 1.13.22 / 管理端 1.11.9；未发布或推送

## 2026-11-25｜平板与手机端首页中心 logo 增加柔和阴影

- **改动**：在 `src/styles/global.css` 的 `@media(max-width:1024px)` 中，为 `body:has(.home-hero) .brand-logo`（含 `[data-cover-contrast]` 状态）设置 `filter:drop-shadow(0 0 8px rgba(255,255,255,.35))`，增强黑色中心 logo 在深色背景下的显示。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build` 与页面实测）。
- **版本与发布**：前端 1.13.21 / 管理端 1.11.8；未发布或推送

## 2026-11-25｜首页封面轮播圆点缩小至 4px，平板与手机端底部居中

- **改动**：在 `src/styles/global.css` 中将 `.home-carousel-controls` 圆点统一缩小为 `4px`（按钮区域 `20px × 28px`）；桌面端（`> 1024px`）保持右下角放置（`right: 46px`），平板与手机端（`@media (max-width: 1024px)`）改为底部水平居中（`left: 50%; right: auto; transform: translateX(-50%); justify-content: center`）。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build` 与页面实测）。
- **版本与发布**：前端 1.13.20 / 管理端 1.11.8；未发布或推送

## 2026-11-25｜修复桌面端首页 Works 展开/收起动画期间导航栏闪黑

- **改动**：在 `src/scripts/home-navigation-contrast.ts` 中改为减去 `.nav-submenu-reveal` 的实时 `getBoundingClientRect().height`（不再依赖 `inert` 属性判断），消除 `Works` 展开/收起 `grid-template-rows` 过渡动画期间 `ResizeObserver` 触发采样时的高度误差与闪黑。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build` 与页面实测）。
- **版本与发布**：前端 1.13.19 / 管理端 1.11.8；未发布或推送

## 2026-11-25｜修复桌面端首页展开 Works 后导航栏误判变黑

- **改动**：在 `src/scripts/home-navigation-contrast.ts` 中计算封面亮度采样高度时，若 `#works-submenu` 已展开（无 `inert` 属性），减去其高度，使采样区域与未展开时保持一致，避免展开后覆盖下方亮色背景导致整栏导航与 logo 切换为黑色。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build` 与页面实测）。
- **版本与发布**：前端 1.13.18 / 管理端 1.11.8；未发布或推送

## 2026-11-25｜修复文字样式斜体不生效

- **改动**：在 `src/styles/global.css` 的 `:root` 中将 `font-synthesis:none` 改为 `font-synthesis:style`，允许浏览器为无原生斜体字形的字体（如中日文字体等）合成斜体，同时继续禁止合成粗体。
- **验证**：未验证（当前环境沙盒限制 `npm` 命令执行，未运行 `npm run build` 与页面实测）。
- **版本与发布**：前端 1.13.17 / 管理端 1.11.8；未发布或推送

## 2026-11-25｜补全站点基础 SEO 材料（robots.txt、sitemap 与 Open Graph）

- **改动**：新增 `public/robots.txt`（允许抓取公开页面、屏蔽 `/admin/` 与 `/preview/` 并声明 Sitemap 地址）；安装 `@astrojs/sitemap` 并在 `astro.config.mjs` 中启用（过滤 `/admin` 与 `/preview`）；在 `src/layouts/SiteLayout.astro` 补充 Open Graph 基础标签（`og:type`、`og:title`、`og:description`、`og:url`）。页面原有的 `Person` / `WebSite` JSON-LD 已包含「林永祺」。
- **验证**：`npm run build` 通过（28 页面），`dist/sitemap-index.xml` 已生成；未部署至公网，Google Search Console 提交待上线后进行。
- **版本与发布**：前端 1.13.16 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜收窄内页弹出导航栏并让顶部栏 logo 展开时淡出

- **改动**：`src/styles/global.css` 在 `@media(max-width:1024px)` 非首页下将 `.sidebar` 宽度收窄为 `min(68vw,240px)`，并为 `.mobile-topbar-brand` 增加 `transition:opacity .24s ease`，当 `.sidebar.is-open` 展开时淡出隐藏（`opacity:0;pointer-events:none`）。
- **验证**：`npm run build` 通过（28 页面）；未验证真机渲染。
- **版本与发布**：前端 1.13.15 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机与平板内页新增顶部栏（左汉堡、右 logo）

- **改动**：`src/layouts/SiteLayout.astro` 新增 `.mobile-topbar` 包裹 `.mobile-menu-toggle` 与右侧 `.mobile-topbar-brand`（logo）；`src/styles/global.css` 在 `@media(max-width:1024px)` 非首页下显示该顶部栏（桌面端与首页隐藏，结构独立便于回退）。
- **验证**：`npm run build` 通过（28 页面）；未验证真机渲染。
- **版本与发布**：前端 1.13.14 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机与平板首页固定黑色 logo/文字并调弱模糊至 0.45 / 6px

- **改动**：`src/styles/global.css` 在 `@media(max-width:1024px)` 下覆盖 `.sidebar[data-cover-contrast]`，使首页 logo 与导航文字固定为默认黑色（不随背景反色）；同时将 `.sidebar.is-open` 白色模糊层改为 `rgba(251,251,250,.45)`、`blur(6px)`。
- **验证**：`npm run build` 通过（28 页面）；未验证真机渲染。
- **版本与发布**：前端 1.13.13 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜调弱手机与平板首页展开导航栏的白色模糊效果

- **改动**：`src/styles/global.css` 将 `@media(max-width:1024px)` 下 `body:has(.home-hero) .sidebar.is-open` 的背景透明度从 `0.78` 降为 `0.56`、模糊半径从 `18px` 降为 `8px`。
- **验证**：`npm run build` 通过（28 页面）；未验证真机渲染。
- **版本与发布**：前端 1.13.12 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机与平板首页 logo 改为中心菜单开关并附带白色模糊

- **改动**：`src/scripts/navigation.ts` 在首页且视口 `≤1024px` 时拦截 `.brand` 点击并调用 `preventDefault()` 与 `stopPropagation()`（防止触发同页路由重置菜单）以切换 `.sidebar.is-open`；`src/styles/global.css` 默认隐藏导航项使 logo 位于屏幕正中心，展开后叠加白色毛玻璃模糊层（`rgba(251,251,250,.78)`、`blur(18px)`）模糊背景封面图。
- **验证**：`npm run build` 通过（28 页面）；未验证手机与平板首页实际交互与渲染。
- **版本与发布**：前端 1.13.11 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机与平板首页导航栏居中常驻显示

- **改动**：`src/styles/global.css` 在 `@media(max-width:1024px)` 下为 `body:has(.home-hero)` 隐藏 `.mobile-menu-toggle`，并将 `.sidebar` 改为透明背景、居中常驻显示，品牌标志、主导航与子菜单均居中对齐。
- **验证**：`npm run build` 通过（28 页面）；未验证手机与平板首页实际渲染。
- **版本与发布**：前端 1.13.10 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机与平板宽度均默认显示作品缩略图标题

- **改动**：`src/styles/global.css` 将 `.work-hover-title{opacity:1}` 从 `721px–1024px` 扩大为 `@media(max-width:1024px)`，解决桌面浏览器窄屏（`≤720px`）预览手机模式时因非 `hover:none` 而不显示缩略图标题的问题。
- **验证**：`npm run build` 通过（28 页面）；未验证浏览器窄屏实际渲染。
- **版本与发布**：前端 1.13.9 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜平板模式作品列表缩略图默认显示标题

- **改动**：`src/styles/global.css` 在 `@media(min-width:721px) and (max-width:1024px)` 下添加 `.work-hover-title{opacity:1}`，使平板模式下作品列表缩略图默认显示标题（同时覆盖真实触屏与桌面浏览器平板宽度预览）。
- **验证**：`npm run build` 通过（28 页面）；未验证平板尺寸实际渲染。
- **版本与发布**：前端 1.13.8 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜平板模式研究日志宽度改为 100%

- **改动**：`src/styles/global.css` 在 `@media(min-width:721px) and (max-width:1024px)` 下添加 `.research-page .research-list{width:100%}`，覆盖桌面端的 `55vw`，使研究日志页面在平板端占满可用宽度。
- **验证**：`npm run build` 通过（28 页面）；未验证平板尺寸实际渲染。
- **版本与发布**：前端 1.13.7 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜平板模式仅首页露出导航栏，内页均收起

- **改动**：`src/styles/global.css` 在 `@media(min-width:721px) and (max-width:1024px)` 下将选择器从 `body:has(.detail-page,.research-page)` 改为 `body:not(:has(.home-hero))`，使作品分类列表、详情页、研究页等所有内页均收起导航栏为汉堡按钮，仅首页保持导航栏展开。
- **验证**：`npm run build` 通过（28 页面）；未验证平板尺寸实际渲染。
- **版本与发布**：前端 1.13.6 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜平板模式详情页文字置顶并保留桌面群组排列

- **改动**：`src/styles/global.css` 在 `@media(min-width:721px) and (max-width:1024px)` 下将 `.split-detail-layout` 设为单列，`.split-detail-info` 置于顶部（`grid-row:1`），`.split-detail-gallery,.split-detail-left-column` 置于下方（`grid-row:2`）；图片与组件群组继续沿用桌面端群组排列。
- **验证**：`npm run build` 通过（28 页面）；未验证平板尺寸实际渲染。
- **版本与发布**：前端 1.13.5 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜平板模式详情页与研究页收起导航栏

- **改动**：`src/styles/global.css` 新增 `@media(min-width:721px) and (max-width:1024px)` 规则，在 `body:has(.detail-page,.research-page)` 时将左侧 `.sidebar` 收起为左上角汉堡按钮（`.mobile-menu-toggle`），`.site-main` 取消 `margin-left`；作品分类页等其余页面保持导航栏展开。
- **验证**：`npm run build` 通过（28 页面）；未验证平板尺寸实际渲染。
- **版本与发布**：前端 1.13.4 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机端隐藏轮播图箭头但保留左右点击切换

- **改动**：`src/styles/global.css` 在 `@media(max-width:720px)` 下改为 `.detail-image-carousel-controls button svg{display:none}`，不显示箭头图标但保留左右按钮点击切换功能（桌面端不变）。
- **验证**：`npm run build` 通过（28 页面）；未验证手机端实际渲染。
- **版本与发布**：前端 1.13.3 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜手机端屏蔽轮播图左右切换箭头按钮

- **改动**：`src/styles/global.css` 在 `@media(max-width:720px)` 下添加 `.detail-image-carousel-controls{display:none!important}`，手机端隐藏并屏蔽轮播图左右箭头按钮（桌面端不变）。
- **验证**：`npm run build` 通过（28 页面）；未验证手机端实际渲染。
- **版本与发布**：前端 1.13.2 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜修复手机端 keep 横排隐藏子项仍占列宽

- **改动**：`src/components/content/ContentBlock.astro` 与 `src/components/admin/PuckWorkEditor.jsx` 在计算 `--mobile-item-count` 时排除 `mobile.hidden` 项（至少为 1），避免手机端 `keep` 横排隐藏右侧免责声明等子项后仍按原总数分列留白。
- **验证**：`npm run build` 通过（28 页面）；未验证浏览器手机端实际渲染。
- **版本与发布**：前端 1.13.1 / 管理端 1.11.8；未发布或推送

## 2026-11-24｜修复手机端宽度预设 100% 无法覆盖桌面宽度

- **改动**：`src/components/admin/MobileOverrideControls.jsx` 中宽度预设按钮 `100%` 不再在无对齐覆盖时将 `displayWidth` 转为 `undefined`（继承桌面），改为直接写入 `displayWidth: 100`，使其在点选「继承」后仍可切换为 `100%` 并覆盖桌面端预设宽度（如 75%）。
- **验证**：`npm run build` 通过（28 页面）；未验证管理端与手机端实际渲染。
- **版本与发布**：前端 1.13.0 / 管理端 1.11.7；未发布或推送

## 2026-11-24｜触屏缩略图点击变色后延迟跳转

- **改动**：新增 `work-card-activate.ts`，触屏下点击 `a.work-card` 先加 `is-activated`、约 520ms 后跳转；`global.css` 在 `hover:none` 下取消粘滞 hover，标题始终显示，仅 `is-activated` 变彩色并放大；`[category].astro` 引入脚本。
- **验证**：`npm run build` 通过（28 页面）；未验证真机/触屏模拟交互。
- **版本与发布**：前端 1.13.0 / 管理端 1.11.6；未发布或推送

## 2026-11-24｜手机端 Visual/Photography 缩略图单列

- **改动**：`global.css` 新增 ≤720px 下 `.work-grid[data-work-masonry]{--work-columns:1}`，仅影响 masonry 分类（Visual、Photography）。
- **验证**：`npm run build` 通过（28 页面）；未验证浏览器手机宽度实际效果与管理端画布。
- **版本与发布**：前端 1.12.1 / 管理端 1.11.6；未发布或推送

## 2026-11-24｜手机端轮播图增加小圆点提示

- **改动**：`ContentBlock.astro`、`MediaCompositionItem.astro` 轮播新增只读圆点容器；`content-image-carousel.ts` 切换时同步 `aria-current`；`global.css` 仅 ≤720px 显示，样式参照首页封面圆点。
- **验证**：`npm run build` 通过（28 页面）；未验证浏览器手机宽度实际效果与管理端画布。
- **版本与发布**：前端 1.12.0 / 管理端 1.11.6；未发布或推送

## 2026-11-24｜统一手机端与手机画板组件及群组间距为 12px

- **改动**：调整 [global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css#L37) 与 [global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css#L781-L804)，为 `.split-detail-left-column` 统一应用 `var(--split-media-gap)`（`12px`），并将 `@media(max-width:720px)` 下 `mediaComposition`、`layoutGroup[layout="row"]`、`freeSizeGroup` 的 `keep` / `columns2` / `scroll` / `stack` 间距统一为 `var(--split-media-gap)`，移除文本列额外 `margin-top: 6px`。同步更新 [styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css#L1701-L1780) 中 `.puck-work-sheet[data-canvas-viewport="mobile"]` 的对应间距及超宽侧列重置规则，保持前后台所见即所得。
- **验证**：`npm run build`（28 页面）与 17 项单元测试全部通过；已重启 `4325` 端口 `preview` 服务并验证 `http://127.0.0.1:4325/works/product/hakobi/` 返回 `200`；无头浏览器在 `390×844` 前台 `hakobi` 与 `http://localhost:4321/admin/` 手机画板实测，横滑群组列内垂直间距、列间水平间距及上下相邻组件间距均为 `12px`。
- **版本与发布**：前端 1.11.4 / 管理端 1.11.6；未发布或推送

## 2026-11-24｜恢复横滑按列嵌套结构保留桌面一上一下一左一右顺序

- **改动**：调整 [global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css#L784-L786) 与 [styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css#L1721-L1735)，移除 `mediaComposition` 手机端 `scroll` 模式下列容器的 `display: contents` 展平规则，改为对列容器（`.detail-media-stack-column` / `.puck-media-stack-column`）设置 `flex: 0 0 72%`（文本列 `[data-text-column]` 为 `85%`），在横向滚动时完整保留桌面端列内一上一下、列间一左一右的摆放顺序。
- **验证**：`npm run build`（28 页面）通过；17 项单元测试全部通过；已重启 `4325` 端口 `preview` 服务并验证 `http://127.0.0.1:4325/works/product/hakobi/` 返回 `200`。本次未再次启动无头浏览器截图实测。
- **版本与发布**：前端 1.11.3 / 管理端 1.11.5；未发布或推送

## 2026-11-24｜优化多列多图横滑展平布局并刷新 Hakobi 预览

- **改动**：
  1. **多列多图横滑展平（[global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css#L784-L787)、[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css#L1721-L1739)）**：在手机前台与管理端手机画板中，将 `mediaComposition[data-mobile-layout="scroll"]` 的列容器（`.detail-media-stack-column` / `.puck-media-stack-column`）设为 `display: contents !important;`，使多列内的所有图片直接展平为单行横向滚动轨道（子项宽 `72%`、纯文字块宽 `85%`，`overflow-x: auto !important`）。
  2. **重建并重启 4325 预览服务**：运行 `npm run build` 将用户在 `hakobi.json` 中保存的 `"mobile": { "layout": "scroll" }` 构建进 `dist/`，并重启 `4325` 端口 `preview` 服务（Astro 7 `dev` 单实例锁占用 `4321`，因此 `4325` 保持 `preview`）。
- **验证**：`npm run build`（28 页面）与 17 项单元测试全部通过；本地浏览器手机视口（390×844）实测 `http://localhost:4325/works/product/hakobi/`，确认 4 张图（`img-9148-post.webp`、`img-9180-post-4.webp`、`img-9200-post.webp`、`img-9150-post-2.webp`）排在同一水平行（`y=351.27`，各宽 `252px`，容器宽 `350px`，内容跨度 `1032px`），横向滚动正常且页面无横向溢出。
- **版本与发布**：前端 1.11.2 / 管理端 1.11.4；未发布或推送。

## 2026-11-24｜手机画板视口记忆、桌面按钮清理与群组/子项悬停互斥优化

- **改动**：
  1. **记住「桌面 / 手机」画板选择（[MobileOverrideControls.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/MobileOverrideControls.jsx)、[PuckWorkEditor.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/PuckWorkEditor.jsx)）**：通过 `localStorage`（`portfolio-admin-canvas-viewport`）及内存兜底持久化当前画板模式，切换不同作品、分类或 Research Log 均保持当前模式。
  2. **清理手机画板桌面按钮与修复重叠/遮挡（[PuckWorkEditor.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/PuckWorkEditor.jsx)、[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css)）**：在 `GroupedContentEditor`、`GroupedOtherContent`、`PuckLocalVideoEditor` 等内部屏蔽手机画板下的桌面 `<CanvasActionRail>`，并在 CSS 中隐藏 `.puck-component-settings` / `.puck-toolbar-quick`；将 `content` 子项的 `.puck-canvas-action-rail` 移至内容之后并提高至 `z-index: 40`，解决视频子项按钮落入左上角或被 `<video>` 遮挡的问题。
  3. **群组/子项两层互斥与仅悬停显示（[PuckWorkEditor.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/PuckWorkEditor.jsx)、[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css)）**：为 `PuckMediaCompositionEditor`、`PuckLayoutGroup`、`PuckFreeSizeGroup` 恢复 `useCanvasGroupSelection` 的 `idle/group/children` 与 `inert` 互斥机制，并移除 `.has-override` 与 `:focus-within` 常驻规则，改为仅在悬停当前宿主或打开弹窗时显示。
- **验证**：`npm run build`（28 页面）与 17 项单元测试全部通过；本地浏览器（1440×900）实测 `http://localhost:4321/admin/`（未点保存、未修改真实作品数据）：验证 `Hakobi` → `Undesign` → `樓` → `Research Log` 切换全程保持「手机」模式；`Hakobi` 视频+CAD 组无桌面按钮与重叠，未悬停时无常驻按钮，进入 `children` 模式后群组按钮消失且视频右上角手机按钮正常显示、不被遮挡并可打开设置弹窗；`Undesign` 文字群组实现群组与段落按钮严格互斥；`樓` 设置「保持横排」移开鼠标后按钮立即隐藏（再悬停时带覆写圆点出现）。
- **版本与发布**：前端 1.11.1 / 管理端 1.11.3；未发布或推送。

## 2026-11-24｜修复超宽图文混排手机端挤窄问题并支持横排模式下文字跨列全宽

- **改动**：
  1. **前台超宽组响应式修复（[ContentBlock.astro](file:///Users/eiki/code/linyongqi-homepage/src/components/content/ContentBlock.astro)、[global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css)）**：将 `.detail-media-composition` 响应式断点由 `700px` 统一为 `720px`，并在 `@media(max-width:720px)` 下显式重置 `.detail-media-composition.is-overflow-right` 的 `grid-template-columns: minmax(0,1fr); grid-auto-flow: row; width: 100%;` 及 `[data-overflow-side]` 宽度与左边距，彻底解决 `Hakobi` 等作品中超宽图文混排在手机端挤在右侧窄条的问题。
  2. **管理端手机画板隔离超宽规则（[PuckWorkEditor.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/PuckWorkEditor.jsx)、[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css)）**：在手机画板（`canvasViewport === 'mobile'`）下停止为 `PuckMediaCompositionEditor` 和 `PuckFreeSizeGroup` 挂载 `is-overflow-right`、`data-overflow-align` 与 `bindOverflowRow` / `bindMediaRow` 桌面超宽逻辑，并强制 `.puck-media-stack-columns` 与 `.layout-side-items` 在手机画板内全宽流式排列。
  3. **横排 / 2列模式下说明文字自动跨列全宽（前后台同步）**：为纯文字内容列标记 `data-text-column` 并统计 `--mobile-media-column-count`；当群组设置为「保持横排（`keep`）」或「2列（`columns2`）」时，媒体图片按列数并排，说明文字自动 `grid-column: 1 / -1` 跨越整行占满 100% 宽度。
- **验证**：`npm run build`（28 页面）与 17 项单元测试全部通过；已重启 `4325` 端口 `preview` 服务；本地浏览器实测 `http://localhost:4325/works/product/hakobi/`（手机视口）无横向溢出且 2 图 + 1 文字默认单列全宽显示；实测 `http://localhost:4321/admin/` 中 `Hakobi` 手机画板默认单列全宽（348px），切「保持横排」后 2 图等宽并排（各 171px）且下方文字自动占满整行（348px），撤回后未保存任何修改。
- **版本与发布**：前端 1.11.1 / 管理端 1.11.2；未发布或推送。

## 2026-11-24｜修复手机画板按钮文字与图片/内容组无法悬停点击的问题

- **改动**：
  1. **精简按钮标签（[MobileOverrideControls.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/MobileOverrideControls.jsx)、[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css)）**：移除 `.mobile-override-settings-btn` 内的「手机」文字，恢复 `30×30` 纯图标按钮，并将有覆写提示圆点定位在按钮右上角。
  2. **解除手机画板遮罩与修复悬停层级（[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css)）**：在 `.puck-work-sheet[data-canvas-viewport="mobile"]` 下隐藏并禁用 `[class*="DraggableComponent-overlay*"]`，恢复所有组件、图片与群组子项的 `pointer-events: auto`，修复 `.puck-image-actions` / `.puck-canvas-action-rail` / `.mobile-group-corner-bar` 的定位与悬停规则，并为操作按钮补充浅色半透明背景与边框。
  3. **补齐独立轮播组件支持（[PuckWorkEditor.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/PuckWorkEditor.jsx)）**：为独立 `ImageCarouselBlock` 在手机画板下挂载 `MobileOverrideBar`（支持隐藏、宽度/对齐与统一手机端裁切比例）。
- **验证**：`npm run build`（28 页面）与 17 项单元测试全部通过；本地浏览器（1440×900）实测 `http://localhost:4321/admin/`（未点保存、未改动真实作品数据）：《樓》(lou) 手机画板下文字块设置按钮无「手机」文字，独立图片悬停可打开手机设置，末尾 4 图 `mediaComposition` 左上角群组按钮与组内图片右上角按钮均正常显示且点击「保持横排」后立即切换为 4 列横排；《UNCONVENTIONAL》(unconventional-concept) 手机画板下出处卡片点击隐藏后折叠为虚线占位条，点击「显示」可正常恢复。
- **版本与发布**：前端 1.11.0 / 管理端 1.11.1；未发布或推送。

## 2026-11-24｜作品详情页与 Research Log 新增 Studio 风格手机端画板与差异覆写

- **改动**：
  1. **数据模型、转换与校验（[mobile-override.js](file:///Users/eiki/code/linyongqi-homepage/src/lib/content/mobile-override.js)、[types.ts](file:///Users/eiki/code/linyongqi-homepage/src/lib/content/types.ts)、[media-caption.js](file:///Users/eiki/code/linyongqi-homepage/src/lib/content/media-caption.js)、[puck-work-document.js](file:///Users/eiki/code/linyongqi-homepage/src/lib/admin/puck-work-document.js)、[storage.mjs](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/storage.mjs)）**：为 `ContentBlock`、`mediaComposition` 子项与 `freeSizeGroup` 子项新增可选 `mobile?: { hidden?, displayWidth?, align?, layout?: 'stack' | 'keep' | 'columns2' | 'scroll' }`，为 `ContentImage` 新增可选 `mobileCropAspect` / `mobileCropScale` / `mobileCropPosition`；实现 Puck 双向归一化转换及服务端存储校验。
  2. **前台响应式渲染（[ContentBlock.astro](file:///Users/eiki/code/linyongqi-homepage/src/components/content/ContentBlock.astro)、[MediaCompositionItem.astro](file:///Users/eiki/code/linyongqi-homepage/src/components/content/MediaCompositionItem.astro)、[FreeSizeMediaGroup.astro](file:///Users/eiki/code/linyongqi-homepage/src/components/content/FreeSizeMediaGroup.astro)、[global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css)）**：`≤720px` 下生效隐藏（不留空隙、整列或整侧栏全隐藏时自动折叠容器）、`10–100%` 宽度与左中右对齐、横排群组（单列 / 保持横排 / 2列 / 横向滚动）以及单图/轮播手机端独立裁切；桌面端 `.mobile-override-wrap { display: contents; }` 零影响。
  3. **管理端双画板与锁定交互（[MobileOverrideControls.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/MobileOverrideControls.jsx)、[PuckWorkEditor.jsx](file:///Users/eiki/code/linyongqi-homepage/src/components/admin/PuckWorkEditor.jsx)、[styles.css](file:///Users/eiki/code/linyongqi-homepage/scripts/local-admin/styles.css)）**：顶部工具栏新增「桌面 / 手机」画板切换；切到手机画板（390px）后禁止增删/拖拽/文本编辑，保留悬停「隐藏」与「手机」设置面板（支持恢复继承桌面），已隐藏项折叠为浅灰虚线提示条；覆盖全部作品模板及 Research Log。未改动任何现有真实作品 JSON。
- **验证**：`node --test` 运行 17 项单元测试（含新增 `mobile` 覆写与 `mobileCrop*` 校验及 Puck 往返测试）全部通过；`npm run check`（0 errors / 0 warnings）；`npm run build` 通过（校验 28 份作品并生成 28 个静态页面）；已重启 `4321`（dev）与 `4325`（preview）服务，`curl` 验证 `/admin/`、`/works/product/lou/`、`/works/visual/unconventional-concept/`、`/works/research/` 返回 200。管理端手机画板交互与真机样式待用户实操确认。
- **版本与发布**：前端 1.11.0 / 管理端 1.11.0；未发布或推送。

## 2026-11-24｜手机端导航与 About 对齐微调及竖版封面构建生效

- **改动**：修改 [global.css](file:///Users/eiki/code/linyongqi-homepage/src/styles/global.css#L19) `@media(max-width:720px)`：
  1. 将 `.sidebar` 左右内边距统一为 `var(--gutter)`，将 `.mobile-menu-toggle` 的 `left` 调整为 `calc(var(--gutter) - 7px)`，使汉堡图标三条横线的左边缘与抽屉内 Logo、导航文字左边缘严格对齐（均位于 `20px`）。
  2. 为 `.about-page` 设置 `max-width:640px; margin-inline:auto`，`.portrait` 与 `.about-content` 均占满 `100%`（`max-width:none`），使手机端肖像与下方文字左右边缘完全对齐。
- **验证**：`npm run build` 通过（校验 28 份作品并生成 28 个静态页面）；已重启 `4325` 端口 `preview` 服务，`curl` 确认 `http://127.0.0.1:4325/` 已输出 `site.json` 中保存的 6 组 `--cover-mobile-position`（如 `42.85% 50.00%`、`28.87% 50.00%` 等）。手机真机视觉效果待用户刷新确认。
- **版本与发布**：前端 1.10.1 / 管理端 1.10.0；未发布或推送。

## 2026-11-24｜移动端显示修复、首页手势滑动与封面横竖版双构图裁切

- **改动**：
  1. **移动端居中与比例修复（`src/styles/global.css`）**：`@media(max-width:720px)` 下将 `.site-main` 改为左右对称内边距（`padding:70px var(--gutter) 40px var(--gutter)`），为 `.content-page`、`.detail-page`、`.about-page`、`.portrait`、`.about-content` 及 `Photography Gallery 2` 补充居中对齐；将 `.portrait img` 改为 `width:100%;height:auto;max-height:none;object-fit:contain;object-position:center` 以完整显示 About 肖像；为 `.detail-image:has(>img)` 设置 `min-height:0` 并放宽 `[data-display-width]` / `[data-media-indent]` 后代选择器，消除 Research Log 超宽图的上下多余空白。
  2. **摄影放大窗文字加宽（`src/lib/content/photography-lightbox.js`）**：`resizeFrame` 在 `window.innerWidth <= 720` 时将说明容器宽度设为 `100%`（桌面端保持横图 `50%` / 竖图 `calc(100% - 24px)`）。
  3. **首页触摸手势滑动（`src/scripts/home-carousel.ts`、`src/styles/global.css`）**：为 `.home-hero` 设置 `touch-action: pan-y` 并使用 `AbortController` 绑定单指 `touchstart` / `touchend` 水平滑动切图并重置轮播定时器。
  4. **首页封面横版 / 竖版双构图（`src/lib/content/types.ts`、`src/pages/index.astro`、`src/styles/global.css`、`scripts/local-admin/storage.mjs`、`src/lib/admin/image-crop-editor.js`、`scripts/local-admin/app.js`、`scripts/local-admin/preview.js`、`scripts/local-admin/styles.css`）**：`HomeCover` 新增 `mobileScale` 与 `mobilePosition` 字段并在 `@media(orientation:portrait)` 下生效；存储校验放宽 `scale` / `mobileScale` 至 `1–4` 并校验 `mobilePosition`；裁切弹窗支持 `variants` 切换「横版（桌面）/ 竖版（手机）」，管理端首页预览栏新增「横版 / 竖版」预览切换。
- **验证**：`npm run build` 通过（校验 28 份作品并生成 28 个静态页面）；12 项核心单元测试（`local-admin-storage`、`local-content`、`photography-lightbox-viewer`、`home-cover-state`）全部通过；已重启 4321（`dev`）与 4325（`preview --host 0.0.0.0`）服务，`curl` 验证 `/admin/`（200）、`/`（200 且含 `--cover-mobile-position`）、`/about/`（200）、`/works/research/`（200）正常。手机真机触控与视觉效果待用户刷新真机页面确认。
- **版本与发布**：前端 1.10.0 / 管理端 1.10.0；未发布或推送。

## 2026-11-24｜修复群组内单独组件设置按钮悬停触发区与层级问题

- **改动**：修改 `scripts/local-admin/styles.css`：
  1. 将仅针对轮播的 `::before` 悬停桥接扩展到所有 `.puck-image-actions:has(> .puck-component-settings)` 与 `.puck-canvas-action-rail:has(> .puck-component-settings)`，设为 `width: 8px; pointer-events: inherit;` 覆盖组件与右侧工具栏之间的 6px 间隙，防止鼠标移向「设置」按钮途中脱离 `:hover`；
  2. 为 `.puck-media-stack-column`、`.puck-media-composition-editor-item`、`.puck-research-group-editor [data-puck-component]` 及其外层容器（排除 `.layout-side-items` 以保留绝对定位）在 `:hover` / `:focus-within` / `:has(:popover-open)` 时抬升 `z-index: 30`，防止左侧子组件溢出的设置栏被右侧相邻组件遮挡；
  3. 将非悬停图片隐藏工具栏 `pointer-events: none` 的作用域从 `.puck-media-composition-editor` 扩展至 `.puck-research-group-editor`（排除 `.is-empty`）。
- **验证**：`npm run build` 通过（校验 28 份作品并生成 28 个静态页面）；本地浏览器（1440×900）实测 `http://localhost:4321/admin/` 中《樓》(lou)、《SWAY》(sway)、《2205-fractal》三篇作品，在 36% 画布缩放下进入群组（`data-group-mode="children"`）后，左/中/右单独组件（图片、图片轮播、文字段落/小标题、在线视频）跨间隙移动至右上角「设置」按钮均保持可见、不被遮挡，且可正常打开 `.puck-component-settings-menu:popover-open` 弹窗（未修改或保存作品数据）。另实测在 71% 缩放未右滚时，《樓》群组 0 最右侧贴边图片的设置按钮位于画布滚动容器可视右边界之外（属容器裁剪，未额外改动画布布局）。自由尺寸群组内子组件与移动端触摸设备本次未验证。
- **版本与发布**：前端 1.9.2 / 管理端 1.9.7；未发布或推送。

## 2026-11-24｜管理端首页预览与下方网格左右对齐

- **改动**：按用户反馈对齐管理端首页画布各区块宽度：在 `scripts/local-admin/preview.js` 中将轮播预览大图 `${hero}` 移入 `<section class="canvas-section">` 容器内，与下方的封面卡片网格共享相同的左右内边距（`clamp(18px, 3vw, 42px)`）；并在 `scripts/local-admin/styles.css` 中为 `.canvas-home-hero` 设置 `margin-bottom: 24px;`，使上方 Hero 轮播模拟视口与下方九宫格卡片网格的左边缘与右边缘在一条线上精确对齐。
- **验证**：`npm run build` 通过（校验 28 份作品并生成 28 个静态页面）；`npm run check` 结果为 0 errors / 0 warnings / 15 hints；所有 38 项单元测试通过。未修改真实作品数据。
- **版本与发布**：前端 1.9.2 / 管理端 1.9.6；未发布或推送。

## 2026-11-24｜彻底修复管理端下拉双箭头与首页顶部预览截断

针对不同浏览器内核（系统外部浏览器与内嵌 WebView）表现不一致及反复复现的问题，彻底根除两处异常：
1. **彻底解决下拉双箭头（系统倒三角 ▼ 与自定义细箭头 ∨ 重叠）**：
   - 原因：此前全局 appearance 声明仅位于样式表中段，被后序十余处局部选择器（如 `.field select`、`.puck-template-control select`、`:is(.field,.canvas-field) :is(...)`）覆盖，且末尾复合属性 `background: var(--admin-ui-surface)` 冲刷了背景规则，导致 WebKit/Blink 内核重新调用系统原生控件渲染倒三角。
   - 修复：在 `scripts/local-admin/styles.css` 级联最末尾为全量下拉选择器（包括原生 `select`、`.admin-body select`、模板选择、分类移动、图片裁切比例及 Puck 各层级容器内的 select）追加最高优先级重置，无条件消除 `-webkit-appearance`、`-moz-appearance` 与 `appearance`，统一使用设计规范的单枚细折线 SVG 箭头与 28px 右内边距；同时将此前全局复合属性 `background:` 拆分为 `background-color:`，杜绝属性冲刷。
2. **彻底解决首页顶部模拟预览截断与挤压**：
   - 原因：首页轮播预览容器高度被限制在较小的扁平视口（360px 左右），而内部左侧导航栏因 `global.css` 与 `styles.css` 缺少对 `[inert]` 折叠子菜单的 `display: none` 强约束，导致 WORKS 下的 4 个子分类及外链在部分浏览器中意外泄漏展开；加之导航间距固定过大，整体高度超过容器高度被 `overflow: hidden` 裁切。
   - 修复：在 `scripts/local-admin/styles.css` 中将 `.canvas-home-hero` 改为标准的 `aspect-ratio: 16 / 9` 舒适画幅（保底高度 380px，最大限制在视口 72vh 内）；对折叠菜单 `.canvas-home-navigation .nav-submenu-reveal[inert]` 强制应用 `display: none !important;`，彻底杜绝子项泄漏；导航的 Logo、列表间距、字号全部重构为基于容器的动态 `clamp(...)` 比例，无论视口高矮，导航与封面大图构图均完整呈现、绝不截断。

关键文件：`scripts/local-admin/styles.css`、`scripts/local-admin/preview.js`。

检查结果：`npm run build` 通过（校验 28 份作品并生成 28 个静态页面）；`npm run check` 结果为 0 errors / 0 warnings / 15 hints；所有 38 项单元测试全部通过。未修改真实作品数据。前端 **1.9.2**，管理端 **1.9.5**。未发布或推送。

## 2026-11-24｜精简工作流规则与归档项目文档

- **改动**：将 `WORKFLOW.md` 中的通用流程与 `AGENTS.md` 合并精简为单一必读入口，移除失效路径（`src/data/portfolio.ts`、`交接与修改记录写作指南.md`）；功能规格归档至 `docs/feature-specs.md` 并更新 `PRODUCT.md` 引用，精简 `README.md`；将根目录两份摄影图集文档移入 `docs/`；将 `修改记录.md` 中 2026-11-21 及更早的 53 条记录归档至 `docs/changelog-archive.md`。
- **验证**：`npm run build` 通过（校验 28 份作品并生成 28 页）；根目录文件清理、53 条归档完整性与内部链接检查通过（0 失效链接）。
- **版本与发布**：前端 1.9.2 / 管理端 1.9.4（纯文档调整，未递增）；未发布或推送。

## 2026-11-24｜联系页与画布替换为指定实心 SVG 图标

按用户提供的三组精确 `<path>` 更新 [contact-icons.js](src/lib/content/contact-icons.js)（Remix Icon 实心 `-fill` 风格：`wechat-fill`、`instagram-fill`、`mail-fill`，保持 `viewBox="0 0 24 24" width="34" height="34" fill="currentColor"`），前台联系页与后台联系方式画布同步生效。

关键文件：`src/lib/content/contact-icons.js`。

检查结果：`npm run build` 通过（校验 28 份作品并生成 28 页）；`npm run check` 为 0 errors / 0 warnings / 15 hints；浏览器在 1440×900 实测 `http://localhost:4321/contact`（0 报错）与 `http://localhost:4321/admin/` 联系方式画布，三枚实心图标均清晰渲染且所见即所得。375px 手机端本次未单独复测（未验证）。前端 **1.9.2**，管理端 **1.9.4**。未发布或推送。

## 2026-11-24｜联系页统一替换为 Remix Icon 开源 SVG 图标并补充图标规则

针对此前手写联系图标风格不够统一及微信图标不够准确的问题，按用户确认方案替换为统一风格的开源 SVG 图标并固化项目规范：
1. **图标替换**：从 Remix Icon 官方获取同系列细线图标（`wechat-line`、`instagram-line`、`mail-line`），更新 [contact-icons.js](src/lib/content/contact-icons.js)，统一为 `viewBox="0 0 24 24" width="34" height="34"`；前台联系页与后台联系方式画布共用该模块，两端自动保持一致。
2. **规则记录**：在 [AGENTS.md](AGENTS.md) 新增规范，后续 UI 与品牌图标优先采用风格统一的免费开源 SVG 图标库（如 Remix Icon、Tabler Icons）或从 Icons8（`https://icons8.jp/`）获取同系列官方素材，避免手写不准确的简化路径。

关键文件：`src/lib/content/contact-icons.js`、`AGENTS.md`。

检查结果：`npm run build` 通过（校验 28 份作品并生成 28 页）；`npm run check` 为 0 errors / 0 warnings / 15 hints；浏览器在 1440×900 实测 `http://localhost:4321/contact`（0 报错，三枚细线图标与文案整齐对齐）与 `http://localhost:4321/admin/` 联系方式画布（三枚新图标正常渲染，无 404）。本次未单独复测 375px 手机端截图及画布编辑保存流程（未验证）。前端 **1.9.1**，管理端 **1.9.3**。未发布或推送。

## 2026-11-24｜参考原站重构联系页面与管理画布同步

对照 `https://linyongqi.studio.site/contact` 重构前台“联系”页面及后台联系方式画布，保持所见即所得：
1. **共享联系图标模块**：新增 `src/lib/content/contact-icons.js`，提供微信双气泡、Instagram 圆角方标、邮箱信封三个内联 SVG 图标（`currentColor`）。
2. **前台页面重构**：修改 `src/pages/contact.astro` 与 `src/styles/global.css`，移除 `SAY HELLO` 眉标、`CONTACT` 视觉标题、分割线及右侧 `↗` 箭头（保留无障碍 `.sr-only` 标题）；按 `wechat: Moom_man`、`instagram: eiki_undesign`、`email: blue.ighone@gmail.com` 顺序输出三行横向排列（`50×50px` 图标盒 + `14px` 浅细 `Noto Sans SC` 文案），保留 Instagram 外链与 `mailto:` 交互及轻微 hover 透明度反馈，不改动 `src/data/content/contact.json`。桌面端首行与侧栏 `HOME` 水平对齐，移动端（`<= 720px`）在视口内水平垂直居中。
3. **管理画布同步**：修改 `scripts/local-admin/preview.js` 与 `scripts/local-admin/styles.css`，复用 `CONTACT_ICONS` 与前台类名渲染三行联系方式并保留原地编辑与撤回/保存能力，清理旧版 `h1` 与 `.contact-static` 样式。

关键文件：`src/lib/content/contact-icons.js`、`src/pages/contact.astro`、`src/styles/global.css`、`scripts/local-admin/preview.js`、`scripts/local-admin/styles.css`。

检查结果：`npm run build` 通过（校验 28 份作品并生成 28 页）；`npm run check` 为 0 errors / 0 warnings / 15 hints；`node --test scripts/local-content.test.mjs` 1/1 通过。浏览器实测 `http://localhost:4321/contact` 桌面端（1440×900，0 报错，首行与 `HOME` 水平对齐）与移动端（375×812，水平垂直居中且无遮挡），并检查 `http://localhost:4321/admin/` 联系方式画布（三行图标与文案正常渲染，无 404）；管理画布内直接编辑后保存至 `contact.json` 未验证。前端 **1.9.0**，管理端 **1.9.2**。未发布或推送。

## 2026-11-24｜管理端下拉双箭头修复与首页小视口预览优化

修复管理画布在特定内嵌引擎或小视口下的两处界面异常：
1. 解决下拉框双箭头问题：在 `scripts/local-admin/styles.css` 中为 `.admin-body select` 补齐 `-webkit-appearance: none;` 与 `-moz-appearance: none;`，彻底清除内嵌 WebKit/Blink 引擎绘制的原生黑色倒三角（▼），仅保留设计规范要求的细线 SVG 下拉箭头（∨）。
2. 优化首页模拟预览在矮视口下的展示：在 `scripts/local-admin/preview.js` 中将首页画布中嵌入的侧边导航 `showAdminEntry` 设为 `false`，并在 `styles.css` 中对 `.canvas-home-navigation .admin-entry` 进行显示隐藏兜底，避免管理画布内部重复显示无意义的“管理内容 ↗”跳转外链并侵占本就紧凑的垂直空间，使 Logo、核心导航项在不同尺寸视口下展示更完整。

关键文件：`scripts/local-admin/styles.css`、`scripts/local-admin/preview.js`。

检查结果：`npm run build` 通过并校验 28 份作品生成 28 页；`npm run check` 结果为 0 errors / 0 warnings / 15 hints；所有现有单元测试通过。未修改真实作品 JSON 数据。前端 **1.8.4**，管理端 **1.9.1**。未发布或推送。

## 2026-11-24｜后台画布保存与媒体安全整改

按 [整改执行方案](docs/superpowers/plans/2026-11-24-admin-canvas-remediation.md) 实施九项：上传图片和视频写入本地待使用保护清单，跨服务模块重载保留未保存媒体；移动/改名时改写嵌套结构、Research Log 锚点和 URL 引用，并对引用作品检查读取版本，检测到另一标签页新改动时返回 409；被在线作品引用的目标不能移入回收站；内容版本、批次预校验、保存期间写入锁和失败回退保护整批 JSON/新增媒体。画布在线视频共用前台解析规则，组内 iframe 容器固定 16:9、链接从组件设置编辑，CSP 仅放行解析器使用的 YouTube/Bilibili 来源。移除旧作品画布分支，移动脏状态由已保存基线统一计算，共享摄影图集 2 旧内容选择，并把模板切换转换抽为纯函数。另补足移动/改名引用文件版本前置条件，防止联动写回覆盖旧标签页读到的新内容。

关键文件：`scripts/local-admin/storage.mjs`、`scripts/local-admin-integration.mjs`、`scripts/local-admin/api.js`、`scripts/local-admin/app.js`、`scripts/local-admin/preview.js`、`scripts/local-admin/styles.css`、`src/components/admin/PuckWorkEditor.jsx`、`src/lib/content/rewrite-work-links.js`、`src/lib/content/photography-gallery2.js`、`src/lib/admin/puck-work-document.js`、`src/lib/admin/template-transition.js` 及相应测试。

检查结果：全量 Node 测试 49/49 通过；`npm run check` 为 0 errors / 0 warnings / 15 hints；`npm run build` 校验 28 份作品并生成 28 页。浏览器在 4321 查看 Research Log 的 Fractal 前台及管理画布；前台显示两个在线视频及顺序，画布打开同一作品。修改后新版 iframe 画幅未能实测：PID 63370 无法由本执行环境停止。隔离副本经升级权限可启动于 4331，但前台 GET 为 500（日志报 Astro ClientRouter 虚拟样式缺少缓存编译元数据），管理 HTML GET 为 200；CUA 浏览器无法连接 4331。真实 GIF/MP4 上传保存重载、双标签页 UI 流程、完整保存失败重试、移动后点击链接、撤回/重做组合、模板切换重载、组内视频新版画幅及桌面/平板/手机对照均未验证；未修改真实作品 JSON。无 Git 元数据，修改前快照：`/private/tmp/linyongqi-homepage-admin-canvas-20261124/before/project-before.tar.gz`。前端 **1.8.4**，管理端 **1.9.0**。未发布或推送。

## 2026-11-24｜现有设计与样式组件提取方案

Codex 按 Impeccable document 记录前台作品集与管理窗口的现有颜色、字号、布局和组件，新增 [DESIGN.md](DESIGN.md) 与 `.impeccable/design.json`。按 extract 将重复颜色、间距、图标按钮、字段与弹层等写入 [提取方案](docs/design-extraction-plan.md)，列出既有复用点、迁移顺序与验收条件。本次仅新增文档及设计参考数据。

检查结果　浏览器查看桌面首页、《樓》前台与管理画布，并在 390px 重新载入《樓》前台。构建校验 28 份作品并生成 28 页。管理状态矩阵、精确排版一致性以及 Impeccable 面板预览未验证。前端 **1.8.4**，管理端 **1.8.8**。未发布或推送。

## 2026-11-24｜作品集受众与视觉约束

Codex 按 Impeccable teach 将作者确认的访客、展后二维码和 Instagram 等访问场景、作品展示目标及需保留的视觉特点写入 [PRODUCT.md](PRODUCT.md)，并将全站字号、字重和图标线条粗细的一致性列为设计约束。随后补记本地管理窗口的图标风格与线条、控件状态、字号层级、间距和对齐，具体尺寸引用 WORKFLOW.md 中的管理 UI 控件规范。同步更新交接，本次改动限于文档。

检查结果　桌面浏览器查看首页、Product 列表、作品《樓》和 About。`npm run build` 校验 28 份作品并生成 28 页。Google 姓名搜索表现、移动端及本地管理界面的实际视觉一致性未验证。前端 **1.8.4**，管理端 **1.8.8**。未发布或推送。

## 2026-11-24｜后台画布代码审查与整改执行方案

Codex 将两轮审查汇总为 [后台画布整改执行方案](docs/superpowers/plans/2026-11-24-admin-canvas-remediation.md)，包含草稿素材保护、站内链接、多标签页保存、整批保存、在线视频对照及四项代码简化。按依赖分为四批，每项列出现有入口、复现、实施和验收步骤，并说明本机服务重启、数据副本和回退方式。本次改动为方案和项目记录。

检查结果　`npm run build` 校验 28 份作品并生成 28 页。本轮浏览器及运行中保存 API 未验证，整改各项待实施。前端 **1.8.4**，管理端 **1.8.8**。未发布或推送。

## 2026-11-24｜技术整改第一二批与首页轮播可访问性

按 `docs/code-review-technical-remediation.md` 完成第一批及第二批：移除详情模板没有现行 DOM 入口的旧相册脚本；补齐 `Work`、`ContentBlock` 和 `SiteSettings` 类型；去掉同步内容函数的冗余 `await`；新增只读作品校验、`prebuild` 构建前门禁、`npm run check` 与 Astro/TypeScript 配置。存储校验错误增加区块字段定位，`writeContent` 原有写入/失败/媒体清理顺序未改。实测首页点选第二张后读屏仍读取第一张描述；将六张装饰封面统一空 alt，并在初始和切换时同步非当前图片 `aria-hidden` 与圆点 `aria-current`。Research Log 语言判断未改真实作品数据。

关键文件：`scripts/local-admin/storage.mjs`、`scripts/validate-work-content.mjs`、`package.json`、`package-lock.json`、`tsconfig.json`、`src/lib/content/types.ts`、`src/pages/works/[category]/[slug].astro`、`src/layouts/SiteLayout.astro`、`src/pages/index.astro`、`src/scripts/home-carousel.ts`、`src/scripts/home-cover-state.js`、`src/data/content/site.json`、`docs/code-review-technical-remediation.md`。

检查：`npm run validate:content` 校验 28 份作品通过；临时副本对 JSON 语法错、slug 不符、未知分类、嵌套结构错、缺失媒体等错误正确非零退出，并验证正向旧格式/可选字段/空图片占位及校验前后哈希不变。`node --test scripts/local-admin-storage.test.mjs` 为 10/10，通过；其中无效保存保留旧文件在隔离存储测试中确认。`node --test src/scripts/home-cover-state.test.mjs` 通过。`npm run check` 为 0 errors / 0 warnings / 16 hints。根路径和 `SITE_URL=https://example.github.io BASE_PATH=/linyongqi-homepage/ npm run build -- --outDir /private/tmp/linyongqi-homepage-subpath` 均构建 28 页；两次 `prebuild` 均校验 28 份内容。浏览器对照 Hakobi、摄影图集、Research 小标题与 Visual 小标题的前台/画布内容顺序；首页读屏问题修复前已复现，修后逻辑测试通过。favicon 根路径当前在深色模式注入 data URL；根/子路径实际请求、浅色模式、关闭自动反色未验证。摄影 Performance 面板虽打开但未取得可读 trace，Layout 次数/耗时和连续 resize 未验证；未作性能改动。尝试重启服务时 `astro dev stop` 明确因 PID 63370 属于另一个执行环境而 permission denied，shell 对 localhost 请求也不可达；真实 Astro API 加载、成功保存/失败保存接口与重载未验证，未触碰真实作品数据。前端 **1.8.4**，管理端 **1.8.8**。未发布或推送。

## 2026-11-24｜技术代码审查逐条复核与修复方案

逐项复核 `docs/code-review-technical.md` 的 13 条，新增 `docs/code-review-technical-remediation.md`。确认详情旧相册脚本无现行 DOM 入口、`leftSections` 与 `subheading` 类型确有遗漏、构建缺共享作品校验。按影响安排代码清理、类型、校验和后续专项的修改与验收。首页空替代文本按图片语义判断，摄影放大窗先测性能。此次只编写方案及交接记录。

检查　根路径和 GitHub 子路径各构建出 28 个 HTML 页面及 sitemap。两套 HTML 各有 394 个去重本地媒体引用，缺失 0。当前数据中的 393 个去重媒体路径缺失 0。复用现有作品保存前校验在内存检查 28 份作品，28 份通过。未验证浏览器交互、读屏、性能、前台与画布视觉对照和全量类型检查。前端 **1.8.3**，管理端 **1.8.7**。未发布或推送。

## 2026-11-23｜后台管理页本地内容读取停滞

用户反馈 `/admin/` 一直显示“正在读取本地内容…”。复现时 Astro 状态仍报告原服务 PID 62530 运行，但页面数据读取未完成；普通停止操作因服务由其他执行环境启动而被拒。通过有权限的受控重启恢复本地 Astro 服务（新 PID 63370），刷新后台后已显示 Product 分类及 14 个作品，首页背景等内容也已载入。具体导致旧进程不再响应的系统原因未知。排查时的临时 `console.info` 诊断已撤销，`scripts/local-admin/app.js` 与诊断前备份一致；无应用代码或作品数据改动。关键位置：`scripts/local-admin/app.js` 的 `boot()`/`refreshImages()` 仅用于定位，未修改。

检查：浏览器刷新后实际载入编辑器和本地内容；`npm run build` 成功生成 28 页。未单独复核本次浏览器控制台错误；未运行测试（代码未改）。前端 **1.8.3**，管理端 **1.8.7**。未发布或推送。

## 2026-11-23｜全项目排查与媒体保存保护

按 `docs/全项目代码排查与分批修复任务书.md` 建立基线并记录阶段结果于 `docs/全项目代码排查与修复记录.md`。修复管理端图片删除忽略撤回历史引用的问题；混排 `mediaComposition` 现在允许保存等待选图的空图片项，保留相邻文字与顺序。更新过时的存储、内容快照、群组结构和 Puck 转换测试断言。关键文件：`scripts/local-admin/storage.mjs`、`scripts/local-admin-storage.test.mjs`、`scripts/local-content.test.mjs`、`scripts/puck-media-placement.test.mjs`、`scripts/puck-work-document.test.mjs`。

检查：修改前在隔离副本复现历史 GIF 可被删除；修改后实际 API 删除返回 400，静态资源仍为 200，孤儿清理保留历史引用；两次历史登记、回收站图片保留/恢复、GIF 上传与字节读取、组合群组保存重载、失败保存后重试及空图片占位保存重载均已在临时副本验证。`node --test scripts/*.test.mjs src/lib/admin/component-clipboard.test.js`：27/27 通过。根路径及 `SITE_URL=https://example.github.io BASE_PATH=/linyongqi-homepage/ npm run build` 均成功，各报告 28 页。重启后 29 个本地 URL 均 HTTP 200；32 个内容 JSON 的 393 个媒体引用缺失 0；子路径 HTML 资源缺失 0，28 个 sitemap 地址均含 base path，前台静态 JS 272,155 字节且未发现管理端/Puck 标记。浏览器管理页 14 张图片缺失 0、已捕获控制台 error/warn 0；CUA 随后导航超时，因此全页控制台、交互及桌面/平板/手机画布对照未验证。任务书列五类，实际内容源只有 Product、Research Log、Visual、Photography；Installation 缺数据，未自行新增。前端 **1.8.3**，后台管理页面 **1.8.7**。未改作品 JSON，未发布或推送。

## 2026-11-22｜GIF 上传栈溢出与二进制直传

管理端作品正文的图片、摄影图集、轮播、宽幅图片和群组图片入口现在接受 GIF；GIF 绕过 canvas WebP 压缩，原始帧数据直接以二进制上传，避免 Base64 扩容及大 JSON 序列化。文件名与 MIME 不一致时按 `.gif` 归一化。服务端增加 `.gif` 的 MIME 校验、25 MB 二进制限制、作品图片路径验证、列表和删除识别，静态图片响应使用 `image/gif`。前台沿用 `<img>` 渲染。关键文件：`src/components/admin/PuckWorkEditor.jsx`、`scripts/local-admin/api.js`、`scripts/local-admin/storage.mjs`、`scripts/local-admin-integration.mjs`。

检查：用户后续报 “Request body must be valid JSON”；确认是新版前端已发送二进制，但管理服务仍使用旧 JSON 路由。重启服务后，真实 `127.0.0.1:4321` API 收到 MIME 为空的 `.gif` 文件并返回 201；静态读取返回 200 和 `image/gif`，字节完全一致；删除临时 GIF 返回 200。`/admin/` 与图片列表 API 均返回 200。另用三图横向群组数据模拟追加第四张并往返转换，结构保留。`npm run build` 成功生成 27 页。完整浏览器选择流程仍未复验（CUA 内核不可用），请刷新管理页后用原文件确认。未改作品内容。前端 **1.8.3**，后台管理页面 **1.8.6**。未发布或推送。

## 2026-11-21｜图片悬停放大层增加轻微阴影

在共用的图片悬停放大副本上增加 `0 4px 16px rgb(0 0 0 / 14%)` 柔和阴影；只影响放大层，普通图片及原版面不变。管理画布的悬停效果预览也调用同一逻辑。关键文件：`src/lib/content/image-hover-preview.js`。

检查：本地管理画布「#.2205」第一张图的悬停放大预览可见，放大层计算样式为 `rgba(0, 0, 0, 0.14) 0px 4px 16px 0px`；未应用或保存任何草稿。Photography「忘れられた傘」页面仅启用点击放大，未用于核验悬停效果。`npm run build` 成功生成 27 页。前端 **1.8.2**，后台管理页面 **1.8.4**。未发布或推送。

## 2026-11-21｜三图群组间歇性漏出 Placement 面板

确认群组内部排序 DropZone 虽包在 `inert` 容器中，拖媒体时仍会接收 Puck 拖放；当落点命中它时，图片会直接进组，绕过 Placement 面板。现在组件栏媒体拖动期间显式禁用群组内部 DropZone，只保留 Placement 覆盖层；根画布回调也优先读取当下高亮的群组 Placement 区，再用插入索引兼容兜底。另保留根/群组两种落点处理及拖动状态计时器防竞态。关键文件：`scripts/local-admin/styles.css`、`src/components/admin/PuckWorkEditor.jsx`。

本地 Research Log「#.2205 Fractal & Furniture(chinese)」含三张图片的横排群组实拖：Placement 面板出现；选择 “Add to Existing Group” 后该群组图片数从 3 增至 4。撤回两次后原群组恢复 3 张，保存按钮禁用，未写入测试内容。`npm run build` 成功生成 27 页。前端 **1.8.1**，后台管理页面 **1.8.3**。未发布或推送。

---

更早记录（2026-11-21 及以前共 53 条）已归档至 [docs/changelog-archive.md](docs/changelog-archive.md)。
