# 个人网站设计规范 (sheji.md)

## 项目概述

**项目名称：** Yara 个人品牌网站  
**版本：** v2.0  
**技术栈：** Next.js 15 + TypeScript + Tailwind CSS + Framer Motion  
**部署：** GitHub Pages (静态导出)

---

## 设计理念

### 整体气质

Apple 官网 × Notion × Linear × Vercel

传达：**专业、可信、克制、理性、成长型工程师**

- 不要像销售
- 不要像培训讲师
- 不要像网红博主
- 更像："一个认真做技术的人"

### 目标用户

- HR（人力资源）
- 技术面试官
- 招聘经理
- 潜在合作伙伴
- 技术社区同行

### 网站目标（30 秒法则）

用户在 30 秒内了解：
1. 我是谁
2. 我做过什么
3. 我擅长什么
4. 我正在学习什么
5. 为什么值得联系我

---

## 色彩系统

| Token | 色值 | 用途 |
|-------|------|------|
| `--color-heading` | `#111111` | 标题文字 |
| `--color-body` | `#555555` | 正文文字 |
| `--color-muted` | `#888888` | 辅助文字 |
| `--color-border` | `#EEEEEE` | 分割线 |
| `--color-accent` | `#4F8CFF` | 安全蓝（主强调色） |
| `--color-accent-ai` | `#CFF7E8` | AI 绿 |
| `--color-accent-aux` | `#B58AF3` | 辅助紫 |

### 背景交替

为创造视觉节奏，各区域背景交替使用白色与浅灰：

| 区域 | 背景色 |
|------|--------|
| Hero | `#FFFFFF` |
| About | `#FAFAFA` |
| Career | `#FFFFFF` |
| Projects | `#FAFAFA` |
| Skills | `#FFFFFF` |
| Contact | `#FAFAFA` |

---

## 字体系统

### 标题字体

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

用于：h1、h2、h3、h4、导航 Logo

### 正文字体

```css
font-family: 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
```

用于：正文段落、列表、辅助文字

### 字号层级

| 层级 | 大小 | 字重 | 用途 |
|------|------|------|------|
| h1 | 56px → 36px (mobile) | 700 | Hero 标题 |
| h2 | 32px | 600 | 区域标题 |
| h3 | 22px | 600 | 卡片标题 |
| body-lg | 18px | 400 | 引导段落 |
| body | 16px | 400 | 正文 |
| body-sm | 14px | 400 | 辅助文字 |

---

## 布局规范

### 容器

```css
max-width: 1280px;
padding: 0 40px;   /* desktop */
padding: 0 24px;   /* tablet */
padding: 0 16px;   /* mobile */
margin: 0 auto;
```

### 垂直间距

```
Hero:       pt-[160px] pb-20
Stats:      pb-20
About:      py-24
Career:     py-24
Projects:   py-24
Skills:     py-24
Contact:    py-24
Footer:     py-12
```

### 区域最大宽度

| 区域 | 最大宽度 |
|------|----------|
| About 正文 | 720px (居中) |
| 卡片 | 自适应网格 |
| Hero 内容 | 全宽 1280px |

---

## 导航规范

### 导航栏

