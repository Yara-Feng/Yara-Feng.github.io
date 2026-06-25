/** Site-wide constants */

export const SITE = {
  name: 'Yara',
  title: 'Yara · Cyber Security Engineer & AI Builder',
  description:
    '拥有网络安全服务、SOC 运营、安全管理及安全产品实践经验。目前专注于 AI Agent、自动化工具开发以及网络安全与人工智能的结合方向。',
  url: '',
  github: 'https://github.com/Yara-Feng',
  email: 'your@email.com',
} as const

export const NAV_LINKS = [
  { href: '/#about', label: '关于我' },
  { href: '/career', label: '职业经历' },
  { href: '/#skills', label: '技术能力' },
  { href: '/projects', label: '项目作品' },
  { href: '/ai-lab', label: 'AI Lab' },
  { href: '/blog', label: '学习记录' },
  { href: '/#contact', label: '联系我' },
] as const

export const STATS = [
  { number: '4', plus: '年+', label: '网络安全经验' },
  { number: '10', plus: '+', label: '项目经历' },
  { number: '20', plus: '+', label: '技术文章' },
  { number: '3', plus: '+', label: 'AI 项目' },
] as const

export const SKILL_CATEGORIES = [
  {
    key: 'security',
    title: 'Security',
    color: 'accent',
    skills: [
      '安全运营', '漏洞管理', '资产识别', '安全评估',
      '风险管理', '应急响应', '渗透测试', '等保', '安全管理',
    ],
  },
  {
    key: 'network',
    title: 'Network',
    color: 'accent',
    skills: ['TCP/IP', 'DNS', 'HTTP/HTTPS', '网络排障', '基础架构'],
  },
  {
    key: 'development',
    title: 'Development',
    color: 'accent',
    skills: ['Python', 'Git', 'Linux', 'Shell', 'API 调用', 'FastAPI', 'SQL'],
  },
  {
    key: 'ai',
    title: 'AI',
    color: 'accent-aux',
    skills: [
      'Prompt Engineering', 'Agent Framework', 'RAG', 'Tool Calling',
      'Workflow Automation', 'MCP', 'OpenAI API', 'Claude API',
    ],
  },
  {
    key: 'management',
    title: 'Management',
    color: 'accent',
    skills: ['项目管理', '团队协作', '客户沟通', '需求分析', '流程建设'],
  },
] as const

export const ABOUT_PARAGRAPHS = [
  '我是 Yara。我的职业经历并不是传统意义上的技术专家路线。',
  '从安全服务工程师开始，我接触过企业资产管理、漏洞管理、安全评估等工作；随后进入运营商体系参与安全管理工作；在网络安全厂商负责产品验证与方案测试；也曾负责 SOC 中心运营与团队管理。',
  '这些经历让我逐渐意识到：技术的价值不在于掌握多少工具，而在于解决多少问题。',
  '因此，我开始尝试将 AI 技术引入自己的工作流，通过 Agent、自动化脚本和知识库系统提升工作效率，并探索 AI 与网络安全结合的更多可能性。',
  '我相信未来的安全工程师不仅需要理解安全，更需要理解业务、数据和智能系统。',
] as const

export const ROADMAP: {
  year?: string
  label: string
  highlight?: boolean
  accent?: boolean
  future?: boolean
}[] = [
  { year: '2020', label: '进入网络安全行业' },
  { label: '安全服务工程师' },
  { label: '安全管理辅助' },
  { label: 'POC 工程师' },
  { label: 'SOC 中心负责人', highlight: true },
  { label: 'AI Agent 学习与实践', accent: true },
  { year: '未来目标', label: 'Security × AI Architect', future: true },
]

export const CONTACT_METHODS = [
  {
    key: 'email',
    label: '邮箱',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  {
    key: 'github',
    label: 'GitHub',
    value: 'github.com/Yara-Feng',
    href: 'https://github.com/Yara-Feng',
  },
  {
    key: 'wechat',
    label: '微信公众号',
    value: '扫码关注',
    href: '#',
  },
  {
    key: 'xiaohongshu',
    label: '小红书',
    value: '关注主页',
    href: '#',
  },
] as const

export const FOOTER_TEXT = '© 2024 Yara. Built with AI assistance. Hosted on GitHub Pages.'
