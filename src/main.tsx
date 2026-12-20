import { StrictMode, useEffect, useRef, useState } from 'react'
import '@fontsource-variable/google-sans-flex'
import { createRoot } from 'react-dom/client'
import { HashRouter, NavLink, Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { LayoutGrid, FolderKanban, BriefcaseBusiness, Blocks, UserRound, Mail, PanelLeftClose, PanelLeftOpen, X, Github, Linkedin, FileText, ArrowUpRight, ChevronRight, Code2, Layers3, Search, Database, Palette, ExternalLink, Globe, MapPin, Monitor, Sun, Moon, Check, Copy, Send, Sparkles } from 'lucide-react'
import { Sidebar } from './Sidebar'
import './styles.css'

const themes = [
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
] as const

type Theme = typeof themes[number]['value']

function ThemeControl() {
  const transitionTimer = useRef<number | undefined>(undefined)
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'light' || saved === 'dark' ? saved : 'system'
    } catch {
      return 'system'
    }
  })

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const root = document.documentElement
      const nextTheme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme
      if (root.dataset.theme === nextTheme) return
      if (root.dataset.theme && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.clearTimeout(transitionTimer.current)
        root.classList.add('theme-transition')
        // Commit the transition rules before applying the new colors.
        void root.offsetWidth
        transitionTimer.current = window.setTimeout(() => root.classList.remove('theme-transition'), 220)
      }
      root.dataset.theme = nextTheme
    }
    apply()
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch { /* Keep the current choice in memory when storage is unavailable. */ }
    if (theme === 'system') {
      media.addEventListener('change', apply)
      return () => media.removeEventListener('change', apply)
    }
  }, [theme])

  useEffect(() => () => {
    window.clearTimeout(transitionTimer.current)
    document.documentElement.classList.remove('theme-transition')
  }, [])

  return (
    <fieldset className="theme-picker">
      <legend className="role-accessible">Color theme</legend>
      <span className="theme-title" aria-hidden="true">Theme</span>
      {themes.map(({ value, label, icon: Icon }) => (
        <label key={value} className="theme-option" data-tooltip={label}>
          <input type="radio" name="color-theme" value={value} aria-label={label}
            checked={theme === value} onChange={() => setTheme(value)} />
          <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
        </label>
      ))}
    </fieldset>
  )
}

function AiSearchCaseStudy(){return <div className="case-study"><section><h2>Context</h2><p>Visa’s global payments platform needed a frontend experience for AI-powered search. The initial phase required a foundation that could support the search experience and be extended as new features were introduced.</p></section><section><h2>My role &amp; approach</h2><p>As the sole frontend developer during the initial phase, I planned and implemented the experience from the ground up.</p><ul><li>Defined the frontend architecture and built a reusable component system, applying DRY principles to reduce duplication.</li><li>Integrated the designs with the frontend and connected the experience to AI and search APIs.</li><li>Established the initial implementation that the team could build on as the product evolved.</li></ul></section><section><h2>Leading the team</h2><p>As additional frontend developers joined, I onboarded them to the architecture, delegated work, and continued contributing to implementation. I coordinated delivery, reviewed pull requests, and validated the frontend end to end before production release.</p></section><section className="case-outcome"><h2>Outcome</h2><p>Delivered the initial frontend foundation and guided the team as it expanded the search experience. The feature is now live in production.</p></section></div>}