```css
height: 80px;
position: fixed;
top: 0;
z-index: 50;
background: rgba(255, 255, 255, 0.82);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

- 左侧：Logo "Yara"（Inter Bold 22px, #111111）
- 右侧：导航链接（关于、经历、项目、技能、联系）
- 激活态：胶囊型黑底白字（`bg-[#111] text-white rounded-full`）
- 滚动阴影：`window.scrollY > 10` 时添加 `box-shadow`
- 移动端：汉堡菜单 → 下拉面板

### 导航链接

```css
padding: 8px 16px;
border-radius: 100px;
font-size: 15px;
font-weight: 500;
color: #555555;
transition: all 200ms;
```

- 默认：灰色文字
- Hover：黑色文字
- 激活：黑底白字胶囊

---

## 卡片规范

### 统一卡片样式

```css
border-radius: 24px;
background: white;
box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
padding: 32px;
transition: all 300ms ease;
```

### Hover 状态

```css
transform: translateY(-4px);
box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
```

---

## 动效规范

### 允许的动效

使用 **Framer Motion**，仅允许以下 4 种动效：

| 动效 | 触发方式 | 参数 |
|------|----------|------|
| 淡入 (fadeIn) | 滚动进入视口 | `opacity: 0 → 1` |
| 上移 (slideUp) | 滚动进入视口 | `y: 24 → 0` |
| 缩放 (scale) | 不使用 | — |
| Hover 浮起 | 鼠标悬停卡片 | `y: -4px` |

### 动效参数

```typescript
{
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: {
    duration: 0.6,
    ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
  }
}
```

### 禁止的动效

- ❌ 炫酷粒子
- ❌ 3D 旋转
- ❌ 复杂特效
- ❌ 视差滚动
- ❌ 渐变动画
- ❌ 打字机效果
- ❌ 数字滚动

---

## 响应式设计

### 断点

| 断点 | 宽度 | 布局 |
|------|------|------|
| base | < 768px | 单列，汉堡导航，堆叠布局 |
| md | 768px+ | 双列适用，可见导航链接 |
| lg | 1024px+ | 多列网格，完整桌面布局 |

### 各区域响应式行为

| 区域 | 移动端 (< 768px) | 桌面端 (1024px+) |
|------|-------------------|-------------------|
| Navbar | 汉堡菜单 | 完整链接行 + 胶囊激活态 |
| Hero | 堆叠，h1 36px | 双列，h1 56px |
| Stats | 2×2 网格 | 4 列横排 |
| About | 全宽段落 | max-w-[720px] 居中 |
| Career | 全宽堆叠 | 垂直时间线卡片 |
| Projects | 1 列 | 2×2 网格 |
| Skills | 1 列 | 响应式网格 |
| Contact | 堆叠 | 横排方法卡片 |

---

## 组件规范

### Hero 区域

```
┌────────────────────────────────────────────┐
│  👋 你好，我是                               │
│                                            │
│  YARA                                      │
│  Cyber Security Engineer                   │
│  · AI Builder · Continuous Learner         │
│                                            │
│  从一线安全服务到安全运营管理...               │
│                                            │
│  [查看我的工作]  [联系我]                     │
│                                            │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐      │
│  │ 5年+ │ │ 4+  │ │ 20+ │ │ 3+  │      │
│  │安全  │ │岗位  │ │项目  │ │AI    │      │
│  └──────┘ └──────┘ └──────┘ └──────┘      │
└────────────────────────────────────────────┘
```

### Career 卡片

```
┌────────────────────────────────────────────┐
│  公司名称          角色 · 时间段              │
│  ─────────────────────────────────────────  │
│  概述段落                                   │
│                                            │
│  • 职责一                                   │
│  • 职责二                                   │
│  • 职责三                                   │
└────────────────────────────────────────────┘
```

### Project 卡片

```
┌──────────────────┐ ┌──────────────────┐
│ [标签]           │ │ [标签]           │
│ 项目标题          │ │ 项目标题          │
│                  │ │                  │
│ 项目背景          │ │ 项目背景          │
│ 解决方案          │ │ 解决方案          │
│                  │ │                  │
│ ✓ 成果一          │ │ ✓ 成果一          │
│ ✓ 成果二          │ │ ✓ 成果二          │
│ ✓ 成果三          │ │ ✓ 成果三          │
└──────────────────┘ └──────────────────┘
```

### Skills 卡片

```
┌──────────────────────────────────────┐
│  [图标]  类别名称                      │
│                                       │
│  [标签1] [标签2] [标签3]               │
│  [标签4] [标签5]                       │
└──────────────────────────────────────┘
```

---

## 文件结构

```
Yara-Feng.github.io/
├── sheji.md                    # 本文档
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── components.json             # shadcn/ui 配置
├── .gitignore
├── .github/workflows/deploy.yml
├── public/
│   └── favicon.ico
└── src/
    ├── app/
    │   ├── layout.tsx          # 根布局
    │   ├── page.tsx            # 首页
    │   ├── globals.css         # 全局样式
    │   └── not-found.tsx       # 404
    ├── components/
    │   ├── layout/
    │   │   ├── navbar.tsx
    │   │   ├── footer.tsx
    │   │   └── container.tsx
    │   ├── sections/
    │   │   ├── hero.tsx
    │   │   ├── about.tsx
    │   │   ├── career.tsx
    │   │   ├── projects.tsx
    │   │   ├── skills-matrix.tsx
    │   │   └── contact.tsx
    │   └── shared/
    │       ├── reveal.tsx
    │       ├── section-title.tsx
    │       ├── card.tsx
    │       └── button.tsx
    ├── data/
    │   └── site.ts             # 所有内容数据
    └── lib/
        └── utils.ts            # cn() 工具函数
```

---

## 内容架构

所有内容存储在 `src/data/site.ts` 中，通过 TypeScript 类型确保数据结构正确。

### 数据类型

```typescript
// 网站基本信息
SITE: { name, title, description, github, email }

// 导航
NAV_SECTIONS: { id, label }[]

// Hero 统计
HERO_STATS: { number, plus, label }[]

// 关于
ABOUT: { leadParagraph, paragraphs }

// 职业经历
CAREER_POSITIONS: { company, role, period, summary, responsibilities }[]

// 项目
PROJECTS: { title, background, solution, results, tag, techStack? }[]

// 技能
SKILL_CATEGORIES: { key, title, color, skills }[]

// 联系方式
CONTACT: { interestTags, methods }[]
```

---

## SEO 规范

```typescript
title: "Yara · Cyber Security Engineer · AI Builder"
description: "5年网络安全经验，专注安全运营与AI应用..."
og:type: "website"
og:locale: "zh_CN"
```

---

## 浏览器兼容性

- Chrome 90+
- Firefox 90+
- Safari 15+
- Edge 90+

---

## 性能目标

- Lighthouse Performance ≥ 90
- First Contentful Paint < 1.5s
- 静态导出，零 JS 服务端运行时
