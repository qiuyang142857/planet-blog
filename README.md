# 🪐 Planet Blog · 给好奇心留一颗星球

给每篇 Markdown 配一颗小行星。文件名决定颜色和轨道，新增文章不会打乱原来的星系。喜欢这套设计，欢迎点右上角 **Star ⭐**，再用 **Use this template → Create a new repository** 建自己的博客。

![极光首页，桌面版](docs/home.jpg)
![文章星系与分类](docs/posts.jpg)

[看手机预览](docs/mobile.jpg) · [原站「星球的极夜」](https://blog.yangplanet.top/) · [直接看 Vibe Coding 提示词](#vibe-coding)

原站用 Next.js 和 Supabase 管理双语内容、相册与互动实验。这个版本把极光首屏、轨道图案和阅读体验独立出来，使用 Node.js 和 marked 构建静态 HTML。无需账号、数据库或 API Key。包含文章分类和可记忆的明暗切换。原站后台、私人数据、相册地图和实验室均未打包。

## 十分钟换成你的博客

安装 Node.js 22 或更新版本。在自己创建的仓库目录里运行以下命令。只想先试试也可以直接克隆本仓库。

```bash
git clone https://github.com/qiuyang142857/planet-blog.git
cd planet-blog
npm ci
npm run dev
```

打开 http://127.0.0.1:4173 。改完源文件后按 Ctrl+C 并重新运行 `npm run dev`。预览服务不会自动刷新。

1. 在 `site.json` 改站名、作者、简介和标题。标题用 `\n` 指定换行。
2. 替换 `assets/sky.webp`。若照片的主体偏左，调整 `assets/style.css` 中 header 的背景定位。示例文章也引用了这张图。
3. 在 `posts/` 新建 `first-light.md`。文件名用小写英文字母、数字或短横线，保留 `index` 给首页。第一行写标题，第二行填日期和分类。分类会自动出现，按日期倒序排列。删掉三篇样例即可清空示例内容。

```md
# 晚风从窗台经过
2026-10-01 | 日记

趁天还亮，拍下今天最后一片云。

![海湾](assets/sky.webp)
```

4. 运行 `npm run build`。只发布生成的 `dist/`。在 Vercel 中导入自己的仓库，选择 Other，构建命令填 `npm run build`，输出目录填 `dist`。每次构建会清空 dist，请把原稿留在 posts。
5. 下划线开头的 Markdown 会跳过构建，公开仓库里仍可看到原文件。所有 assets 文件都会发布。只使用可信的 Markdown，marked 允许嵌入 HTML。

<a id="vibe-coding"></a>
## Vibe Coding ｜把“宇宙感”拆成四轮可检查的改动

下面按原站设计和开源版实现重构了提示词，方便在 Codex 等工具里逐轮使用。当前版本已经实现基础效果。想练习时先提交一个基线，每次只替换一轮中的一个变量，保留改动前后的同尺寸截图。

**开场先让 AI 找到边界**

> 先读 README、site.json、build.js 和 assets 下的代码。告诉我首页、文章和配色分别由哪个文件生成。保留静态构建和相对路径，别直接改 dist。每轮先列要改的文件，改完运行 npm run build，报告实测结果和没测到的部分。已有的效果保留。

### 01 · 让天空占据第一眼

> 只改 site.json 和 assets/style.css。把首页做成一本夜行随笔的封面。极光亮部留在上方，左下是两行短标题，下面只留一句介绍和一个向下入口。只在文字背后加深渐变。桌面看山脊，手机保留极光最亮的弧线。先给我两组背景定位做比较。

在 390 × 844 和 1440 × 960 下看标题有没有多出一行，向下入口能否直达文章。换照片后优先改裁切位置。

### 02 · 每篇文章都有自己的星球

> 检查 build.js 的 planet(slug) 和 CSS 的 .planet。让同一个文件名稳定生成色相、轨道倾角与公转周期。不要按数组下标选色。保留一颗渐变球、一根细椭圆线、一颗小月亮。试试把暖黄高光改成浅冰蓝，其他几何参数不动。首页和正文共用同一个函数。

记下 orbit.md 的星球，新增一篇日期更晚的文章再构建。旧星球应保持原色和倾角。文件改名会改变图案，不同文件也可能碰巧同色。

### 03 · 给动效一个停止条件

> 在 assets/style.css 里只让卫星沿轨道移动，周期 18 到 28 秒。模拟 prefers-reduced-motion: reduce 时让月亮停在轨道上。不要让标题、正文或卡片跟着浮动。说明怎样在浏览器验证。

正常模式等几秒，月亮应移动。打开系统减弱动态效果，刷新后月亮仍可见且静止。

### 04 · 从看风景切换到读文字

> 只调整文章页的 article 样式。保留 680px 正文宽度，尝试宋体和系统黑体两个版本。用含长代码、引用和照片的文章做测试。检查 assets/ui.js，确保切换夜间模式后刷新仍保持，手机上只有代码块可以横向滚动。

点“代码”应只剩一篇示例，打开后切换明暗并刷新，再回列表点“全部”。检查正文和页脚都能看清。

**美学词库**　极夜蓝 Polar Night · 蓝调时刻 Blue Hour · 极光绿 Aurora Green · 低饱和摄影 · 编辑式留白 · 细线椭圆轨道 · 柔光渐变 · 慢速公转。每次挑两个词，给它们指定位置和可观察的变化。

## 授权和素材

代码与示例文章使用 [MIT](LICENSE)。封面为 Johannes Groll 的 [Lofoten, Norway](https://commons.wikimedia.org/wiki/File:Lofoten,_Norway_(Unsplash).jpg)，[CC0](https://creativecommons.org/publicdomain/zero/1.0/)，已调色、缩放并转为 WebP。截图展示本主题。原站的其他文字、照片和个人资料不包含在本仓库的授权范围内。
