当前版本v1.1

文件结构

Yara-Feng.github.io/
├── index.html            ← 完整的单页网站
├── assets/
│   ├── css/style.css     ← Apple 极简风格样式
│   └── js/main.js        ← 滚动监听、动画、交互
├── README.md
└── Cluade.md

设计规范严格遵循
🎨 色彩：#111111 标题 / #555555 正文 / #888888 辅助 / #EEEEEE 分割线
🔵 强调色：#4F8CFF (安全蓝) / #CFF7E8 (AI 绿) / #B58AF3 (辅助紫)
📐 布局：max-width: 1280px，padding: 0 40px
🧭 导航：80px 高度，backdrop-filter: blur(20px)，胶囊型激活态
🃏 卡片：border-radius: 24px，box-shadow: 0 10px 40px rgba(0,0,0,.08)
✨ 动效：仅淡入 + 上移（fadeInUp），无花哨动画
📱 响应式：适配桌面 / 平板 / 手机

todo:
v1.2

1. "查看我的工作"按钮修改为"下载简历"并附上我的简历PDF下载链接
2. 删除"Stats"卡片,直接衔接"About"
3. 职业经历模块的卡片统一居中,并以简单时间轴方式排序.