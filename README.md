# 全栈项目图谱 · Full-Stack Atlas

> 从「开源仓库图谱」升级而来：以 Java 后端 × Vue / React / uni-app 前端的全栈视角，重新统计并整理项目、知识与开源参考。
> 风格对齐 [agent-learning-hub](https://heiguan12138.github.io/agent-learning-hub/)：一张卡片地图，能搜索、能筛选、能直达仓库与在线站点。

- 在线站点：<https://heiguan12138.github.io/opensource-atlas/>
- 主人：[`HEIGUAN12138`](https://github.com/HEIGUAN12138)

## 页面上有什么

| 板块 | 内容 |
| --- | --- |
| 顶部 KPI | 3 个全栈项目、19.9 万行业务源码、1,411 个源码文件、3 份知识沉淀、420 篇技术笔记、19 条开源参考 |
| 我做了什么 | 项目与沉淀时间线 + 整理口径（6 步）+ 数据快照说明 |
| 代码都写在哪 | 环形图：Java 后端 48.8% / React 前台 49.7% / Vue·uni-app 1.5% |
| 我的全栈项目 | 项目代码量条形图 + 3 张项目卡片（源码规模、技术标签、后端/前端/在线链接） |
| 知识与笔记 | Vue3 电商笔记、Spring 源码研究指南、技术博客 |
| 开源项目 · 按业务领域 | 11 个领域筛选 + 实时搜索 + fork / 镜像 / 教程 / 课程卡片 |

## 收录口径

- **自有全栈项目**：后端 + 前端 / 移动端都在手的项目，共 3 个：
  - 摸鱼岛 `fish-island`（二开改造，Java + React / Umi）
  - 合家云社区后台 `hjy`（Java + Vue 2 管理台）
  - 生活日志 `life-log-uniapp`（uni-app / Vue 3 + Java 补充接口）
- **知识沉淀**：Vue3 电商笔记（14 章 / 69 篇）、Spring 源码研究指南、技术博客（420 篇 / 11 类）。
- **源码统计**：Java / Vue / TS / TSX / JS / JSX / Python / Notebook；
  排除 `.git`、`node_modules`、`target`、`dist`、`build`、`.umi` 等依赖与构建产物；
  fish-island 前端约 33 万行游戏数值数据表与 `public/vditor` 第三方静态资源不计入，避免规模虚高。
- **开源参考**：fork / 镜像 / 教程 / 课程项目单列，不计入自有项目合计。原有 fork、镜像均保留，按业务领域归档；新增尚硅谷前端研究院（atguigu-fe）10 个课程项目、黑马程序员（itheima1）1 个全栈区块链教程，卡片直接链接原仓库。

## 改数据

只需要改 `data/repos.js`（唯一数据源）：

- `timeline` / `steps` / `scopeNote`：顶部「我做了什么」
- `endDistribution` / `distNote`：环形图
- `projNote` / `projects`：项目条形图与项目卡片
- `notes`：知识与笔记卡片
- `categories` / `repos`：开源领域筛选、搜索与卡片

新增一个自有项目（追加到 `projects`）：

```js
{
  id: "my-project",
  title: "项目展示名",
  name: "条形图里的短名",
  kind: "own",              // own | based | know
  kindText: "我的项目 · 全栈",
  desc: "一句话说明项目与前后端技术栈",
  tags: ["Java", "Spring Boot", "Vue 3"],
  metrics: [
    { v: "42", l: "源码文件" },
    { v: "3,213", l: "源码行" },
    { v: "2 端", l: "前后端双仓" }
  ],
  links: [
    { label: "后端仓库（私有）↗", url: "https://github.com/...", cls: "plink muted" },
    { label: "在线站点 ↗", url: "https://...", cls: "plink ext" }
  ],
  note: "可选说明",
  codeFiles: 42,
  codeLines: 3213
}
```

新增一个开源参考（追加到 `repos`）：

```js
{
  id: "my-repo",
  name: "仓库展示名",
  category: "warehouse",      // 对应 categories 里的 id
  icon: "📦",
  desc: "一句话说明它解决什么业务问题",
  upstream: "https://github.com/xxx/yyy",
  mine: "https://github.com/HEIGUAN12138/yyy",  // fork / 镜像；没有就留空
  kind: "fork",               // fork | mirror | link
  kindText: "GitHub Fork",
  fullstack: true,            // 是否打「全栈」标记
  tags: ["Java", "Vue"],
  metrics: [
    { v: "154", l: "上游 star" },
    { v: "Java", l: "主语言" },
    { v: "MIT", l: "许可证" }
  ],
  note: "可选提示"
}
```

改完刷新页面即可，无需构建。

## 目录结构

```
opensource-atlas/
├── index.html          # 页面骨架
├── assets/
│   ├── style.css       # 全部样式（响应式，沿用 agent-learning-hub 配色）
│   └── app.js          # 渲染、环形图、条形图、筛选与搜索
├── data/
│   └── repos.js        # 唯一数据源
└── README.md
```

纯静态站点，零依赖、零构建，GitHub Pages 直接托管。

## 本地预览

```powershell
python -m http.server 8899 --directory opensource-atlas
# 打开 http://127.0.0.1:8899/
```

## 交互

- 开源参考：领域标签筛选 + 实时搜索（匹配仓库名、描述、技术栈、领域与提示）
- `/` 聚焦搜索，`Esc` 清空关键词
- 空结果会自动提示，不会白屏
- 所有链接新窗口打开
- 移动端单列自适应；尊重 `prefers-reduced-motion`
