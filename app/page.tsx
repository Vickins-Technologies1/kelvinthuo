'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type IconName = 'arrow' | 'moon' | 'sun' | 'menu' | 'close' | 'external' | 'github' | 'mail' | 'phone';

const navItems = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['work', 'Work'],
  ['engineering', 'Engineering'],
  ['contact', 'Contact'],
] as const;

const featuredProjectNames = ['Dira OS', 'VornShield', 'My Accurate Rent'];

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (name === 'arrow') return <svg {...common}><path d="M5 12h13M13 6l6 6-6 6" /></svg>;
  if (name === 'moon') return <svg {...common}><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z" /></svg>;
  if (name === 'sun') return <svg {...common}><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
  if (name === 'menu') return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
  if (name === 'close') return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === 'external') return <svg {...common}><path d="M14 5h5v5M19 5l-8 8" /><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>;
  if (name === 'github') return <svg {...common}><path d="M15 22v-3.9c.1-1.2-.4-2.3-1.3-3.1 4.2-.5 6.3-2.1 6.3-5.9a4.6 4.6 0 0 0-1.2-3.2 4.2 4.2 0 0 0-.1-3.3s-1-.3-3.3 1.2a11.8 11.8 0 0 0-6.8 0C7.3 2.3 6.3 2.6 6.3 2.6a4.2 4.2 0 0 0-.1 3.3A4.6 4.6 0 0 0 5 9.1c0 3.8 2.1 5.4 6.3 5.9-.8.7-1.2 1.7-1.2 2.8V22" /><path d="M9 19c-3 .9-3-1.4-4.2-1.8" /></svg>;
  if (name === 'mail') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
  return <svg {...common}><path d="M7 3h3l2 5-2.2 1.8a15.7 15.7 0 0 0 4.4 4.4L16 12l5 2v3a3 3 0 0 1-3.1 3A15.9 15.9 0 0 1 4 6.1 3 3 0 0 1 7 3Z" /></svg>;
}

const expertise = [
  ['01', 'Software Engineering', 'Production software for web, mobile and backend environments.'],
  ['02', 'Product Engineering', 'Turning business requirements and operational workflows into practical digital products.'],
  ['03', 'Full-Stack Development', 'Frontend, APIs, databases, authentication and application architecture.'],
  ['04', 'Mobile Applications', 'Mobile products built with React Native and Kotlin / Android technologies.'],
  ['05', 'Backend Engineering', 'Server-side systems, APIs, integrations and distributed applications.'],
  ['06', 'SaaS Platforms', 'Business platforms, management systems and subscription-oriented applications.'],
  ['07', 'System Architecture', 'Maintainable applications, services, databases and integrations.'],
  ['08', 'IT Systems', 'Practical infrastructure, deployment, server configuration and support.'],
];

const stackGroups = [
  { key: 'Frontend', kicker: '01 / INTERFACE', title: 'Web platforms that stay clear under complexity.', description: 'I build web interfaces, dashboards, SaaS platforms and business applications.', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design'] },
  { key: 'Mobile', kicker: '02 / DEVICE', title: 'Mobile software built around real workflows.', description: 'I develop cross-platform and native mobile applications for practical business workflows.', items: ['React Native', 'Kotlin', 'Android', 'TypeScript', 'JavaScript'] },
  { key: 'Backend', kicker: '03 / SYSTEMS', title: 'The systems beneath useful products.', description: 'I build backend services, APIs, application logic, integrations and distributed systems.', items: ['Go / Golang', 'Python', 'C++', 'Java', 'C#', 'Node.js', 'TypeScript', 'JavaScript'] },
  { key: 'Databases', kicker: '04 / DATA', title: 'Data architecture with the right level of rigor.', description: 'I work across relational and NoSQL databases, caching, search and distributed data systems.', items: ['PostgreSQL', 'MySQL', 'MariaDB', 'SQL Server', 'SQLite', 'MongoDB', 'Redis', 'Cassandra', 'DynamoDB', 'Firestore', 'Elasticsearch', 'ClickHouse'] },
  { key: 'Infrastructure', kicker: '05 / OPERATIONS', title: 'Reliable foundations for shipping and running software.', description: 'I configure practical infrastructure and delivery workflows for production applications.', items: ['Linux', 'Git', 'GitHub', 'Docker', 'CI / CD', 'Cloud Deployment', 'Server Configuration', 'Environment Management', 'Reverse Proxies', 'DNS', 'SSL / TLS', 'Logging & Monitoring'] },
  { key: 'Architecture', kicker: '06 / STRUCTURE', title: 'Architecture that gives products room to grow.', description: 'I shape architecture around product needs, operating constraints and maintainability.', items: ['Full-Stack Architecture', 'SaaS Architecture', 'REST API Architecture', 'Mobile Architecture', 'Modular Architecture', 'Microservices', 'Offline-First', 'Multi-Tenant Systems', 'RBAC', 'Payment Integrations', 'Webhooks', 'Background Processing'] },
];

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  link: string;
  logo: string;
  logoAlt: string;
  type: string;
  actionLabel?: string;
  highlights?: string[];
};