const projects = [
 { id:'ai-search', title:'AI-Powered Search Experience', category:'Enterprise · Confidential', description:'Led frontend architecture and delivery of an AI-powered search experience for Visa’s global payments platform.', stack:['Angular','TypeScript','AI'], icon:Search },
 { id:'visa-access', title:'Visa Access Application Modernization', category:'Enterprise · Confidential', description:'Architected application shells for two enterprise applications and led frontend modernization.', stack:['Angular','Micro frontends','Design system'], icon:Layers3 },
 { id:'data-migration', title:'Realtime Data Migration', category:'Engineering · Internal', description:'A chat archiving and loading strategy designed to reduce Firebase reads while preserving access to older conversations.', stack:['Firebase','GCP','Cloud Functions'], icon:Database },
 { id:'noir-nebula', title:'Noir Nebula Theme', category:'Personal · Public', description:'A carefully tuned dark VS Code theme for calmer, more focused coding sessions.', stack:['VS Code','JSON','Design'], icon:Palette, href:'https://marketplace.visualstudio.com/items?itemName=kailash-publisher.noir-nebula-theme' },
 { id:'portfolio-dashboard', title:'Portfolio Dashboard', category:'Personal · Public', description:'A responsive dashboard presenting my projects, experience, and frontend work.', stack:['React','TypeScript','Vite','CSS'], icon:Code2, href:'https://github.com/kailashn-code/portfolio-dashboard' }
]
const nav=[{to:'/',label:'Overview',icon:LayoutGrid},{to:'/projects',label:'Projects',icon:FolderKanban},{to:'/experience',label:'Experience',icon:BriefcaseBusiness},{to:'/skills',label:'Skills',icon:Blocks},{to:'/about',label:'About',icon:UserRound},{to:'/contact',label:'Contact',icon:Mail}]
function ProjectRow({ project }: { project: typeof projects[number] }) {
  const Icon = project.icon
  return (
    <Link to={'/projects/' + project.id} className="project-row">
      <span className="project-icon"><Icon size={19} aria-hidden="true"/></span>
      <span className="project-info">
        <span className="project-title">{project.title}</span>
        <span className="project-category">{project.category}</span>
        <span className="project-desc">{project.description}</span>
        <span className="project-tags">{project.stack.map(t => <span key={t}>{t}</span>)}</span>
      </span>
      <ChevronRight size={17} className="chevron" aria-hidden="true"/>
    </Link>
  )
}
function EngineeringImpact() {
  return (
    <section className="impact-card" aria-labelledby="impact-heading">
      <div className="impact-header">
        <h2 id="impact-heading">Engineering impact</h2>
        <Link className="text-link" to="/about">More about me <ChevronRight size={16} aria-hidden="true"/></Link>
      </div>
      <dl className="impact-metrics">
        <div>
          <dt>Frontend engineering</dt>
          <dd>8+ <span className="impact-unit">years</span></dd>
        </div>
        <div>
          <dt>Lower Firebase costs</dt>
          <dd><span aria-hidden="true">≈</span><span className="role-accessible">Approximately </span>54%</dd>
        </div>
        <div>
          <dt>Shorter app load time</dt>
          <dd>70%</dd>
        </div>
      </dl>
      <div className="impact-focus">
        <h3><Sparkles size={16} aria-hidden="true"/>Current focus</h3>
        <p>I lead frontend architecture and delivery for a global payments platform. I use AI to help write code, review changes and investigate performance issues.</p>
      </div>
    </section>
  )
}

function Overview() {
  return (
    <div className="page overview">
      <div className="welcome">
        <img className="avatar large overview-avatar" src={import.meta.env.BASE_URL + 'overview-avatar.png'} alt="" width="58" height="58"/>
        <div>
          <h1 tabIndex={-1}>Hi, I’m Kailash.</h1>
          <p className="welcome-role">Frontend Engineer · Specialization Lead</p>
          <p>I build clear, scalable interfaces for complex products.</p>
        </div>
      </div>
      <EngineeringImpact/>
      <div className="section-title">
        <div>
          <h2>Selected work</h2>
          <p>A closer look at some of the things I’ve worked on.</p>
        </div>
        <Link className="subtle-button" to="/projects">View all projects</Link>
      </div>
      <div className="project-list">
        {projects.slice(0, 3).map(project => <ProjectRow key={project.id} project={project}/>)}
      </div>
      <div className="bottom-grid">
        <div className="small-card">
          <BriefcaseBusiness size={18} aria-hidden="true"/>
          <div>
            <h3>Experience</h3>
            <p>Product and platform work across frontend teams.</p>
            <Link className="text-link" to="/experience">View experience <ChevronRight size={15} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="small-card">
          <Mail size={18} aria-hidden="true"/>
          <div>
            <h3>Let’s connect</h3>
            <p>Have a role or interesting problem in mind?</p>
            <Link className="text-link" to="/contact">Get in touch <ChevronRight size={15} aria-hidden="true"/></Link>
          </div>
        </div>
      </div>
    </div>
  )
}

