/* 全栈项目图谱 · 数据源
   改内容只动这里：projects（自有全栈项目）、notes（知识沉淀）、repos（开源参考）。
   页面脚本 assets/app.js 负责渲染；所有链接均为站内真实仓库或在线站点。
*/
window.ATLAS_DATA = {
  updated: "2026-12-28",
  owner: "HEIGUAN12138",

  totals: {
    projects: 3,
    knowledge: 3,
    repos: 19,
    codeFiles: 1411,
    codeLines: 199424,
    notes: 420
  },

  timeline: [
    {
      date: "2026-08",
      title: "合家云社区后台（hjy）",
      desc: "从后端接口到 Vue 管理台，把社区物业场景的品牌 / 商户数据做成了一个前后端双仓的练手项目。",
      tags: ["42 源码文件", "3,213 代码行", "前后端双仓"],
      links: [
        { label: "后端仓库（私有）", url: "https://github.com/HEIGUAN12138/hjy-community-backend", cls: "plink muted" },
        { label: "前端仓库（私有）", url: "https://github.com/HEIGUAN12138/hjy-admin-frontend", cls: "plink muted" }
      ]
    },
    {
      date: "2026-08",
      title: "生活日志（life-log-uniapp）",
      desc: "用 uni-app + Vue 3 做移动端生活记录 MVP，同时在同一仓库补上 Spring Boot 的待办 / 财务 / 看板接口和建表 SQL。",
      tags: ["uni-app", "30 源码文件", "2,818 代码行"],
      links: [
        { label: "GitHub 仓库（私有）", url: "https://github.com/HEIGUAN12138/life-log-uniapp", cls: "plink muted" }
      ]
    },
    {
      date: "2026-11",
      title: "摸鱼岛（fish-island）二次开发",
      desc: "基于 lhccong 的开源版改造：去掉 MinIO 改本地磁盘存储、鱼窝聊天室开关、股市指数数据源、登录态恢复，前端按 /fish/ 子路径部署。",
      tags: ["1,339 源码文件", "19.3 万行", "已上线 feiyuzai.com"],
      links: [
        { label: "后端仓库（私有）", url: "https://github.com/HEIGUAN12138/fish-island-backend", cls: "plink muted" },
        { label: "前端仓库（私有）", url: "https://github.com/HEIGUAN12138/fish-island-frontend", cls: "plink muted" },
        { label: "在线站点 feiyuzai.com", url: "https://feiyuzai.com/", cls: "plink ext" }
      ]
    },
    {
      date: "2026-11",
      title: "Vue3 电商笔记 & Spring 源码研究指南",
      desc: "把 Vue3 电商实战整理成 14 章、69 篇材料的学习站点；同时写了一份锁定 Spring 6.0.23 的只读源码阅读路线。",
      tags: ["14 章 / 69 篇", "Spring 6.0.23 基线"],
      links: [
        { label: "Vue3 在线站点", url: "https://heiguan12138.github.io/vue3-project-xtx-site/", cls: "plink ext" },
        { label: "Vue3 源仓库（私有）", url: "https://github.com/HEIGUAN12138/vue3-project-xtx", cls: "plink muted" },
        { label: "Spring 研究指南（私有）", url: "https://github.com/HEIGUAN12138/spring-source-study", cls: "plink muted" }
      ]
    },
    {
      date: "2026-12",
      title: "技术博客 · 420 篇笔记",
      desc: "把 2019 年至今的 Java、后端、前端、运维、产品等笔记重新归档为 11 个分类，纯静态站点托管在 GitHub Pages。",
      tags: ["420 篇笔记", "11 个分类", "196 篇后端底座"],
      links: [
        { label: "在线站点", url: "https://heiguan12138.github.io/tech-blog-site/", cls: "plink ext" },
        { label: "GitHub 仓库", url: "https://github.com/HEIGUAN12138/tech-blog-site", cls: "plink" }
      ]
    }
  ],

  steps: [
    { no: "STEP 01", title: "盘点仓库", desc: "以 @HEIGUAN12138 的仓库为准，自有仓库与 fork / 镜像逐条核对" },
    { no: "STEP 02", title: "判定全栈", desc: "后端 + 前端（Vue / React / uni-app）都在手里，才计入自有全栈" },
    { no: "STEP 03", title: "统计源码", desc: "Java / Vue / TS / TSX / JS / JSX / Python / Notebook 统一计数" },
    { no: "STEP 04", title: "剔除噪声", desc: "依赖、构建产物、.umi、第三方静态资源与数值数据表不计" },
    { no: "STEP 05", title: "卡片成图", desc: "每个项目 3 个指标 + 技术标签 + 后端 / 前端 / 在线链接" },
    { no: "STEP 06", title: "开源单列", desc: "fork / 镜像保留为业务参考，不混进自有项目合计" }
  ],

  scopeNote: "最终收录 3 个自有全栈项目、3 份知识沉淀与 19 条开源参考；其中新增尚硅谷前端研究院 10 个课程项目、黑马程序员 1 个全栈区块链教程（直接链接原仓库）。数据取自 2026-12-28 的本地仓库与 GitHub 归档，自有项目合计不含 fork / 镜像。",

  endDistribution: [
    {
      name: "Java 后端",
      short: "Java",
      desc: "Spring Boot / Spring MVC / MyBatis-Plus",
      lines: 97244,
      files: 1082,
      color: "#5b5bf6"
    },
    {
      name: "React 前台",
      short: "React",
      desc: "TypeScript / Umi / Ant Design Pro",
      lines: 99150,
      files: 303,
      color: "#22c55e"
    },
    {
      name: "Vue / uni-app",
      short: "Vue",
      desc: "Vue 2 管理台 / Vue 3 移动端",
      lines: 3030,
      files: 26,
      color: "#f59e0b"
    }
  ],

  distNote: "统计口径：源码文件 = Java / Vue / TS / TSX / JS / JSX / Python / Notebook；排除 .git、node_modules、target、dist、build、.umi 等依赖与构建产物。fish-island 前端另有约 33 万行游戏数值数据表（src/pages/Game/Life/engine/data）与 public/vditor 第三方静态资源，未计入，避免规模虚高。",

  projNote: "按当前工作副本统计：Java 后端 97,244 行 / 1,082 文件，React 前台 99,150 行 / 303 文件，Vue / uni-app 3,030 行 / 26 文件；合计 1,411 个源码文件、199,424 行。fish-island 占全部自有源码的 97%，其中后端 94,243 行、前端 99,150 行（已剔除前端游戏数据表与第三方静态资源）。",

  projects: [
    {
      id: "fish-island",
      title: "摸鱼岛 fish-island",
      name: "摸鱼岛 fish-island",
      kind: "based",
      kindText: "我的项目 · 二开改造",
      desc: "基于 lhccong 开源版二次开发的一站式摸鱼站：热榜聚合、鱼窝聊天室、鱼圈动态、阅读、小游戏与工具箱。后端去掉 MinIO 改本地磁盘存储，补了聊天室开关、股市指数数据源与登录态恢复；前端按 /fish/ 子路径部署。",
      tags: ["Java 8", "Spring Boot", "WebFlux", "MySQL", "Redis", "React 18", "Umi", "Ant Design Pro", "TypeScript", "WebSocket"],
      metrics: [
        { v: "1,339", l: "源码文件" },
        { v: "19.3 万", l: "业务源码行" },
        { v: "2 端", l: "后端 + 前端仓库" }
      ],
      links: [
        { label: "后端仓库（私有）↗", url: "https://github.com/HEIGUAN12138/fish-island-backend", cls: "plink muted" },
        { label: "前端仓库（私有）↗", url: "https://github.com/HEIGUAN12138/fish-island-frontend", cls: "plink muted" },
        { label: "在线站点 feiyuzai.com ↗", url: "https://feiyuzai.com/", cls: "plink ext" },
        { label: "上游 lhccong ↗", url: "https://github.com/lhccong/fish-island-backend", cls: "plink muted" }
      ],
      note: "二开范围：本地磁盘存储、鱼窝聊天室开关、股市指数数据源、登录态恢复、/fish/ 子路径部署；基于 lhccong/fish-island-backend 与 fish-island-frontend 的开源版。代码规模为当前工作副本（后端 94,243 行 / 1,036 文件 + 前端 99,150 行 / 303 文件）。",
      codeFiles: 1339,
      codeLines: 193393
    },
    {
      id: "hjy-community",
      title: "合家云社区后台 hjy",
      name: "合家云社区后台",
      kind: "own",
      kindText: "我的项目 · 全栈",
      desc: "社区物业场景的管理后台练习：Spring Boot 2.7 + MyBatis-Plus + Redis 提供品牌 / 商户数据接口；Vue 2.7 + Element UI 管理台包含登录、看板、商品与表格示例页。",
      tags: ["Java 8", "Spring Boot 2.7", "MyBatis-Plus", "Druid", "Redis", "MySQL", "JWT", "Vue 2.7", "Element UI", "Vue Router", "Vuex"],
      metrics: [
        { v: "42", l: "源码文件" },
        { v: "3,213", l: "源码行" },
        { v: "2 端", l: "前后端双仓" }
      ],
      links: [
        { label: "后端仓库（私有）↗", url: "https://github.com/HEIGUAN12138/hjy-community-backend", cls: "plink muted" },
        { label: "前端仓库（私有）↗", url: "https://github.com/HEIGUAN12138/hjy-admin-frontend", cls: "plink muted" }
      ],
      note: "后端 hjy-community-backend 25 个 Java 文件 / 2,136 行；前端 hjy-admin-frontend 17 个 Vue / JS 文件 / 1,077 行。",
      codeFiles: 42,
      codeLines: 3213
    },
    {
      id: "life-log",
      title: "生活日志 life-log-uniapp",
      name: "生活日志 life-log",
      kind: "own",
      kindText: "我的项目 · 全栈 MVP",
      desc: "uni-app + Vue 3 移动端生活记录 MVP：事务、财务、看板、生活日志、我的五个底部菜单；同一仓库附 Spring Boot 的待办 / 财务 / 看板接口与建表 SQL，前端本地运行时用 uni storage 存数据。",
      tags: ["uni-app", "Vue 3", "微信小程序", "Java", "Spring Boot", "MyBatis", "MySQL"],
      metrics: [
        { v: "30", l: "源码文件" },
        { v: "2,818", l: "源码行" },
        { v: "5 个", l: "底部菜单" }
      ],
      links: [
        { label: "GitHub 仓库（私有）↗", url: "https://github.com/HEIGUAN12138/life-log-uniapp", cls: "plink muted" }
      ],
      note: "前端 9 个文件 / 1,953 行（7 个 Vue 页面 + 2 个 JS）；后端补充 21 个 Java 文件 / 865 行，附 2 份 SQL 建表脚本。",
      codeFiles: 30,
      codeLines: 2818
    }
  ],

  notes: [
    {
      id: "vue3-notes",
      title: "Vue3 电商项目实战笔记",
      kind: "know",
      kindText: "知识沉淀",
      desc: "把 Vue3 电商前台从项目起步到支付页拆成 14 章：每章配专业版、白话版、案例分析、练习自测、进一步学习与交互图表 6 种材料，另附学习路线图、术语总表与跨主题整合。",
      tags: ["Vue 3", "Pinia", "Vue Router", "Vite", "电商前台", "学习笔记"],
      metrics: [
        { v: "14", l: "章节" },
        { v: "69", l: "篇 Markdown" },
        { v: "6 种", l: "每章材料类型" }
      ],
      links: [
        { label: "在线站点 ↗", url: "https://heiguan12138.github.io/vue3-project-xtx-site/", cls: "plink ext" },
        { label: "源仓库（私有）↗", url: "https://github.com/HEIGUAN12138/vue3-project-xtx", cls: "plink muted" }
      ],
      note: "覆盖项目起步、Vue3 入门、Pinia 入门、Layout / Home / 分类 / 商品详情 / 购物车 / 登录 / 会员中心 / 订单 / 支付等章节；在线站点公开，源仓库私有。"
    },
    {
      id: "spring-source",
      title: "Spring Framework 源码研究指南",
      kind: "know",
      kindText: "知识沉淀",
      desc: "面向「会用 Spring 但没读过源码」的工程师：以 Spring 6.0.23 为基线（对照 5.3.31），从 IoC 容器、Bean 生命周期、AOP、事务到 Spring MVC，配只读 + 断点阅读路线与核心类清单。",
      tags: ["Spring 6", "IoC", "AOP", "事务", "Spring MVC", "源码阅读"],
      metrics: [
        { v: "6.0.23", l: "Spring 基线版本" },
        { v: "5.3.31", l: "对照版本" },
        { v: "4 大", l: "核心模块" }
      ],
      links: [
        { label: "GitHub 仓库（私有）↗", url: "https://github.com/HEIGUAN12138/spring-source-study", cls: "plink muted" }
      ],
      note: "一份约 10.8 KB 的阅读指南，强调只读与断点调试：先跑起来、再看调用栈，不建议一开始就逐行啃源码。"
    },
    {
      id: "tech-blog",
      title: "技术博客 · 420 篇笔记",
      kind: "know",
      kindText: "知识沉淀",
      desc: "2019 年至今的 Java、后端、前端、运维、产品等笔记重新归档为 11 个分类，纯静态站点由 GitHub Pages 托管，按分类即可浏览。",
      tags: ["Java", "JVM", "Spring", "MySQL", "Vue", "工程化", "运维", "静态站点"],
      metrics: [
        { v: "420", l: "篇笔记" },
        { v: "11", l: "个分类" },
        { v: "196", l: "篇后端技术底座" }
      ],
      links: [
        { label: "在线站点 ↗", url: "https://heiguan12138.github.io/tech-blog-site/", cls: "plink ext" },
        { label: "GitHub 仓库 ↗", url: "https://github.com/HEIGUAN12138/tech-blog-site", cls: "plink" }
      ],
      note: "分类里体量最大的几块：后端技术底座 196 篇、产品级理解 46 篇、前端与工程化 45 篇、服务器与运维 21 篇。"
    }
  ],

  categories: [
    { id: "construction", name: "工程与建筑", icon: "🏗️", desc: "工地、施工、现场管理" },
    { id: "retail",       name: "零售与电商", icon: "🛒", desc: "商城、订单、交易" },
    { id: "property",     name: "物业与社区", icon: "🏢", desc: "小区、物业、业主服务" },
    { id: "warehouse",    name: "仓储与物流", icon: "📦", desc: "WMS、库存、出入库" },
    { id: "erp",          name: "企业信息化", icon: "🏭", desc: "ERP、进销存、制造业" },
    { id: "community",    name: "社区与论坛", icon: "💬", desc: "论坛、贴吧、内容社区" },
    { id: "learning",     name: "学习与资源", icon: "📚", desc: "知识库、技术合集" },
    { id: "frontend",     name: "前端与小程序", icon: "📱", desc: "小程序、跨端、全栈示例" },
    { id: "medical",      name: "医疗健康", icon: "🏥", desc: "挂号、诊疗、医疗后台" },
    { id: "mobility",     name: "出行与代驾", icon: "🚗", desc: "网约车、代驾、出行服务" },
    { id: "blockchain",   name: "区块链与 Web3", icon: "⛓️", desc: "区块链、智能合约、Web3" }
  ],

  repos: [
    {
      id: "yf-construction",
      name: "智慧工地 YFConstruction",
      category: "construction",
      icon: "🏗️",
      desc: "工程现场管理，覆盖项目、人员、设备与安全。",
      upstream: "https://gitee.com/qingyun-software/YFConstruction",
      mine: "https://github.com/HEIGUAN12138/YFConstruction",
      kind: "mirror",
      kindText: "Gitee 镜像",
      fullstack: true,
      tags: ["Java", "Vue", "工程现场"],
      metrics: [
        { v: "50", l: "上游 star" },
        { v: "Java", l: "主语言" },
        { v: "MulanPSL-2.0", l: "许可证" }
      ],
      note: ""
    },
    {
      id: "shopxo",
      name: "ShopXO 商城",
      category: "retail",
      icon: "🛒",
      desc: "开源电商系统，支持多端、多商户与营销玩法。",
      upstream: "https://gitee.com/zongzhige/shopxo",
      mine: "https://github.com/HEIGUAN12138/shopxo",
      kind: "mirror",
      kindText: "Gitee 镜像",
      fullstack: true,
      tags: ["PHP", "多端前端", "多商户", "电商"],
      metrics: [
        { v: "23,784", l: "上游 star" },
        { v: "PHP", l: "主语言" },
        { v: "MIT", l: "许可证" }
      ],
      note: ""
    },
    {
      id: "wechat-owner-service",
      name: "HC 小区物业 WechatOwnerService",
      category: "property",
      icon: "🏢",
      desc: "开源物业管理系统：缴费、报修、投诉、访客与公告。",
      upstream: "https://gitee.com/java110/WechatOwnerService",
      mine: "https://github.com/HEIGUAN12138/WechatOwnerService",
      kind: "mirror",
      kindText: "Gitee 镜像",
      fullstack: true,
      tags: ["Java", "Vue", "小程序", "物业"],
      metrics: [
        { v: "1,582", l: "上游 star" },
        { v: "Java", l: "主语言" },
        { v: "Apache-2.0", l: "许可证" }
      ],
      note: ""
    },
    {
      id: "jeewms",
      name: "JeeWMS 仓储管理系统",
      category: "warehouse",
      icon: "📦",
      desc: "仓储管理开源版，覆盖入库、出库、库位与盘点。",
      upstream: "https://github.com/erzhongxmu/JeeWMS",
      mine: "https://github.com/HEIGUAN12138/JeeWMS",
      kind: "fork",
      kindText: "GitHub Fork",
      fullstack: true,
      tags: ["Java", "Spring MVC", "Web 前端", "WMS"],
      metrics: [
        { v: "154", l: "上游 star" },
        { v: "Java", l: "主语言" },
        { v: "GPL-3.0", l: "许可证" }
      ],
      note: ""
    },
    {
      id: "t3rik-erp",
      name: "t3rik-erp 轻量 ERP",
      category: "erp",
      icon: "🏭",
      desc: "轻量 ERP 系统，进销存与生产管理。",
      upstream: "https://github.com/WangSanPing/t3rik-erp",
      mine: "https://github.com/HEIGUAN12138/t3rik-erp",
      kind: "fork",
      kindText: "GitHub Fork",
      fullstack: true,
      tags: ["Java", "Spring Boot 3", "Vue", "uni-app", "ERP"],
      metrics: [
        { v: "70", l: "上游 star" },
        { v: "Java", l: "主语言" },
        { v: "Apache-2.0", l: "许可证" }
      ],
      note: ""
    },
    {
      id: "linfeng-community",
      name: "凌风社区 linfeng-community",
      category: "community",
      icon: "💬",
      desc: "论坛 / 贴吧系统，Java + Vue + uni-app 前后端分离，支持板块、帖子与回复。",
      upstream: "https://github.com/virus010101/linfeng-community",
      mine: "https://github.com/HEIGUAN12138/linfeng-community",
      kind: "fork",
      kindText: "GitHub Fork",
      fullstack: true,
      tags: ["Java", "Vue", "uni-app", "论坛", "BBS"],
      metrics: [
        { v: "615", l: "上游 star" },
        { v: "Vue", l: "主语言" },
        { v: "未声明", l: "许可证" }
      ],
      note: "上游未声明 LICENSE，仅供学习参考。"
    },
    {
      id: "byoungd-up",
      name: "byoungd/up 技术资源合集",
      category: "learning",
      icon: "📚",
      desc: "技术资源合集，长期更新的学习路线与资料清单。",
      upstream: "https://github.com/byoungd/up",
      mine: "https://github.com/HEIGUAN12138/up",
      kind: "fork",
      kindText: "GitHub Fork",
      fullstack: false,
      tags: ["JavaScript", "学习路线", "技术资源"],
      metrics: [
        { v: "70,888", l: "上游 star" },
        { v: "JavaScript", l: "主语言" },
        { v: "未识别", l: "许可证" }
      ],
      note: ""
    },
    {
      id: "book-mall-mini",
      name: "图书商城小程序",
      category: "frontend",
      icon: "📱",
      desc: "小程序全栈示例：页面、组件与后端接口串讲。",
      upstream: "https://www.aiyuanma.vip/posts/book-mall-pure-mini-program",
      mine: "",
      kind: "link",
      kindText: "教程外链",
      fullstack: true,
      tags: ["小程序", "全栈示例", "教程"],
      metrics: [
        { v: "教程原文", l: "类型" },
        { v: "小程序 + 后端", l: "覆盖" },
        { v: "外链", l: "位置" }
      ],
      note: "教程原文，非仓库。"
    },
    {
      id: "sg-syt-vue3",
      name: "尚硅谷 · 尚医通前台（Vue3）",
      category: "medical",
      icon: "🏥",
      desc: "尚医通前台项目：Vue3 + TypeScript，尚硅谷医疗全栈课程的前端 C 端实现。",
      upstream: "https://github.com/atguigu-fe/syt-vue3",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["Vue 3", "TypeScript", "尚医通", "医疗健康", "尚硅谷"],
      metrics: [
        { v: "Vue 3", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-syt-admin-vue3",
      name: "尚硅谷 · 尚医通后台（Vue3）",
      category: "medical",
      icon: "🏥",
      desc: "尚医通后台管理系统 Vue3 版本，尚硅谷医疗全栈课程的 B 端管理台。",
      upstream: "https://github.com/atguigu-fe/syt-admin-vue3",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["Vue 3", "后台管理", "尚医通", "医疗健康", "尚硅谷"],
      metrics: [
        { v: "Vue 3", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-syt-admin-react",
      name: "尚硅谷 · 尚医通后台（React）",
      category: "medical",
      icon: "🏥",
      desc: "尚医通后台 React 版：React 18、TypeScript、Vite、Ant Design 5、Redux、UnoCSS，含自动路由与 KeepAlive。",
      upstream: "https://github.com/atguigu-fe/syt-admin-react",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["React 18", "TypeScript", "Vite", "Ant Design 5", "Redux", "UnoCSS", "尚医通", "尚硅谷"],
      metrics: [
        { v: "React 18", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-shp-mall-mp",
      name: "尚硅谷 · 尚品汇微信小程序",
      category: "retail",
      icon: "🛒",
      desc: "尚品汇微信小程序前端源码，尚硅谷电商全栈课程的小程序端实现。",
      upstream: "https://github.com/atguigu-fe/guigu-shp-mall-mp",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["微信小程序", "JavaScript", "尚品汇", "电商", "尚硅谷"],
      metrics: [
        { v: "小程序", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-sph-mall-admin",
      name: "尚硅谷 · 尚品汇后台管理（Vue3）",
      category: "retail",
      icon: "🛒",
      desc: "尚品汇后台管理系统 Vue3 版本：Vue3 + Vite + TypeScript + Pinia，电商后台前端。",
      upstream: "https://github.com/atguigu-fe/guigu-sph-mall-admin",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["Vue 3", "Vite", "TypeScript", "Pinia", "尚品汇", "电商后台", "尚硅谷"],
      metrics: [
        { v: "Vue 3", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-driver-driver",
      name: "尚硅谷 · 乐尚代驾司机端",
      category: "mobility",
      icon: "🚗",
      desc: "代驾项目司机端：uni-app + Vue3 + tmui 小程序实现。",
      upstream: "https://github.com/atguigu-fe/designated-driver-minprogram-driver",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["uni-app", "Vue 3", "tmui", "小程序", "代驾", "尚硅谷"],
      metrics: [
        { v: "uni-app", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-driver-passenger",
      name: "尚硅谷 · 乐尚代驾乘客端",
      category: "mobility",
      icon: "🚗",
      desc: "代驾项目乘客端：uni-app + Vue3 + tmui 小程序实现。",
      upstream: "https://github.com/atguigu-fe/designated-driver-minprogram-passenger",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["uni-app", "Vue 3", "tmui", "小程序", "代驾", "尚硅谷"],
      metrics: [
        { v: "uni-app", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-smart-factory",
      name: "尚硅谷 · 智慧工厂数字孪生",
      category: "erp",
      icon: "🏭",
      desc: "智慧工厂前端：Vue3 + TypeScript + Three.js + ECharts + Mock.js + axios-mock-adapter。",
      upstream: "https://github.com/atguigu-fe/smartFactory",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["Vue 3", "TypeScript", "Three.js", "ECharts", "Mock.js", "数字孪生", "尚硅谷"],
      metrics: [
        { v: "Vue 3", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，接口数据由 Mock 提供。"
    },
    {
      id: "sg-logistics-admin",
      name: "尚硅谷 · 仓储物流后台（Vue3）",
      category: "warehouse",
      icon: "📦",
      desc: "仓储物流管理系统 Vue3 前端源码，尚硅谷 Vue3 实战课程项目。",
      upstream: "https://github.com/atguigu-fe/logistics-admin-vue3",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["Vue 3", "后台管理", "仓储物流", "尚硅谷"],
      metrics: [
        { v: "Vue 3", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源，后端服务不在本仓库。"
    },
    {
      id: "sg-h5-activity",
      name: "尚硅谷 · 校庆福利抽奖 H5",
      category: "frontend",
      icon: "🎉",
      desc: "尚硅谷 10 周年校庆新学员福利抽奖 H5 活动页：Vue3 + TypeScript。",
      upstream: "https://github.com/atguigu-fe/guiug-h5-activity",
      mine: "",
      kind: "course",
      kindText: "尚硅谷课程",
      fullstack: false,
      tags: ["Vue 3", "TypeScript", "H5", "活动页", "尚硅谷"],
      metrics: [
        { v: "Vue 3", l: "主技术栈" },
        { v: "尚硅谷", l: "来源" },
        { v: "前端仓库", l: "仓库范围" }
      ],
      note: "尚硅谷前端研究院开源（上游本身为 fork 项目）。"
    },
    {
      id: "hm-blockchain",
      name: "黑马 · 120天全栈区块链开发",
      category: "blockchain",
      icon: "⛓️",
      desc: "黑马程序员 120 天全栈区块链开发开源教程，覆盖 JavaScript、区块链与 Hyperledger Fabric 等。",
      upstream: "https://github.com/itheima1/BlockChain",
      mine: "",
      kind: "course",
      kindText: "黑马课程",
      fullstack: true,
      tags: ["黑马程序员", "JavaScript", "区块链", "Hyperledger Fabric", "全栈", "教程"],
      metrics: [
        { v: "4,655", l: "上游 star" },
        { v: "JavaScript", l: "主语言" },
        { v: "全栈教程", l: "类型" }
      ],
      note: "黑马程序员（itheima1）官方开源教程；直接链接原仓库。"
    }
  ],

  footNote: "数据来源：本地仓库（fish-island）、GitHub 归档（hjy-community-backend / hjy-admin-frontend / life-log-uniapp）与知识笔记仓库；开源参考沿用原 opensource-atlas 的 fork / 镜像清单，并新增黑马程序员（itheima1）与尚硅谷前端研究院（atguigu-fe）的官方开源课程项目（直接链接原仓库）。统计时间为 2026-12-28。源码口径见上方「代码都写在哪」；自有项目合计只计 3 个全栈项目，fork / 镜像与课程项目单列。私有仓库需登录 GitHub 后访问。"
};
