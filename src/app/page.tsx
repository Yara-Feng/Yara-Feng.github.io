// ============================================================
// Yara 个人网站 — 单页展示
// 所有内容集中在此文件，方便维护
// ============================================================

// ---- 数据（修改内容只需改这里）----

const SITE = {
  name: 'Yara',
  title: 'Cyber Security Engineer · AI Builder · Continuous Learner',
} as const

const NAV_ITEMS = [
  { id: 'about', label: '关于' },
  { id: 'career', label: '经历' },
  { id: 'projects', label: '项目' },
  { id: 'skills', label: '技能' },
  { id: 'contact', label: '联系' },
] as const

const CAREER = [
  {
    company: '中国电信',
    role: 'SOC中心 — 高级工程师',
    period: '2025.01 - 2026.01',
    summary: '负责 SOC 中心日常运营管理工作。',
    points: [
      '统筹 SOC 中心整体运营工作，协调多部门安全风险闭环。',
      '负责 SOC 中心日常安全运营工作，处理集团安全指令与应急事件。',
      '协调网络线、数字化线及地市单位安全合规审计与风险评估，确保集团监管要求落地。',
    ],
  },
  {
    company: '奇安信',
    role: '攻击面管理 — 技术支持工程师',
    period: '2024.04 - 2025.09',
    summary: '负责安全产品测试验证与方案演示工作。',
    points: [
      '参与项目的需求调研与方案演示，将客户业务场景转化为可落地技术解决方案。',
      '负责项目 POC 实施，协调研发、测试与客户三方，完成项目验收。',
      '输出产品交付文档多份（操作手册、FAQ、场景方案等），优化产品落地体验。',
      '协助售前推进项目，参与 4 个项目，成功落地输出行业样板案例。',
    ],
  },
  {
    company: '中国联通',
    role: '安全项目管理工程师',
    period: '2023.07 - 2024.03',
    summary: '运营商安全管理体系相关工作。',
    points: [
      '参与甲方安全能力评估工作，梳理现有系统能力缺口，提出产品优化与能力补全建议。',
      '参与安全产品选型与验收标准制定，推动容器安全与 RASP 产品融入现有业务架构。',
    ],
  },
  {
    company: '赛尔网络',
    role: '安全服务工程师',
    period: '2020.10 - 2023.05',
    summary: '高校安全服务项目交付工作。',
    points: [
      '负责多所高校网络安全运营与安全服务实施。',
      '参与监测预警、渗透测试、应急响应及安全加固。',
      '对接多家安全厂商，针对当前服务客户需求编写业务场景化解决方案，并推进项目进展。',
      '具备常规安全服务招投标项目，相关技术参数与技术能力相关内容的编写能力。',
      '服务客户年度安全服务合同增长 20%。',
    ],
  },
] as const

