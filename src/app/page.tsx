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
    company: '北京中软国际信息技术有限公司',
    role: '高级工程师（中国电信省公司SOC中心）',
    period: '2025.01 - 2026.01',
    summary: '负责四川省电信SOC中心安全运营管理工作。',
    points: [
      '审核四川省内广告、骚扰及诈骗短信和电话的处置情况。',
      '负责SOC中心整体运营工作，协调多部门处理集团安全指令与应急事件。',
      '分析SOC中心运营需求，配合研发完成SOC中心平台搭建及更新迭代。',
      '利用自动化工具及管理办法优化日常运营事项，提高运营效率30%。',
    ],
  },
  {
    company: '北京奇安信科技有限公司',
    role: '产品服务项目经理（华北市场）',
    period: '2024.04 - 2024.09',
    summary: '负责安全产品需求调研、POC实施与项目交付工作。',
    points: [
      '参与项目的需求调研与方案演示，将客户业务场景转化为可落地技术解决方案。',
      '负责项目 POC 实施，协调研发、测试与客户三方，完成项目验收。',
      '协助售前推进项目，参与 4 个项目，成功落地输出行业样板案例。',
    ],
  },
  {
    company: '北京联合永道软件股份有限公司',
    role: '安全管理工程师（中国联通政企事业部）',
    period: '2023.08 - 2024.03',
    summary: '负责部门安全合规审计与安全产品选型工作。',
    points: [
      '负责部门数据安全评估、双新评估、反诈评估及等保评估等安全合规审计工作。',
      '参与安全产品选型与验收标准制定，推动容器安全与RASP产品融入现有业务架构。',
    ],
  },
  {
    company: '赛尔网络有限公司江苏分公司',
    role: '安全项目负责人（南京二组）',
    period: '2020.10 - 2023.05',
    summary: '高校安全服务项目管理与交付工作。',
    points: [
      '负责多所高校网络安全运营与安全服务项目管理实施。',
      '对接多家安全厂商，针对当前服务客户需求编写业务场景化解决方案，并推进项目进展。',
      '具备常规安全服务招投标项目，相关技术参数与技术能力相关内容的编写能力。',
      '服务客户年度安全服务合同增长20%。',
    ],
  },
] as const

const PROJECTS = [
  {
    title: '集团工单转录及预警工具',
    tag: 'Python 开发',
    bg: '集团指令签收响应有时限要求，人工值班存在效率瓶颈。',
    solution: '开发自动化工具，实现工单自动签收、内容转录与钉钉提醒，追踪闭环状态。',
    results: ['自动签收集团工单', '提取工单内容转录至SOC平台', '钉钉提醒值班工程师后续处置', '追踪工单闭环状态并时限提醒'],
    tech: ['Python', 'API 调用', '自动化'],
  },
  {
    title: '攻击面管理（CAASM）产品业务落地',
    tag: '产品落地',
    bg: '客户业务场景复杂，安全产品需求需要进一步明确。',
    solution: '沟通业务场景，提取核心需求，输出产品落地解决方案，推动产品能力优化。',
    results: ['输出多份产品需求文档并通过产品端审核', '完成平台能力优化', '负责平台数据清洗、测试与维护', '编写运营手册、FAQ及排查指南'],
    tech: ['CAASM', '数据治理', '产品文档'],
  },
  {
    title: '网页敏感字 / 暗链扫描工具',
    tag: 'Python 开发',
    bg: '需要自动化扫描网站敏感信息及危险链接，并对下载件内容进行检测。',
    solution: '开发爬虫工具，自动扫描网页及可下载文件中的敏感内容和暗链。',
    results: ['爬取网站及可下载文件', '完成敏感信息与危险链接筛选', '支持 PDF、DOCX、Excel 附件扫描'],
    tech: ['Python', 'pydocx', 'win32com'],
  },
  {
    title: '全国教育部护网行动',
    tag: '安全实战',
    bg: '国家级网络安全攻防演练，客户需要全面的安全保障与应急响应。',
    solution: '组织攻防演练全流程安全保障，建立多维度防御阵线与应急处置预案。',
    results: ['高危紧急告警 4W+ 全部完成处置', '封禁 IP 1k+', '暴露漏洞 20+ 均完成修复', '帮助客户取得出色成绩并获得表彰'],
    tech: ['WAF', 'EDR', 'IPS', '态势感知'],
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
          <div className="flex gap-4 mb-10">
            <a
              href="/冯子洋-2026.pdf"
              download
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[15px] font-medium bg-[#111] text-white hover:bg-[#111]/85 transition-colors"
            >
              下载简历
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-[15px] font-medium border border-[#eee] text-[#111] hover:bg-gray-50 transition-colors"
            >
              联系我
            </a>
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
          <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-[#111] mb-12 text-center">职业经历</h2>
          <div className="relative max-w-[800px] mx-auto">
            {/* Timeline vertical line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-[#eee]" />
            {CAREER.map((job, i) => (
              <div key={i} className="relative pl-12 md:pl-20 pb-8 last:pb-0">
                {/* Timeline dot */}
                <div className="absolute left-[12px] md:left-[27px] top-[10px] w-[9px] h-[9px] rounded-full bg-[#4F8CFF] ring-4 ring-white z-10" />
                <div className="rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300">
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
              {['网络安全',  '自动化工作流', '技术学习'].map((tag) => (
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
                href="mailto:879670350@qq.com"
                className="group rounded-[24px] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,.08)] hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,.12)] transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-gray-100 text-[#111] group-hover:bg-[#111] group-hover:text-white transition-all duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#888] uppercase tracking-wider mb-0.5">邮箱</p>
                  <p className="text-[16px] font-medium text-[#111] truncate">879670350@qq.com</p>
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
