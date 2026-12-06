# 通信原理 Wiki

按通信链路学习通信原理。站点包含 23 节先修课、46 个通信专题、星座与采样实验，以及《通信原理》和 *Digital Communications* 的教材索引。

## 本地运行

需要 Node.js 22.23.4 或更高版本。

```sh
npm ci
npm run dev
```

开发服务器会打印访问地址。修改 Markdown 后可直接刷新检查。

```sh
npm run build
npm run preview
```

`npm run build` 将站点生成到 `dist/`。已有构建产物时，也可以在项目目录运行 `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` 预览。请通过 HTTP 打开站点，全文搜索需要读取静态索引文件。

## 内容与代码

| 路径 | 用途 |
| --- | --- |
| `docs/index.md` | 首页与零基础学习路线，也决定主线课的先后顺序 |
| `docs/prep/` | 按信号、概率、信息论组织的先修课 |
| `docs/topics/` | 按通信系统、调制、接收、编码等主题组织的课程正文 |
| `docs/lab/` | 数字调制识别实验和学习手册 |
| `docs/references/` | 教材章节、PDF 页码与视频课件索引 |
| `nav.json` | 顶部导航、分组与章节顺序 |
| `src/` | 通用页面模板、静态路由、搜索索引和学习进度 |
| `public/assets/` | 采样和数字调制实验的浏览器脚本与样式 |

## 添加一篇课程

1. 在相应专题目录新建一个 `.md` 文件。页首写 `title` 和可选的 `description`。需要记录进度的课程还应有唯一且稳定的 `lesson`。
2. 给正文写一个一级标题，再用二级标题组织知识点、例题和教材出处。页内目录从二、三级标题生成。自测可以用 `<details>` 折叠答案。
3. 将文档的路径去掉 `.md` 后加入 `nav.json`。例如 `docs/topics/modulation/psk.md` 对应 `topics/modulation/psk`，站内目标是 `/topics/modulation/psk/`。正文中可用相对链接。
4. 如果这一课属于零基础主线，在 `docs/index.md` 的路线区间中加入有序课程链接。保留 `guide:start` 和 `guide:end` 注释，构建会读取其间的顺序来生成继续学习和上下课链接。

行内公式用 `$` 包围 LaTeX，例如 `$e^{j\theta}=\cos\theta+j\sin\theta$`。独立公式在前后各放一行 `$$`。Wiki 在构建时用 KaTeX 渲染这些公式。

进度以浏览器的站点地址为范围保存，并沿用原站存储键。更换域名或端口后，新地址有自己的浏览器进度。教材页码对应原学习资料里的 PDF 版本，项目提供章节定位和互链，PDF 文件可用自己的副本查阅。

## 架构参考

OI Wiki 按主题组织 `docs/`，在 `mkdocs.yml` 里集中配置多级导航，再构建成静态 HTML。它的编写指南展示了如何在正文里使用标题、内链、数学公式和折叠内容。这个项目采用相同的内容组织方式，用 Astro 构建页面和搜索索引。只有进度、搜索交互和实验计算在浏览器中运行。 [OI Wiki 目录](https://github.com/OI-wiki/OI-wiki/tree/master/docs) · [OI Wiki 构建配置](https://github.com/OI-wiki/OI-wiki/blob/master/mkdocs.yml) · [OI Wiki 编写指南](https://github.com/OI-wiki/OI-wiki/blob/master/docs/intro/format.md)