const projects: Project[] = [
  {
    number: '01',
    name: 'Dira OS',
    category: 'FLAGSHIP PRODUCT · BUSINESS OPERATING SYSTEM',
    description: 'I contribute to an offline-first business operating system for point of sale, inventory, finance, reporting, teams and branch operations.',
    link: 'https://dira-os.vickinstechnologies.com/',
    logo: '/images/projects/dira-os-logo.png',
    logoAlt: 'Dira OS logo',
    type: 'dira',
    highlights: ['Point of sale', 'Inventory & finance', 'Offline-first'],
  },
  {
    number: '02',
    name: 'VornShield',
    category: 'INFRASTRUCTURE · PROXY PLATFORM',
    description: 'I work on a proxy management platform in Vickins Technologies’ product portfolio.',
    link: 'https://vornshield.vickinstechnologies.com/',
    logo: '/images/projects/vornshield-logo.png',
    logoAlt: 'VornShield logo',
    type: 'vornshield',
    highlights: ['Infrastructure', 'Proxy platform', 'Vickins product'],
  },
  {
    number: '03',
    name: 'ChamaPulse',
    category: 'VICKINS PRODUCT · COMMUNITY PLATFORM',
    description: 'I worked on ChamaPulse as part of Vickins Technologies’ product portfolio. Explore the community platform on its live site.',
    link: 'https://chamapulse.vickinstechnologies.com/',
    logo: '/images/projects/chamapulse.png',
    logoAlt: 'ChamaPulse community icon',
    type: 'chamapulse',
  },
  {
    number: '04',
    name: 'Sorana Property Managers',
    category: 'FULL-STACK · UI/UX',
    description: 'I developed a property management platform for tenant records, M-Pesa payments, invoicing, SMS, listings and administration.',
    link: 'https://www.soranapropertymanagers.com/',
    logo: '/images/projects/sorana.png',
    logoAlt: 'Sorana Property Managers logo',
    type: 'sorana',
  },
  {
    number: '05',
    name: 'My Accurate Rent',
    category: 'PROPERTY MANAGEMENT · SAAS PLATFORM',
    description: 'I contributed to building My Accurate Rent, a property management platform for tenant management, rent tracking, billing, payment workflows and property administration.',
    link: 'https://myaccuraterent.com/',
    logo: '/images/projects/my-accurate-rent-logo.png',
    logoAlt: 'My Accurate Rent official logo',
    type: 'my-accurate-rent',
    actionLabel: 'View live project',
    highlights: ['Tenant management', 'Rent tracking & billing', 'Payment workflows'],
  },
  {
    number: '06',
    name: 'Baggit',
    category: 'FULL-STACK · E-COMMERCE',
    description: 'I worked on an e-commerce platform for fashion and tech essentials, with a clear, conversion-focused shopping experience.',
    link: 'https://baggit-psi.vercel.app/',
    logo: '/images/projects/baggit.png',
    logoAlt: 'Baggit logo',
    type: 'baggit',
  },
  {
    number: '07',
    name: 'Wanjahi Group',
    category: 'FULL-STACK · CORPORATE WEBSITE',
    description: 'I built a corporate website covering motors, property services, business solutions and company information.',
    link: 'https://wanjahi-group-six.vercel.app/',
    logo: '/images/projects/wanjahi.png',
    logoAlt: 'Wanjahi Group logo',
    type: 'wanjahi',
  },
  {
    number: '08',
    name: 'Macdee Entertainment',
    category: 'ENTERPRISE WEB APP',
    description: 'I worked on an entertainment platform with backend services, user management and custom interface components.',
    link: 'https://macdeeentertainment.vercel.app/',
    logo: '/images/projects/macdee.png',
    logoAlt: 'Macdee Entertainment logo',
    type: 'macdee',
  },
  {
    number: '09',
    name: 'Vickins Technologies Portfolio',
    category: 'WEB · BRAND IDENTITY',
    description: 'I helped shape the Vickins Technologies portfolio, bringing its digital platforms, services and brand system together.',
    link: 'https://www.vickinstechnologies.com/',
    logo: '/images/projects/vickins-portfolio.png',
    logoAlt: 'Vickins Technologies logo',
    type: 'portfolio',
  },
];

