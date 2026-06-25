当前版本v1.1

文件结构

Yara-Feng.github.io/
├── index.html            ← 完整的单页网站
├── assets/
│   ├── css/style.css     ← Apple 极简风格样式
│   └── js/main.js        ← 滚动监听、动画、交互
├── README.md
└── UI_Design.md

已实现的页面模块
模块	内容
导航栏	固定顶部、毛玻璃效果、滚动高亮激活态（黑色胶囊）
Hero	60/40 布局，大标题含蓝色强调，下载简历 & 联系我按钮
数据概览	4 张统计卡片 — 4年+ / 10+ 项目 / 20+ 文章 / 3+ AI项目
关于我	个人介绍，核心理念强调
职业经历	时间轴 + 卡片布局 — 中国电信 / 奇安信 / 中国联通 / 赛尔网络
技能矩阵	5 个分类卡片 — Security / Network / Development / AI / Management
核心项目	3 张项目卡片 — 资产识别 / 漏洞管理 / SOC 优化
AI Lab	3 个 AI 项目卡片 — Mini Agent / 个人网站 / Claude Code 学习
学习记录	3 列博客列表 — 网络安全 / AI 开发 / 职业成长
成长路线图	纵向时间线 — 2020 → Security × AI Architect
联系方式	4 张联系卡片 — 邮箱 / GitHub / 微信公众号 / 小红书

设计规范严格遵循
🎨 色彩：#111111 标题 / #555555 正文 / #888888 辅助 / #EEEEEE 分割线
🔵 强调色：#4F8CFF (安全蓝) / #CFF7E8 (AI 绿) / #B58AF3 (辅助紫)
📐 布局：max-width: 1280px，padding: 0 40px
🧭 导航：80px 高度，backdrop-filter: blur(20px)，胶囊型激活态
🃏 卡片：border-radius: 24px，box-shadow: 0 10px 40px rgba(0,0,0,.08)
✨ 动效：仅淡入 + 上移（fadeInUp），无花哨动画
📱 响应式：适配桌面 / 平板 / 手机


下一版计划:
将当前单页个人网站重构为多页面架构。

首页仅承担品牌展示与导航功能。

职业经历、项目作品、AI实验室、技术博客均为独立页面。

所有内容采用 Content Layer + Markdown 驱动。

新增内容时无需修改 React 组件，仅新增 Markdown 文件即可自动生成页面。

采用：

Next.js App Router
MDX
Contentlayer
Tailwind CSS
shadcn/ui

目标：

网站内容增长到100篇文章、50个项目时仍然易于维护。

---

# v1.2 开发记录

**日期**: 2025-06-25  
**版本**: v1.1 → v1.2  
**主题**: 单页网站重构为多页面 Next.js 架构，MDX 内容驱动

## 技术栈选型

| 技术 | 版本 | 用途 |
|---|---|---|
| Next.js | 14.2.35 | App Router 框架，静态导出 |
| TypeScript | 5.5 | 类型安全 |
| Tailwind CSS | 3.4 | 样式系统 |
| Velite | 0.1.1 | 内容管理（Contentlayer 继任者） |
| Framer Motion | 11.3 | 滚动动画（替代 IntersectionObserver） |
| Lucide React | 0.400 | 图标库 |

> **关于 Contentlayer → Velite**: Contentlayer 已停止维护，选择其精神继任者 Velite。两者理念一致：Zod schema 定义类型，MDX frontmatter 自动验证，生成类型安全的 TypeScript 集合。

## 架构变更

### 从单页到多页

```
v1.1:  index.html（全部内容单页）
v1.2:  / 首页（品牌展示 + 导航枢纽）
       /career          → 职业经历列表
       /career/[slug]   → 职业经历详情
       /projects        → 项目作品列表
       /projects/[slug] → 项目详情
       /ai-lab          → AI Lab 列表
       /ai-lab/[slug]   → AI 项目详情
       /blog            → 学习记录列表
       /blog/[slug]     → 文章详情
```

### 内容驱动

所有内容存储在 `content/` 目录的 `.mdx` 文件中：

```
content/
├── career/          # 4 个职业经历 MDX
├── projects/        # 3 个项目 MDX
├── ai-lab/          # 3 个 AI 项目 MDX
└── blog/            # 3 篇初始文章 MDX
```