const earlierWork = [
  { year:'2024 onwards', title:'Visa Assist Conversational UI', description:'A conversational interface built for Visa using Angular and TypeScript.', company:'Grid Dynamics · Client: Visa', stack:['Angular','TypeScript','Conversational AI'], confidential:true },
  { year:'2023', title:'Notification Delivery Refactor', description:'Improved push-notification delivery by moving from topic-based to token-based delivery.', company:'Quinbay Technologies', stack:['GCP','Cloud Functions','Security'], confidential:true },
  { year:'2023', title:'Cross-Platform Messaging', description:'Messaging functionality built with Vue and Firebase for a cross-platform experience.', company:'Quinbay Technologies', stack:['Vue','Firebase','SCSS'], confidential:true },
  { year:'2022', title:'Realtime Chat Performance Upgrade', description:'Performance improvements for a realtime chat application built with Vue and Firebase.', company:'Quinbay Technologies', stack:['Vue','Vuex','Firebase'], confidential:true },
  { year:'2021', title:'Loyalty & Promotion Applications', description:'Web and mobile applications supporting loyalty and promotional experiences.', company:'BigCity Promotions', stack:['Angular','Ionic','TypeScript'], confidential:true },
  { year:'2020', title:'Facility Management Application', description:'A facility management application built with Angular and Ionic.', company:'ZanCompute', stack:['Ionic','Angular','JavaScript'], href:'https://apps.apple.com/in/app/zancompute/id1042257226', linkLabel:'App Store' },
  { year:'2019', title:'Sensor Monitoring Kiosk', description:'A realtime kiosk interface for monitoring facility sensor data.', company:'ZanCompute', stack:['Ionic','Angular','Socket.IO'], href:'https://www.zancompute.com/', linkLabel:'Company website' },
  { year:'2018', title:'ZanCompute Website', description:'A website for ZanCompute built with JavaScript, HTML and CSS.', company:'ZanCompute', stack:['JavaScript','HTML','CSS'], href:'https://www.zancompute.com/', linkLabel:'Company website' },
]
function Projects(){return <div className="page"><div className="page-header"><span className="eyebrow">PORTFOLIO</span><h1 tabIndex={-1}>Projects</h1><p>A selection of enterprise work and personal projects.</p></div><div className="project-list">{projects.map(p=><ProjectRow key={p.id} project={p}/>)}</div><section className="earlier-work" aria-labelledby="earlier-work-heading"><div className="section-title"><div><h2 id="earlier-work-heading">Earlier work</h2><p>More projects from across my career.</p></div></div><div className="earlier-work-list">{earlierWork.map(item=><article className="earlier-work-item" key={item.title}><div className="earlier-work-header"><div><h3>{item.title}</h3><p>{item.company} · {item.year}</p></div>{item.confidential ? <span className="earlier-work-meta">Confidential</span> : <a className="earlier-work-link" href={item.href} target="_blank" rel="noreferrer">{item.linkLabel} <ExternalLink size={14} aria-hidden="true"/><span className="role-accessible"> (opens in a new tab)</span></a>}</div><p className="earlier-work-description">{item.description}</p><div className="project-tags" aria-label={`Technologies for ${item.title}`}>{item.stack.map(technology=><span key={technology}>{technology}</span>)}</div></article>)}</div></section></div>}
function VisaModernizationCaseStudy(){return <div className="case-study"><section><h2>Context</h2><p>Visa Access and Visa Enrollment were built using an older design framework. Visa introduced Nova as its new design system and proposed a comprehensive redesign of both applications.</p></section><section><h2>The challenge</h2><p>The modernization involved more than a visual refresh: the team needed to transition from the Visa Design System (VDS) to Nova across two established applications, while considering accessibility and the existing application architecture.</p></section><section><h2>My role &amp; approach</h2><p>I led the frontend planning and technical direction for the upgrade, from identifying the work and defining its sequence through to delivery.</p><ul><li>Planned the modernization and coordinated the work across the development team.</li><li>Architected application shells for both applications, supporting Angular component integration, microfrontends, and existing third-party integrations.</li><li>Reviewed pull requests and validated the frontend before production release.</li></ul></section><section className="case-outcome"><h2>Outcome</h2><p>The modernized Visa Access and Visa Enrollment applications have been released to production with the Nova design system and an updated look and feel.</p></section></div>}
function DataMigrationCaseStudy(){return <div className="case-study"><section><h2>Context</h2><p>At Quinbay, I worked on a seller–customer chat application for Blibli’s e-commerce platform. As chat history grew, older conversations remained in the same Firebase Realtime Database as current data.</p></section><section><h2>The challenge</h2><p>When returning users opened a chat, the application read a large amount of their historical data. Those reads increased Firebase costs, while customers and sellers still needed a way to access older conversations.</p></section><section><h2>My approach</h2><p>I proposed a separate archive database and implemented a way to load history only when needed.</p><ul><li>For the initial migration, I cloned the existing database to the archive and cleared the active database, preserving existing history in the archive.</li><li>A Cloud Function runs weekly to check users’ chat data and move records older than 90 days to the archive in the same order.</li><li>The chat initially loads from the active database in batches of 100 as users scroll. Once active history is exhausted, users can choose to load older messages from the archive and continue scrolling through them in batches.</li></ul></section><section className="case-outcome"><h2>Outcome</h2><p>Reduced Firebase costs by approximately <strong>54%</strong> through chat-data archiving and database query optimization together, while keeping older conversations accessible.</p></section></div>}
function PortfolioDashboardCaseStudy(){return <div className="case-study"><section><h2>Overview</h2><p>A personal portfolio presented as a dashboard, bringing my projects, career experience, and skills together in one place.</p></section><section><h2>Design and implementation</h2><ul><li>Built with React, TypeScript, Vite, and CSS, with navigation and layouts that adapt to desktop and mobile screens.</li><li>Includes light, dark, and system theme preferences, along with keyboard navigation and support for reduced motion.</li><li>Uses focused project pages and subtle interactions to make work easy to explore.</li></ul></section><section className="case-outcome"><h2>Availability</h2><p>The portfolio is published on GitHub Pages, and its source code is available on GitHub.</p></section></div>}
function Project(){const {id}=useParams();return <ProjectContent key={id} id={id}/>}
function ProjectContent({id}:{id:string | undefined}){
  const [animateSearch] = useState(() => {
    if (id !== 'ai-search' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try { return sessionStorage.getItem('ai-search-entrance-seen') !== '1' } catch { return false }
  })
  useEffect(() => {
    if (animateSearch) { try { sessionStorage.setItem('ai-search-entrance-seen', '1') } catch { /* The page remains usable without storage. */ } }
  }, [animateSearch])
  const p=projects.find(x=>x.id===id);if(!p)return <div className="page"><h1 tabIndex={-1}>Project not found</h1><Link className="text-link" to="/projects">Back to projects</Link></div>;const Icon=p.icon;return <div className={animateSearch ? "page detail-page ai-search-entrance" : "page detail-page"}><Link className="back" to="/projects">Projects <ChevronRight size={14}/> {p.title}</Link><div className={p.id === 'ai-search' ? "detail-header detail-header-feature" : "detail-header"}>{p.id === 'ai-search' ? <div className="search-illustration" aria-hidden="true"><span className="search-illustration-icon"><Search size={20}/></span><span className="search-illustration-query"><span className="search-query-text">AI-Powered Search Experience</span></span><span className="search-ai-icon"><Sparkles size={18}/></span></div> : <span className="project-icon big"><Icon size={24}/></span>}<div className={p.id === 'ai-search' ? 'feature-overview' : undefined}>{p.id === 'ai-search' && <div className="feature-overview-label"><Sparkles size={18} aria-hidden="true"/><span>Feature overview</span></div>}<span className="eyebrow">{p.category}</span><h1 tabIndex={-1}>{p.title}</h1><p>{p.description}</p><div className="project-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div></div><div className="detail-layout"><div>{p.id === 'data-migration' ? <DataMigrationCaseStudy/> : p.id === 'visa-access' ? <VisaModernizationCaseStudy/> : p.id === 'ai-search' ? <AiSearchCaseStudy/> : p.id === 'portfolio-dashboard' ? <PortfolioDashboardCaseStudy/> : <><h2>Overview</h2><p>{p.description}</p>{!p.href&&<div className="notice"><strong>Details in progress</strong><p>Further information about contributions and outcomes will be added after public sharing boundaries are confirmed.</p></div>}</>}</div><aside className="detail-aside"><h3>Project information</h3><span>Type</span><p>{p.category}</p>{(p.id === 'visa-access' || p.id === 'ai-search') && <><span>Client</span><p>Visa</p><span>Domain</span><p>Fintech</p></>}<span>Technologies</span><p>{p.stack.join(' · ')}</p>{p.href&&<a className="subtle-button" href={p.href} target="_blank" rel="noreferrer">{p.id === 'portfolio-dashboard' ? 'View source code' : 'Open project'} <ExternalLink size={14} aria-hidden="true"/><span className="role-accessible"> (opens in a new tab)</span></a>}</aside></div></div>}
type ExperienceRole = { date: string; company: string; title: string; context?: string[]; description: string; highlights: string[]; stack: string[] }
const roles: ExperienceRole[] = [
  { date: 'JUL 2024 – PRESENT', company: 'Grid Dynamics', title: 'Specialization Lead, Frontend', context: ['Client: VISA', 'Fintech'], description: 'Led frontend engineering and supported the team across feature development, security fixes, performance improvements, and conversational AI.', highlights: ['Built and led a team of five engineers to deliver AI search, setting the technical direction and architecture.', 'Led a team of six engineers modernizing two enterprise applications, including application shells, microfrontends, and a design system migration.'], stack: ['Angular', 'TypeScript', 'Microfrontends', 'SCSS', 'CI/CD'] },
  { date: 'OCT 2021 – SEP 2023', company: 'Quinbay Technologies', title: 'Senior Software Engineer', description: 'Led a team of five engineers and worked on realtime chat, notification delivery, and Firebase performance optimization.', highlights: ['Reduced application load time from 5 seconds to 1.5 seconds by optimizing Firebase queries and the application.', 'Reduced Firebase costs by 54% through Realtime Database query and application optimizations.', 'Improved push notification success from 50% to 89% by moving from delivery based on topics to delivery based on individual tokens.'], stack: ['Vue.js', 'JavaScript', 'TypeScript', 'Firebase', 'GCP'] },
  { date: 'JUL 2020 – OCT 2021', company: 'BigCity Promotions', title: 'Mobile Developer', description: 'Developed loyalty applications and web dashboards, with a focus on reusable frontend components.', highlights: ['Created more than 12 reusable components and services, reducing development effort by 50% across projects.'], stack: ['Angular', 'Ionic', 'TypeScript', 'Sass', 'D3.js'] },
  { date: 'JUL 2017 – MAR 2020', company: 'ZanCompute', title: 'UI Developer', description: 'Developed web and mobile applications, including a realtime sensor monitoring kiosk.', highlights: ['Designed and developed more than eight web and mobile applications, independently and with teams.', 'Provided training and mentorship to intern developers.'], stack: ['Angular', 'Ionic', 'JavaScript', 'TypeScript', 'WebSocket'] },
  { date: 'SEP 2016 – MAR 2017', company: 'ZanCompute', title: 'Software Engineer Intern', description: 'Contributed to web and mobile application development, testing, and maintenance.', highlights: [], stack: ['Java', 'Spring Boot', 'MySQL', 'Angular', 'Ionic'] },
]
const companyLinks: Record<string, { website?: string; linkedin: string }> = {
  'Grid Dynamics': { website: 'https://www.griddynamics.com/', linkedin: 'https://www.linkedin.com/company/grid-dynamics/home/' },
  'Quinbay Technologies': { linkedin: 'https://www.linkedin.com/company/quinbay/home/' },
  'BigCity Promotions': { website: 'https://www.bigcity.in/', linkedin: 'https://www.linkedin.com/company/bigcitypromotions/posts/' },
  'ZanCompute': { website: 'https://zancompute.com/', linkedin: 'https://www.linkedin.com/company/zancompute/posts/' },
}
function Experience(){return <div className="page"><div className="page-header"><span className="eyebrow">CAREER</span><h1 tabIndex={-1}>Experience</h1><p>A journey across frontend engineering and digital products.</p><a className="subtle-button" href={import.meta.env.BASE_URL + "resume.pdf"} target="_blank" rel="noreferrer"><FileText size={15}/> View résumé</a></div><div className="timeline">{roles.map(({date,company,title,context,description,highlights,stack})=><article className="role" data-current={date.includes('PRESENT')} key={`${company}-${date}`}><span className="date">{date}</span><div className="role-content"><div className="role-heading"><h2>{company}</h2><div className="company-links" aria-label={`${company} links`}>{companyLinks[company]?.website && <a href={companyLinks[company].website} target="_blank" rel="noreferrer" aria-label={`${company} website (opens in a new tab)`} title={`${company} website`}><Globe size={16} aria-hidden="true"/></a>}{companyLinks[company]?.linkedin && <a href={companyLinks[company].linkedin} target="_blank" rel="noreferrer" aria-label={`${company} on LinkedIn (opens in a new tab)`} title={`${company} on LinkedIn`}><Linkedin size={16} aria-hidden="true"/></a>}</div></div><span className="role-client">{title}</span>{context && <div className="work-context" aria-label="Client and domain">{context.map((item,index)=><span key={item}>{index > 0 && " · "}{item.startsWith("Client: ") ? <>Client: <strong>{item.slice(8)}</strong></> : item}</span>)}</div>}<p>{description}</p>{highlights.length > 0 && <ul className="role-highlights">{highlights.map(highlight=><li key={highlight}>{highlight}</li>)}</ul>}<div className="project-tags role-tags" aria-label={`Technologies at ${company}`}>{stack.map(technology=><span key={technology}>{technology}</span>)}</div></div></article>)}</div></div>}
const skillGroups = [
  { title: 'Frontend', description: 'Building responsive, accessible product interfaces.', items: ['JavaScript', 'TypeScript', 'Angular', 'Vue.js', 'React', 'Ionic', 'HTML5', 'CSS3', 'SCSS'] },
  { title: 'Architecture & performance', description: 'Designing maintainable interfaces that scale.', items: ['Frontend architecture', 'Microfrontends', 'Component architecture', 'Design systems', 'Performance optimization'] },
  { title: 'Cloud & realtime', description: 'Supporting connected, realtime experiences.', items: ['Firebase Realtime Database', 'Google Cloud', 'Cloud Functions', 'FCM', 'WebSocket', 'Node.js'] },
  { title: 'Testing & delivery', description: 'Improving quality throughout the development lifecycle.', items: ['Jest', 'Jasmine', 'Git', 'Jenkins', 'CI/CD', 'Bitbucket', 'Code reviews'] },
  { title: 'AI interfaces', description: 'Building search and chat experiences that connect users to AI services.', items: ['AI search interfaces', 'Conversational AI interfaces'] },
  { title: 'AI-assisted development', description: 'Using AI to explore implementation options, review code and troubleshoot performance issues.', items: ['Claude', 'ChatGPT', 'GitHub Copilot'] },
  { title: 'Accessibility & visualization', description: 'Making information clearer and interfaces more inclusive.', items: ['WCAG', 'ARIA', 'D3.js', 'Plotly.js', 'Figma'] },
  { title: 'Backend foundations', description: 'Supporting application development across the stack.', items: ['Java', 'Spring Boot', 'MySQL'] },
  { title: 'Leadership & collaboration', description: 'Guiding teams and making considered technical decisions.', items: ['Technical leadership', 'Team mentoring', 'Technical interviewing', 'Architectural decisions'] },
]
function Skills(){return <div className="page"><div className="page-header"><span className="eyebrow">TOOLKIT</span><h1 tabIndex={-1}>Skills & technologies</h1><p>The tools and practices I use to build, lead, and support digital experiences.</p></div><div className="skill-grid">{skillGroups.map(({title,description,items})=><section className="skill-card" key={title}><h2>{title}</h2><p className="skill-description">{description}</p><div className="project-tags">{items.map(item=><span key={item}>{item}</span>)}</div></section>)}</div></div>}
function About() {
  return <div className="page reading about-page">
    <div className="page-header"><span className="eyebrow">ABOUT</span><h1 tabIndex={-1}>A little about me.</h1></div>
    <p className="reading-lead">I’m a frontend engineering lead focused on building clear, maintainable experiences for complex products.</p>
    <section className="about-section">
      <h2>How I work</h2>
      <p>With over eight years in frontend development, I work across architecture, component systems, and application modernization. I enjoy turning complex requirements into interfaces that are useful, responsive, and considerate of accessibility.</p>
    </section>
    <section className="about-section">
      <h2>Leadership</h2>
      <p>I also lead and mentor engineers: setting technical direction, sharing context, reviewing work, and helping teams deliver with confidence. My experience spans enterprise fintech, e-commerce, and cloud-backed realtime applications.</p>
    </section>
    <section className="about-section">
      <h2>What I’m exploring</h2>
      <p>I’m currently expanding my skills in AI engineering and development, with a focus on understanding how to build practical AI-powered applications.</p>
    </section>
    <Link to="/experience" className="subtle-button">Explore my experience</Link>
  </div>
}
function Contact(){
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  useEffect(() => {
    if (copyState === 'idle') return
    const timer = window.setTimeout(() => setCopyState('idle'), 3000)
    return () => window.clearTimeout(timer)
  }, [copyState])
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kailashinfotech4@gmail.com')
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }
  return <div className="page reading">
    <div className="page-header"><span className="eyebrow">CONTACT</span><h1 tabIndex={-1}>Let’s connect.</h1><p>Have a frontend opportunity, product challenge, or interesting problem in mind? I’d love to hear about it.</p></div>
    <section className="contact-email-card" aria-labelledby="contact-email-title">
      <div className="contact-card-heading"><span className="contact-card-icon"><Mail size={19} aria-hidden="true"/></span><div><h2 id="contact-email-title">Email</h2><p>For opportunities, collaborations, or a conversation.</p></div></div>
      <div className="contact-email-actions"><a className="contact-email-address" href="mailto:kailashinfotech4@gmail.com"><span>kailashinfotech4@gmail.com</span><Send size={15} aria-hidden="true"/></a><button className="copy-email" type="button" onClick={copyEmail} aria-label={copyState === 'copied' ? "Copied email address" : "Copy email address"} title="Copy email address">{copyState === 'copied' ? <Check size={16}/> : <Copy size={16}/>}<span>{copyState === 'copied' ? 'Copied' : 'Copy'}</span></button></div>
      <div className="copy-feedback" data-visible={copyState !== 'idle'}><p className="copy-status" role="status" aria-live="polite">{copyState === 'copied' ? 'Email address copied.' : copyState === 'error' ? 'Could not copy. Please select the email address instead.' : ''}</p></div>
    </section>
    <div className="contact-social-grid">
      <a className="contact-social-card" href="https://www.linkedin.com/in/kailash-dev/" target="_blank" rel="noopener noreferrer"><span className="contact-card-icon"><Linkedin size={19} aria-hidden="true"/></span><ArrowUpRight className="contact-external" size={17} aria-hidden="true"/><span><strong>LinkedIn</strong><small>Connect professionally</small></span><span className="role-accessible"> (opens in a new tab)</span></a>
      <a className="contact-social-card" href="https://github.com/kailashn-code" target="_blank" rel="noopener noreferrer"><span className="contact-card-icon"><Github size={19} aria-hidden="true"/></span><ArrowUpRight className="contact-external" size={17} aria-hidden="true"/><span><strong>GitHub</strong><small>Explore my work</small></span><span className="role-accessible"> (opens in a new tab)</span></a>
    </div>
  </div>
}
const mobileQuery = window.matchMedia('(max-width: 760px)')
const tabletQuery = window.matchMedia('(max-width: 1024px)')

function sidebarLayout(): 'mobile' | 'tablet' | 'desktop' {
  if (mobileQuery.matches) return 'mobile'
  return tabletQuery.matches ? 'tablet' : 'desktop'
}

function App(){
  const [layout, setLayout] = useState(sidebarLayout)
  const [rail, setRail] = useState({ desktop: false, tablet: true })
  const collapsed = layout !== 'mobile' && rail[layout]
  const toggleSidebar = () => {
    if (layout !== 'mobile') setRail(previous => ({ ...previous, [layout]: !previous[layout] }))
  }
  const [open,setOpen]=useState(false)
  const location=useLocation()
  const mainRef=useRef<HTMLElement>(null)
  const menuRef=useRef<HTMLButtonElement>(null)
  const closeRef=useRef<HTMLButtonElement>(null)
  const previousPath=useRef(location.pathname)
  const current=location.pathname.startsWith('/projects')?'Projects':nav.find(n=>n.to===location.pathname)?.label||'Overview'
  const focusPageHeading = () => {
    const heading = mainRef.current?.querySelector('h1')
    heading?.focus({ preventScroll: true })
    if (heading?.matches(':focus-visible')) heading.scrollIntoView({ block: 'nearest' })
  }
  useEffect(()=>{
    const changed=previousPath.current!==location.pathname
    previousPath.current=location.pathname
    setOpen(false)
    window.scrollTo(0,0)
    const heading=mainRef.current?.querySelector('h1')?.textContent
    document.title=heading ? `${heading} | Kailash N` : 'Kailash N | Frontend Engineer'
    if (changed) {
      const frame = requestAnimationFrame(focusPageHeading)
      return () => cancelAnimationFrame(frame)
    }
  },[location.pathname])
  useEffect(()=>{if(open) closeRef.current?.focus()},[open])
  useEffect(() => {
    const handleChange = () => {
      setLayout(sidebarLayout())
      if (!mobileQuery.matches) setOpen(false)
    }
    mobileQuery.addEventListener('change', handleChange)
    tabletQuery.addEventListener('change', handleChange)
    return () => {
      mobileQuery.removeEventListener('change', handleChange)
      tabletQuery.removeEventListener('change', handleChange)
    }
  }, [])
  const closeNavigation=()=>{setOpen(false);requestAnimationFrame(()=>menuRef.current?.focus())}
  const handleDrawerKeys=(event:React.KeyboardEvent<HTMLElement>)=>{
    if(!open)return
    if(event.key==='Escape'){event.preventDefault();closeNavigation();return}
    if(event.key!=='Tab')return
    const focusable=Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input[type="radio"]:checked:not([disabled])')).filter(element=>element.getClientRects().length>0)
    const first=focusable[0],last=focusable[focusable.length-1]
    if(!first || !last)return
    if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus()}
  }
  return <div className={'app '+(collapsed?'collapsed ':'')+(open?'drawer-open':'')}>
    <a className="skip" href="#content" onClick={event => {
      event.preventDefault()
      mainRef.current?.scrollIntoView()
      focusPageHeading()
    }}>Skip to content</a>
    <button className="scrim" aria-label="Close navigation" onClick={closeNavigation} tabIndex={-1}></button>
    <Sidebar id="site-sidebar" className="sidebar" inert={layout === 'mobile' && !open}
      role={open ? 'dialog' : undefined} aria-modal={open || undefined}
      aria-label={open ? 'Navigation' : undefined} onKeyDown={handleDrawerKeys}>
      <div className="brand">
        <Link to="/" className="brand-link" aria-label="Kailash N, Frontend Engineer, Overview" data-tooltip="Kailash N" data-compact-only=""
          onClick={() => { if (open && location.pathname === '/') closeNavigation() }}>
          <span className="avatar brand-monogram" aria-hidden="true"><span className="brand-brace">{'{'}</span>K<span className="brand-brace">{'}'}</span></span>
          <span className="brand-copy">
            <strong>Kailash N</strong>
            <small className="role-subtitle">
              <span className="role-animation" aria-hidden="true">
                <span>Frontend Engineer</span>
                <span>Specialization Lead</span>
                <span>Aspiring AI Engineer</span>
              </span>
            </small>
          </span>
        </Link>
        <button className="icon-button sidebar-toggle" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          data-tooltip={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed} aria-controls="primary-navigation" onClick={toggleSidebar}>
          {collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}
        </button>
        <button ref={closeRef} className="icon-button mobile-close" aria-label="Close navigation" onClick={closeNavigation}>
          <X size={19}/>
        </button>
      </div>
      <nav id="primary-navigation" aria-label="Main navigation">
        {nav.map(({to, label, icon: Icon}) => (
          <NavLink end={to === '/'} key={to} to={to} aria-label={label} data-tooltip={label} data-compact-only=""
            onClick={() => {
              if (open && location.pathname === to) {
                setOpen(false)
                requestAnimationFrame(focusPageHeading)
              }
            }}
            className={({isActive}) => isActive ? 'nav-item active' : 'nav-item'}>
            <Icon size={16} aria-hidden="true"/><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-links">
        <a href="https://github.com/kailashn-code" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" data-tooltip="GitHub" data-compact-only="">
          <Github size={16} aria-hidden="true"/><span>GitHub</span><ArrowUpRight className="sidebar-external" size={14} aria-hidden="true"/>
        </a>
        <a href="https://www.linkedin.com/in/kailash-dev/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" data-tooltip="LinkedIn" data-compact-only="">
          <Linkedin size={16} aria-hidden="true"/><span>LinkedIn</span><ArrowUpRight className="sidebar-external" size={14} aria-hidden="true"/>
        </a>
      </div>
      <ThemeControl/>
      <div className="sidebar-location" data-tooltip="Based in India" data-compact-only=""><MapPin size={14} aria-hidden="true"/><span>Based in India</span></div>
    </Sidebar>
    <div className="workspace" inert={open ? true : undefined}>
      <header className="topbar">
        <button ref={menuRef} className="icon-button menu" aria-label="Open navigation"
          aria-expanded={open} aria-controls="site-sidebar" onClick={() => setOpen(true)}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M3 8h16 M3 14h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <span className="top-label">{current}</span>
        <a className="top-resume" aria-label="View résumé (opens in a new tab)"
          href={import.meta.env.BASE_URL + "resume.pdf"} target="_blank" rel="noreferrer">
          <FileText size={16} aria-hidden="true"/> <span>Résumé</span><ArrowUpRight size={14} aria-hidden="true"/>
        </a>
      </header>
      <main id="content" ref={mainRef}><Routes><Route path="/" element={<Overview/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<Project/>}/><Route path="/experience" element={<Experience/>}/><Route path="/skills" element={<Skills/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<div className="page"><h1 tabIndex={-1}>Page not found</h1><Link to="/">Return to overview</Link></div>}/></Routes></main><footer>© {new Date().getFullYear()} Kailash N</footer>
    </div>
  </div>
}
createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><App/></HashRouter></StrictMode>)