const PROJECTS = [
  {
    title: '漏洞管理体系建设',
    tag: '安全运营',
    bg: '漏洞数量庞大，整改效率较低。',
    solution: '建立漏洞生命周期管理机制。',
    results: ['实现漏洞发现闭环', '建立风险优先级机制', '提升整改跟踪效率'],
  },
  {
    title: 'SOC 运营流程优化',
    tag: '安全运营',
    bg: '安全告警快速增长，运营效率不足。',
    solution: '优化告警分类与响应流程。',
    results: ['提升告警处理效率', '降低误报干扰', '推动流程标准化建设'],
  },
  {
    title: 'Mini Agent',
    tag: 'AI 实践',
    bg: '理解 Agent 工作原理并完成实践。',
    solution: '从零构建可对话、可调用工具的 AI Agent。',
    results: ['实现 Tool Calling', '实现 Memory 与多轮对话', '集成 ReAct 推理模式'],
    tech: ['Python', 'OpenAI SDK', 'Ollama', 'DeepSeek API'],
  },
  {
    title: '个人网站',
    tag: 'AI 开发',
    bg: '使用 AI 辅助完成个人品牌网站建设。',
    solution: 'AI 辅助设计 + Cursor 开发 + Next.js 构建。',
    results: ['理解 AI 辅助开发完整流程', '掌握 Next.js + Tailwind CSS', '建立个人品牌设计系统'],
    tech: ['Cursor', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
] as const

const SKILLS = [
  {
    title: 'Security',
    items: ['安全运营', '漏洞管理', '资产识别', '安全评估', '风险管理'],
  },
  {
    title: 'Network',
    items: ['TCP/IP', 'DNS', 'HTTP/HTTPS', '网络排障', '基础架构'],
  },
  {
    title: 'Development',
    items: ['Python', 'Git', 'Linux', 'Shell', 'API 调用'],
  },
  {
    title: 'AI & Automation',
    items: ['AI Agent', '自动化工作流', 'Prompt Engineering', 'Ollama', 'DeepSeek'],
  },
  {
    title: 'Management',
    items: ['项目管理', '团队协作', '客户沟通', '需求分析', '流程建设'],
  },
] as const

// ---- 工具函数 ----

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

// ---- 页面组件 ----

export default function HomePage() {
  return (
    <>
      {/* ========== Hero ========== */}
      <section id="hero" className="pt-[160px] pb-20 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <p className="text-[17px] text-[#888] mb-3">👋 你好，我是</p>
          <h1 className="text-[56px] md:text-[64px] font-bold tracking-[-0.03em] text-[#111] leading-[1.05] mb-4">
            {SITE.name}
          </h1>
          <p className="text-[24px] md:text-[28px] font-medium text-[#111] tracking-[-0.02em] mb-2">
            Cyber Security Engineer
          </p>
          <p className="text-[18px] text-[#888] mb-8">
            AI Builder · Continuous Learner
          </p>
          <p className="text-[17px] text-[#555] leading-relaxed max-w-[560px] mb-10">
            从一线安全服务到安全运营管理，正在探索 AI 如何改变网络安全行业。希望通过技术解决真实问题，而不仅仅是掌握技术本身。
          </p>
          <div className="flex gap-4 mb-20">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[15px] font-medium bg-[#111] text-white hover:bg-[#111]/85 transition-colors"
            >
              查看我的工作
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[15px] font-medium border border-[#eee] text-[#111] hover:bg-gray-50 transition-colors"
            >
              联系我
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-20">
            {[
              ['5', '年+', '网络安全经验'],
              ['4', '+', '岗位经历'],
              ['20', '+', '项目交付'],
              ['3', '+', 'AI 项目实践'],
            ].map(([num, plus, label]) => (
              <div key={label} className="text-center p-6 rounded-[24px] bg-[#FAFAFA]">
                <div className="text-[40px] md:text-[48px] font-bold text-[#111] leading-none mb-1">
                  {num}
                  <span className="text-[#4F8CFF]">{plus}</span>
                </div>
                <div className="text-[14px] text-[#888]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== About ========== */}
      <section id="about" className="py-24 bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-[#111] mb-12">关于我</h2>
          <div className="max-w-[720px]">
            <p className="text-[18px] text-[#555] leading-relaxed mb-5 font-medium text-[#111]">
              拥有5年网络安全行业经验，具备高校、运营商及政企客户网络安全项目实施经验。拥有国家护网经验，熟悉漏洞扫描、渗透测试、安全加固与应急响应流程。
            </p>
            <p className="text-[16px] text-[#555] leading-relaxed mb-4">
              熟悉主流安全技术及产品，具备告警研判、设备调优及平台运营能力。
            </p>
            <p className="text-[16px] text-[#555] leading-relaxed mb-4">
              具备跨部门协调能力和与客户沟通能力，推动项目落地与客户满意度提升。
            </p>
            <p className="text-[16px] text-[#555] leading-relaxed">
              具备 Python 开发能力，安全自动化工具开发，理解场景业务架构逻辑及数据流转。
            </p>
          </div>
        </div>
      </section>

      {/* ========== Career ========== */}
      <section id="career" className="py-24 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-[#111] mb-12">职业经历</h2>
          <div className="max-w-[800px] space-y-6">
            {CAREER.map((job, i) => (
              <div
                key={i}
                className="rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                  <h3 className="text-[20px] font-semibold text-[#111]">{job.company}</h3>
                  <span className="text-[14px] text-[#888] whitespace-nowrap">{job.period}</span>
                </div>
                <p className="text-[15px] font-medium text-[#4F8CFF] mb-3">{job.role}</p>
                <p className="text-[15px] text-[#555] leading-relaxed mb-3">{job.summary}</p>
                <ul className="space-y-1.5">
                  {job.points.map((p, j) => (
                    <li key={j} className="text-[15px] text-[#555] leading-relaxed flex items-start gap-2">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#4F8CFF]/50 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Projects ========== */}
      <section id="projects" className="py-24 bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-[#111] mb-12">项目案例</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((p, i) => (
              <div
                key={i}
                className="rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300 flex flex-col"
              >
                <span className="inline-flex self-start px-3 py-1 rounded-full text-[13px] font-medium bg-[#CFF7E8] text-[#1a7a4c] mb-4">
                  {p.tag}
                </span>
                <h3 className="text-[20px] font-semibold text-[#111] mb-4">{p.title}</h3>
                <div className="space-y-3 mb-5 flex-1">
                  <div>
                    <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-1">项目背景</p>
                    <p className="text-[15px] text-[#555]">{p.bg}</p>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-1">解决方案</p>
                    <p className="text-[15px] text-[#555]">{p.solution}</p>
                  </div>
                </div>
                <div className="border-t border-[#eee] pt-4">
                  <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-2">项目成果</p>
                  <ul className="space-y-1">
                    {p.results.map((r, j) => (
                      <li key={j} className="text-[14px] text-[#555] flex items-start gap-2">
                        <span className="mt-[6px] text-[#4F8CFF] text-[10px] shrink-0">✓</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                {'tech' in p && p.tech && (
                  <div className="border-t border-[#eee] pt-4 mt-4">
                    <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-2">技术栈</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t: string) => (
                        <span key={t} className="inline-flex px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#F5F5F5] text-[#555]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Skills ========== */}
      <section id="skills" className="py-24 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-[#111] mb-12">技能矩阵</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((cat, i) => (
              <div
                key={i}
                className="rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300"
              >
                <h3 className="text-[18px] font-semibold text-[#111] mb-4">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex px-3 py-1.5 rounded-full text-[13px] font-medium bg-[#F8F8F8] border border-[#eee] text-[#555] hover:bg-[#111] hover:text-white hover:border-[#111] transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== Contact ========== */}
      <section id="contact" className="py-24 bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-[#111] mb-12">联系我</h2>
          <div className="max-w-[720px]">
            <p className="text-[16px] text-[#555] mb-4">欢迎交流以下方向：</p>
            <div className="flex flex-wrap gap-2 mb-12">
              {['网络安全', 'AI Agent', '自动化工作流', '职业成长', '技术学习'].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex px-4 py-2 rounded-full text-[14px] font-medium bg-white border border-[#eee] text-[#555] hover:border-[#4F8CFF]/30 hover:text-[#4F8CFF] transition-all duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="mailto:your@email.com"
                className="group rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-gray-100 text-[#111] group-hover:bg-[#111] group-hover:text-white transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-0.5">邮箱</p>
                  <p className="text-[16px] font-medium text-[#111] truncate">your@email.com</p>
                </div>
              </a>
              <a
                href="https://github.com/Yara-Feng"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-gray-100 text-[#111] group-hover:bg-[#111] group-hover:text-white transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-0.5">GitHub</p>
                  <p className="text-[16px] font-medium text-[#111] truncate">github.com/Yara-Feng</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