新增内容只需：
1. 在对应目录创建 `.mdx` 文件
2. 填写 frontmatter（slug, title, tags 等）
3. 运行 `npm run build`
4. 新页面自动生成

### 设计 Token 迁移

v1.1 的 CSS 自定义属性 1:1 迁移到 Tailwind 配置：

- `--color-heading #111111` → `text-heading`
- `--color-accent #4F8CFF` → `text-accent bg-accent`
- `--radius-card 24px` → `rounded-card`
- `--shadow-card` → `shadow-card`
- `--max-width 1280px` → `max-w-site`
- `--nav-height 80px` → `h-nav`

## 项目结构

```
Yara-Feng.github.io/
├── content/              ← 所有内容（.mdx 文件）
├── src/
│   ├── app/              ← Next.js App Router 页面
│   ├── components/       ← React 组件
│   │   ├── layout/       # Navbar, Footer, Container
│   │   ├── home/         # Hero, Stats, About, Skills, Roadmap, Contact
│   │   ├── career/       # CareerTimeline, CareerCard
│   │   ├── projects/     # ProjectGrid, ProjectCard
│   │   ├── ai-lab/       # AILabGrid, AILabCard
│   │   ├── blog/         # BlogList, BlogCard
│   │   └── shared/       # SectionTitle, Button, Reveal, BackLink
│   ├── lib/              # content.ts, utils.ts, constants.ts
│   └── styles/           # globals.css
├── public/               # 静态资源
├── velite.config.ts      # Velite 内容集合配置
├── tailwind.config.ts    # Tailwind 设计 Token 配置
├── next.config.js        # Next.js 静态导出配置
└── .github/workflows/    # GitHub Actions 部署
```

## 关键实现细节

### 动画（Reveal 组件）

用 `framer-motion` 的 `whileInView` 替代 v1.1 的 `IntersectionObserver`：

```tsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-40px' }}
  transition={{ duration: 0.6, ease: 'easeOut' }}
>
  {children}
</motion.div>
```

### 导航栏

- 固定顶部，毛玻璃效果（`backdrop-blur-xl bg-white/82`）
- 滚动阴影监听
- 胶囊型激活态（黑色背景 + 白色文字）
- 客户端组件（`'use client'`），支持 `usePathname`

### 静态导出

所有页面在构建时预渲染为静态 HTML：
- `output: 'export'` 配置
- `generateStaticParams` 为每个动态路由生成页面
- 共生成 21 个静态页面

### GitHub Pages 部署

- `.github/workflows/deploy.yml` 自动构建部署
- `public/.nojekyll` 防止 Jekyll 处理 `_next/` 路径
- `images.unoptimized: true` 禁用图片优化（静态导出限制）

## 构建验证

```
✓ Compiled successfully
✓ Generating static pages (21/21)

Route         Pages
/             1 (首页)
/career       1 (列表) + 4 (详情) = 5
/projects     1 (列表) + 3 (详情) = 4
/ai-lab       1 (列表) + 3 (详情) = 4
/blog         1 (列表) + 3 (详情) = 4
/404          1
─────────────────────────────
总计          21 个静态页面
```

## v1.2 新增功能

- [x] 多页面架构（首页 + 4 个内容频道）
- [x] MDX 内容驱动（新增内容只需创建 .mdx 文件）
- [x] 类型安全的内容集合（Velite + Zod schema）
- [x] 设计 Token 完整迁移（CSS 变量 → Tailwind config）
- [x] 声明式滚动动画（Framer Motion）
- [x] GitHub Actions 自动部署
- [x] 13 个原始内容文件（4 职业 + 3 项目 + 3 AI + 3 博客）

## 已知限制

- MDX 正文渲染暂为占位符（Velite 0.1.1 MDX 编译与 static export 集成需进一步调试）
- 当前使用 frontmatter 结构化数据渲染详情页，可满足当前内容需求
- 移动端导航菜单尚未实现（v1.1 中为隐藏，v1.2 需补充汉堡菜单）
- `next/image` 因静态导出需要 `unoptimized: true`

## 下一步（v1.3 计划）

- 完善 MDX 正文渲染（文章详情页显示完整富文本内容）
- 移动端响应式导航（汉堡菜单）
- 深色模式支持
- 搜索功能
- 标签/分类筛选
- 图片优化方案
- RSS Feed