/**
 * 个人主页配置文件
 * 以后想修改主页上的名字、简介、链接、标签或作品，只需要改这个文件即可！
 */
window.SITE_CONFIG = {
  // 顶部与网页标题
  siteTitle: "Zhutingxuan · 个人主页",
  domain: "zhutingxuan.ggff.net",
  blog: {
    label: "进入博客",
    ctaText: "阅读我的极简博客",
    url: "https://blog.zhutingxuan.ggff.net"
  },
  gongfang: {
    label: "攻防题库",
    ctaText: "网络攻防期末题库",
    url: "https://gongfang.zhutingxuan.ggff.net"
  },

  // 1. 个人简介卡片
  profile: {
    name: "Zhutingxuan",          // 显示的昵称或姓名（可改为你的中文名/网名）
    avatarText: "ZT",             // 没有图片头像时显示的字母缩写
    avatarImage: "",              // 可填头像图片网址，留空则自动使用精致字母头像
    badge: "在线 · 上海",          // 状态小标签
    role: "学生 · 好奇心驱动的探索者",
    bio: "你好，欢迎来到我的数字小站。这里用来记录我的学习轨迹、随手折腾的小项目、平时收藏的好用网站，以及一点生活灵感。",
    location: "上海，中国",
    timezone: "Asia/Shanghai",
    highlights: [
      { label: "当前坐标", value: "上海 · 浦东" },
      { label: "目前专注", value: "学习与效率探索" },
      { label: "小站年份", value: "Since 2026" }
    ]
  },

  // 2. 联系方式与社交链接（把 url 改成你的真实主页链接；email 改成你想公开的邮箱）
  socials: [
    {
      id: "blog",
      name: "个人博客",
      handle: "blog.zhutingxuan.ggff.net",
      url: "https://blog.zhutingxuan.ggff.net",
      icon: "blog",
      accent: "#0D9488"
    },
    {
      id: "github",
      name: "GitHub",
      handle: "@ztx1312993922",
      url: "https://github.com/ztx1312993922",
      icon: "github",
      accent: "#111827"
    },
    {
      id: "xiaohongshu",
      name: "小红书",
      handle: "查看我的日常笔记",
      url: "#",
      icon: "xiaohongshu",
      accent: "#EF4444"
    },
    {
      id: "bilibili",
      name: "Bilibili",
      handle: "收藏与视频动态",
      url: "#",
      icon: "bilibili",
      accent: "#00A1D6"
    },
    {
      id: "email",
      name: "电子邮箱",
      handle: "z22308972@gmail.com",
      copyText: "z22308972@gmail.com", // 点击直接复制邮箱
      url: "",
      icon: "mail",
      accent: "#2563EB"
    }
  ],

  // 3. 兴趣爱好 & 技能标签
  tags: {
    skills: [
      { label: "AI 工具应用", color: "#2563EB" },
      { label: "效率工作流", color: "#059669" },
      { label: "网页搭建入门", color: "#7C3AED" },
      { label: "信息整理", color: "#D97706" },
      { label: "Markdown 写作", color: "#0284C7" }
    ],
    hobbies: [
      { emoji: "📚", label: "阅读与笔记" },
      { emoji: "🎧", label: "听歌放空" },
      { emoji: "📷", label: "随手记录生活" },
      { emoji: "☕", label: "城市漫步" },
      { emoji: "🛠️", label: "折腾新奇软件" },
      { emoji: "🎬", label: "看电影与纪录片" }
    ]
  },

  // 4. 常用网站收藏（快捷导航）
  bookmarks: [
    {
      name: "GitHub",
      desc: "代码托管与免费网站部署",
      url: "https://github.com",
      tag: "工具"
    },
    {
      name: "Notion",
      desc: "日常笔记与知识库整理",
      url: "https://www.notion.so",
      tag: "效率"
    },
    {
      name: "Bilibili",
      desc: "自学教程与优质长视频",
      url: "https://www.bilibili.com",
      tag: "学习"
    },
    {
      name: "MDN Web Docs",
      desc: "最权威的网页技术查阅手册",
      url: "https://developer.mozilla.org/zh-CN/",
      tag: "文档"
    },
    {
      name: "Unsplash",
      desc: "高清无版权简约摄影图库",
      url: "https://unsplash.com",
      tag: "素材"
    },
    {
      name: "Cloudflare",
      desc: "免费 DNS 解析与网站加速",
      url: "https://dash.cloudflare.com",
      tag: "运维"
    }
  ],

  // 5. 作品展示 & 学习记录（type 可选 "project" 或 "note"）
  showcase: [
    {
      type: "project",
      typeLabel: "作品项目",
      title: "电力网络攻防 · 期末交互题库",
      summary: "收录《电力网络攻击与防御技术（2025年版）》全七章 841 题与 72 张原文档配图，支持单选/判断/简答/编程交互刷题、即时解析、错题本与模拟考试。",
      date: "2026.11",
      tags: ["期末复习", "交互题库", "Cloudflare"],
      url: "https://gongfang.zhutingxuan.ggff.net"
    },
    {
      type: "project",
      typeLabel: "作品项目",
      title: "我的极简个人博客",
      summary: "极简远山侧边栏 + 柔和动态粒子背景，支持分类、标签、归档与在线 Markdown 写作，部署在 Cloudflare。",
      date: "2026.11",
      tags: ["极简博客", "Cloudflare", "D1"],
      url: "https://blog.zhutingxuan.ggff.net"
    },
    {
      type: "project",
      typeLabel: "作品项目",
      title: "我的第一个个人主页",
      summary: "拥有专属域名 zhutingxuan.ggff.net 后搭建的极简白底卡片主页，托管在 Cloudflare Pages。",
      date: "2026.11",
      tags: ["HTML/CSS", "Cloudflare Pages"],
      url: "https://zhutingxuan.ggff.net"
    },
    {
      type: "note",
      typeLabel: "学习记录",
      title: "从零搞懂域名与网站上线",
      summary: "记录从申请免费域名、配置 DNS 解析到让自己的网页支持 HTTPS 访问的完整过程。",
      date: "2026.11",
      tags: ["域名", "DNS", "建站笔记"],
      url: "#"
    },
    {
      type: "project",
      typeLabel: "作品项目",
      title: "常用效率网站与工具清单",
      summary: "整理日常学习、文档写作与 AI 辅助工具，持续补充好用且轻量的网页小工具。",
      date: "2026.11",
      tags: ["效率", "工具箱"],
      url: "#"
    },
    {
      type: "note",
      typeLabel: "学习记录",
      title: "个人知识库搭建思路",
      summary: "如何用简洁的标签体系记录课程笔记、阅读摘录和灵感卡片，让资料更容易被再次找到。",
      date: "2026.11",
      tags: ["知识管理", "方法论"],
      url: "#"
    }
  ]
};