const engineeringSteps = [
  ['01', 'Discover', 'Understand the problem, people and requirements.'],
  ['02', 'Architect', 'Design the product structure and technical foundations.'],
  ['03', 'Build', 'Develop for usability, maintainability and real workflows.'],
  ['04', 'Ship', 'Deploy, monitor and improve the product over time.'],
];

const architectureFlow = [
  'Idea',
  'Product requirements',
  'UI / UX',
  'Frontend',
  'API / backend',
  'Database',
  'Infrastructure',
  'Deployment',
  'Product',
];

function ExternalLink({ href, children, className = '', ...props }: { href: string; children: ReactNode; className?: string; 'aria-label'?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#top" onClick={onClick} aria-label="Kelvin Thuo home">
      <span className="brand-mark"><Image src="/images/vickins-logo.png" alt="" width={38} height={38} /></span>
      <span><strong>Kelvin Thuo</strong><small>CEO &amp; Founder · Vickins Technologies</small></span>
    </a>
  );
}

function FeaturedProject({ project, index, reverse }: { project: Project; index: number; reverse: boolean }) {
  return (
    <article className={`featured-project ${project.type} ${reverse ? 'is-reversed' : ''}`} data-reveal>
      <div className="featured-project-visual">
        <span className="featured-project-grid" aria-hidden="true" />
        <span className="featured-project-number">0{index + 1}</span>
        <span className="featured-project-mark" aria-hidden="true">{project.type === 'dira' ? 'D' : project.type === 'vornshield' ? 'V' : 'R'}</span>
        <div className="featured-logo-frame">
          <Image src={project.logo} alt={project.logoAlt} width={600} height={400} sizes="(max-width: 760px) 88vw, 48vw" className="featured-project-logo" />
        </div>
        <div className="featured-project-visual-caption"><span>SELECTED WORK</span><span>0{index + 1} / 03</span></div>
      </div>
      <div className="featured-project-copy">
        <span className="eyebrow"><span className="eyebrow-line" />{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="project-highlights" aria-label={`${project.name} capabilities`}>
          {project.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <div className="featured-project-footer">
          <ExternalLink href={project.link} className="button button-primary">{project.actionLabel ?? 'Explore product'} <Icon name="arrow" size={16} /></ExternalLink>
          <span>VICKINS TECHNOLOGIES</span>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.type}`}>
      <div className="project-visual">
        <span className="project-grid-mark" aria-hidden="true" />
        <span className="project-number">{project.number}</span>
        <div className="project-logo-frame"><Image src={project.logo} alt={project.logoAlt} width={320} height={180} sizes="(max-width: 560px) 86vw, (max-width: 900px) 44vw, 28vw" className="project-logo" /></div>
      </div>
      <div className="project-info">
        <span className="eyebrow">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-footer">
          <ExternalLink href={project.link} className="text-link" aria-label={`${project.actionLabel ?? `Visit ${project.name}`} (opens in a new tab)`}>{project.actionLabel ?? `Visit ${project.name}`} <Icon name="external" size={13} /></ExternalLink>
          <span className="round-arrow" aria-hidden="true"><Icon name="arrow" size={17} /></span>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStack, setActiveStack] = useState('Frontend');
  const [activeSection, setActiveSection] = useState('top');
  const [hasScrolled, setHasScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const startedAt = performance.now();
    const minimumDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 180 : 520;
    let completionTimer: number | undefined;
    const complete = () => {
      completionTimer = window.setTimeout(() => setIsLoading(false), Math.max(0, minimumDuration - (performance.now() - startedAt)));
    };

    if (document.readyState === 'complete') complete();
    else window.addEventListener('load', complete, { once: true });

    const fallbackTimer = window.setTimeout(() => setIsLoading(false), 1400);
    return () => {
      window.removeEventListener('load', complete);
      window.clearTimeout(completionTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isLoading ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isLoading]);

  useEffect(() => {
    const saved = window.localStorage.getItem('kelvin-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(saved ? saved === 'dark' : prefersDark);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    window.localStorage.setItem('kelvin-theme', dark ? 'dark' : 'light');
  }, [dark, themeReady]);

  useEffect(() => {
    let frame = 0;
    let previousSection = 'top';
    let previousScrolled = false;

    const updateScrollState = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          const progress = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
          progressRef.current.style.transform = `scaleX(${progress / 100})`;
        }

        const scrolled = window.scrollY > 18;
        if (scrolled !== previousScrolled) {
          previousScrolled = scrolled;
          setHasScrolled(scrolled);
        }

        const sections = ['top', ...navItems.map(([id]) => id)];
        const current = sections.reduce((selected, id) => {
          const element = document.getElementById(id);
          return element && element.getBoundingClientRect().top <= window.innerHeight * 0.32 ? id : selected;
        }, 'top');
        if (current !== previousSection) {
          previousSection = current;
          setActiveSection(current);
        }
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const activeGroup = stackGroups.find((group) => group.key === activeStack) ?? stackGroups[0];
  const featuredProjects = projects.filter((project) => featuredProjectNames.includes(project.name));
  const otherProjects = projects.filter((project) => !featuredProjectNames.includes(project.name));
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className={isLoading ? 'preloader is-active' : 'preloader is-dismissed'} role="status" aria-live="polite" aria-hidden={!isLoading}>
        <div className="preloader-grid" aria-hidden="true" />
        <div className="preloader-orb preloader-orb-one" aria-hidden="true" />
        <div className="preloader-orb preloader-orb-two" aria-hidden="true" />
        <div className="preloader-content">
          <div className="preloader-logo-frame"><div className="preloader-logo" aria-hidden="true" /></div>
          <span className="preloader-kicker">VICKINS TECHNOLOGIES</span>
          <p className="preloader-title">Building what’s next.</p>
          <p>Kelvin Thuo / Portfolio</p>
          <div className="preloader-loader" aria-hidden="true"><span /></div>
          <div className="preloader-status"><span>INITIALIZING EXPERIENCE</span><span>2026</span></div>
        </div>
        <div className="preloader-corner preloader-corner-top">PORTFOLIO / 01</div>
        <div className="preloader-corner preloader-corner-bottom">NAIROBI, KE <span className="dot" /> ONLINE</div>
      </div>

      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={hasScrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="container nav-shell">
          <Brand onClick={closeMenu} />
          <button className={menuOpen ? 'nav-backdrop is-open' : 'nav-backdrop'} aria-label="Close navigation" aria-hidden={!menuOpen} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu} />
          <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation" id="primary-navigation">
            <div className="mobile-nav-heading"><span>Navigation</span><strong>Explore Kelvin’s work</strong></div>
            {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}
            <ExternalLink href="https://github.com/Vickins-Technologies1">GitHub</ExternalLink>
          </nav>
          <div className="nav-actions">
            <button type="button" className="theme-toggle" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDark(!dark)}><Icon name={dark ? 'sun' : 'moon'} size={16} /><span>{dark ? 'Light' : 'Dark'}</span></button>
            <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={19} /></button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <div className="page-progress" aria-hidden="true"><span ref={progressRef} /></div>

        <section className="hero section" id="top" aria-labelledby="hero-title">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> KELVIN THUO <span className="eyebrow-status">NAIROBI, KENYA</span></div>
              <p className="hero-role">Founder · Software Engineer · IT Specialist</p>
              <h1 id="hero-title">I build software,<br />systems and <em>products.</em></h1>
              <p className="hero-lede">I build digital products and business systems that solve real problems, bringing practical product thinking to software engineering and IT.</p>
              <div className="hero-actions"><a className="button button-primary" href="#work">View selected work <Icon name="arrow" size={17} /></a><a className="button button-quiet" href="#contact">Let&apos;s work together <Icon name="arrow" size={17} /></a></div>
              <a className="text-link hero-about-link" href="#about">About me <Icon name="arrow" size={15} /></a>
              <div className="hero-meta"><div><span>FOUNDER</span><strong>Vickins Technologies</strong></div><div><span>ENGINEERING</span><strong>Web · Mobile · Backend</strong></div><div><span>FOCUS</span><strong>Software · Products · Systems</strong></div></div>
            </div>
            <div className="hero-visual">
              <div className="portrait-backdrop" aria-hidden="true" /><div className="portrait-frame"><Image src="/images/kelvin-portrait-transparent.png" alt="Kelvin Thuo, Founder of Vickins Technologies, software engineer and IT specialist" fill priority sizes="(max-width: 800px) 88vw, 42vw" /></div>
              <div className="portrait-note"><span className="dot" /> FOUNDER / ENGINEER <span>NAIROBI, KE</span></div>
              <div className="hero-index">01 <span>/</span> 06</div>
            </div>
          </div>
          <div className="container scroll-cue"><span>Scroll to explore</span><span className="scroll-line" /></div>
        </section>

        <section className="snapshot-section" aria-label="Professional snapshot">
          <div className="container snapshot-grid" data-reveal>
            <div><span>FOUNDER &amp; CEO</span><strong>Vickins Technologies</strong></div>
            <div><span>ENGINEERING</span><strong>Full-stack software</strong></div>
            <div><span>PRODUCT FOCUS</span><strong>Business platforms</strong></div>
            <div><span>SYSTEMS</span><strong>Software · IT · Infrastructure</strong></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container split-section" data-reveal>
            <div className="section-label">01 / PROFILE</div>
            <div className="section-content">
              <h2>Founder by perspective.<br /><span>Engineer by practice.</span></h2>
              <div className="about-text">
                <p>I am the Founder of Vickins Technologies, where I lead the development of software products, business systems and digital platforms.</p>
                <p>As a software engineer and technical lead, I work across the software lifecycle — from product requirements and system architecture to application development, backend engineering, integrations, deployment and continuous improvement.</p>
                <p>My approach combines engineering discipline with practical product thinking, focusing on software and IT systems that solve real operational and business problems.</p>
              </div>
              <div className="highlight-grid"><div><span>FOUNDER</span><strong>Vickins<br />Technologies</strong></div><div><span>ENGINEERING</span><strong>Software<br />Engineer</strong></div><div><span>LEADERSHIP</span><strong>Technical direction<br />across projects</strong></div><div><span>PRODUCT</span><strong>Practical systems<br />and software</strong></div></div>
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="container">
            <div className="section-intro"><div className="section-label">02 / CAPABILITY</div><div><h2>Engineering expertise</h2><p>I work across the decisions that make software useful, maintainable and ready for real-world use, from first principles through delivery.</p></div></div>
            <div className="expertise-grid" data-reveal>{expertise.map(([num, title, text]) => <article className="expertise-card" key={num} tabIndex={0}><span className="card-number">{num}</span><h3>{title}</h3><p>{text}</p><span className="card-arrow" aria-hidden="true"><Icon name="arrow" size={16} /></span></article>)}</div>
          </div>
        </section>

        <section className="section stack-section" id="stack">
          <div className="container">
            <div className="section-intro"><div className="section-label">03 / TOOLKIT</div><div><h2>Technology stack</h2><p>I choose tools based on the product, its users and the team that will maintain it.</p></div></div>
            <div className="stack-interface" data-reveal>
              <div className="stack-tabs" role="tablist" aria-label="Technology categories">{stackGroups.map((group) => <button type="button" key={group.key} id={`tab-${group.key.toLowerCase()}`} className={activeStack === group.key ? 'active' : ''} onClick={() => setActiveStack(group.key)} role="tab" aria-selected={activeStack === group.key} aria-controls="technology-panel" tabIndex={activeStack === group.key ? 0 : -1}>{group.key}<Icon name="arrow" size={14} /></button>)}</div>
              <div className="stack-panel" id="technology-panel" role="tabpanel" aria-labelledby={`tab-${activeGroup.key.toLowerCase()}`}><div className="stack-panel-copy"><span className="eyebrow">{activeGroup.kicker}</span><h3>{activeGroup.title}</h3><p>{activeGroup.description}</p></div><div className="stack-items">{activeGroup.items.map((item) => <span key={item}>{item}</span>)}</div></div>
            </div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <div className="section-intro"><div className="section-label">04 / SELECTED WORK</div><div><h2>Products I&apos;ve built.<br />Systems I&apos;ve engineered.</h2><p>Problems I&apos;ve solved through products and client platforms at Vickins Technologies.</p></div></div>
            <div className="featured-projects">{featuredProjects.map((project, index) => <FeaturedProject key={project.name} project={project} index={index} reverse={index === 1} />)}</div>
            <div className="other-work-heading"><span className="section-label">MORE PROJECTS</span><h3>Other work</h3></div>
            <div className="other-projects-grid">{otherProjects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
          </div>
        </section>

        <section className="section build-section" id="engineering">
          <div className="container">
            <div className="section-intro"><div className="section-label">05 / APPROACH</div><div><h2>Engineering with purpose</h2><p>A practical product process, from finding the right problem to improving what ships.</p></div></div>
            <div className="engineering-steps" data-reveal>{engineeringSteps.map(([num, title, text]) => <article className="engineering-step" key={num}><span>{num}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
            <div className="architecture-card" data-reveal>
              <div className="architecture-heading"><span className="eyebrow">PRODUCT ARCHITECTURE</span><h3>From idea to product</h3></div>
              <ol className="architecture-flow" aria-label="Product architecture flow">{architectureFlow.map((step, index) => <li key={step}><span>{step}</span>{index < architectureFlow.length - 1 && <Icon name="arrow" size={15} />}</li>)}</ol>
            </div>
          </div>
        </section>

        <section className="section company-section" id="currently-building">
          <div className="container company-card" data-reveal>
            <div className="company-logo-wrap"><Image src="/images/vickins-logo.png" alt="Vickins Technologies logo" width={230} height={230} className="company-logo" /></div>
            <div className="company-copy"><span className="eyebrow">CURRENTLY BUILDING / VICKINS TECHNOLOGIES</span><h2>Building <span>Vickins Technologies.</span></h2><p>Building software products, business systems and technology infrastructure that solve practical business problems.</p><div className="company-role"><span>FOUNDER &amp; CEO</span><strong>I lead the technical direction and contribute directly to the development of Vickins Technologies products and systems.</strong></div><ExternalLink href="https://www.vickinstechnologies.com" className="button button-primary">Visit Vickins Technologies <Icon name="external" size={16} /></ExternalLink></div>
          </div>
        </section>

        <section className="github-section">
          <div className="container github-card" data-reveal>
            <div className="github-icon"><Icon name="github" size={26} /></div>
            <div><span className="eyebrow">OPEN WORK / 06</span><h2>Engineering in the open</h2><p>Explore the code, systems and experiments behind my work.</p></div>
            <ExternalLink href="https://github.com/Vickins-Technologies1" className="button button-outline">Explore GitHub <Icon name="external" size={15} /></ExternalLink>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid" data-reveal>
            <div><div className="section-label">07 / CONTACT</div><span className="eyebrow contact-eyebrow">HAVE A PRODUCT IN MIND?</span><h2>Let&apos;s build<br /><em>something useful.</em></h2><p>Whether you need a software product, business platform, technical architecture or IT solution, let&apos;s talk.</p></div>
            <div className="contact-panel">
              <a href="mailto:vickins@vickinstechnologies.com"><span className="contact-icon"><Icon name="mail" size={18} /></span><span><small>EMAIL</small><strong>vickins@vickinstechnologies.com</strong></span><Icon name="arrow" size={17} /></a>
              <a href="tel:0768476469"><span className="contact-icon"><Icon name="phone" size={18} /></span><span><small>PHONE</small><strong>0768476469</strong></span><Icon name="arrow" size={17} /></a>
              <ExternalLink href="https://github.com/Vickins-Technologies1"><span className="contact-icon"><Icon name="github" size={18} /></span><span><small>GITHUB</small><strong>Vickins Technologies</strong></span><Icon name="external" size={15} /></ExternalLink>
              <ExternalLink href="https://www.vickinstechnologies.com"><span className="contact-icon company-contact-mark">V</span><span><small>COMPANY</small><strong>Vickins Technologies</strong></span><Icon name="external" size={15} /></ExternalLink>
              <a className="button button-primary contact-button" href="mailto:vickins@vickinstechnologies.com">Start a conversation <Icon name="arrow" size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top"><Brand /><div className="footer-links"><div><span>EXPLORE</span><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#work">Work</a><a href="#engineering">Engineering</a><a href="#contact">Contact</a></div><div><span>ELSEWHERE</span><ExternalLink href="https://www.vickinstechnologies.com">Vickins Technologies</ExternalLink><ExternalLink href="https://github.com/Vickins-Technologies1">GitHub</ExternalLink></div></div></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Kelvin Thuo. All rights reserved.</span><span>Founder · Engineer · Product Builder</span></div>
      </footer>
    </>
  );
}
