# 交接

**当前状态**　已将新作品 `Fade` 的日/英作品说明精简为 2 段（日文约 292 字、英文约 123 词，去除重复列举并保留全部实验信息），并完成了全站三语文本校对、去 AI 味润色与多语言（EN / JP / ZH）对应修复（包含 Research Log 切换 `EN / JP` 保留已展开文章锚点、`HomePage` / `AboutPage` 日文无障碍属性、`SourceCard` 前后台语言一致、`about.json` 日文自述断段与说话人修正、`forgotten-umbrella.json` 串语与 `one-year.json` `IMG_8520` 编号修正）。`npm run build`（28 文件校验 + 56 页静态构建）通过。前端 **1.19.3**，管理端 **1.15.2**；未发布或推送。

**下一步 / 卡点**　待用户在本地预览确认精简后的 `Fade` 英/日文案及全站润色效果（以及确认 `umbrella-book.json` 占位页内容与 `about.json` 中文落款是否补充「羽田机场上空」），同时继续确认单个图片轮播「悬停继续播放」、小标题间距（`site.json` 中 `subheading.paddingBottom: 2` 暂保留）与侧栏 `EN / JP` 切换效果，按指令再决定是否提交或发布。其余历史待验收项：真机确认 `hakobi` 等多图组合入场动画、iOS 26 Safari 摄影灯箱抽屉顶部透出、公网部署后提交 `sitemap-index.xml`。

**长期待办**　补验 GIF 真实上传/拖入/保存，模板/摄影说明/跨分类移动与撤回、旧标签草稿/控件、站外拖拽、手机编辑及 `@puckeditor/core` 第三方 `rsms.me` 字体 CSP；摄影放大窗三模板/连续 resize/长说明/窄屏性能；favicon 根/子路径/浅色/关闭自动反色；首页轮播键盘/随机/自动；Research Log 语言切换撤回/重载；Installation 数据或文档待确认。

**最近 5 轮**

- 2026-12-30｜精简新作品 `Fade` 的日/英作品说明：由 4 段压缩至 2 段（日文 543 字→292 字、英文 195 词→123 词），合并第 3、4 段对三种漂白实验的重复列举并保留全部实验事实；`npm run build` 与 `natural-japanese` 检查通过。
- 2026-12-30｜全站三语文本审查、去 AI 味润色、多语言对应修复与 `Fade` 英译补全：补齐 `fade.json` 英文正文，修复 Research Log 切语保留展开锚点、`HomePage`/`AboutPage` 日文可访问性属性、`SourceCard` 前后台语言一致、`about.json` 日文断段与说话人颠倒、`forgotten-umbrella.json` 串语、`one-year.json` `IMG_8520` 编号及全站英/日/中错字与 AI 腔；`npm run build`、`npm run check` 与本地浏览器 5 项核验通过。
- 2026-12-30｜完善单个图片轮播「悬停继续播放」为纯自动播放模式：开启后 `CarouselControls.astro` 不再渲染左右切换按钮，`content-image-carousel.ts` 在无按钮时仍持续自动轮播并禁用手动点击，同步更新后台勾选文案；`npm run build` 通过。
- 2026-12-30｜为单个图片轮播组件新增「悬停继续播放」独立开关（默认关闭）：在管理端组件设置菜单「图片效果」分组中增加「悬停继续播放」复选框，补齐 Puck 往返序列化、存储校验与三处轮播模板的 `data-continue-on-hover` 透传，前台 `content-image-carousel.ts` 开启时跳过悬停暂停监听；`npm run build`、重启本地服务及浏览器核对通过。
- 2026-12-21｜彻底根治首次经站内超链接跳转研究日志的时序差异：将 `SiteLayout.astro` 中的 `research-articles.ts` 由动态 `import()` 恢复为静态导入（确保首次跳转即同步命中 `astro:after-swap`），并为 `animateArticle` 增加 `duration === 0` 保护；`npm run build` 与浏览器桌面/移动端全路由实测通过。
