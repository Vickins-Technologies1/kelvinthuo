'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

type IconName = 'arrow' | 'moon' | 'sun' | 'menu' | 'close' | 'external' | 'github' | 'mail' | 'phone';

const navItems = [
  ['about', 'About'],
  ['work', 'Work'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
] as const;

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

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  link: string;
  logo: string;
  logoAlt: string;
  type: string;
  tags: string[];
};

const featuredProjects: Project[] = [
  {
    number: '01',
    name: 'Dira OS',
    category: 'BUSINESS OPERATING SYSTEM',
    description: 'An offline-first system for point of sale, inventory, finance, reporting, teams and branch operations.',
    link: 'https://dira-os.vickinstechnologies.com/',
    logo: '/images/projects/dira-os-logo.png',
    logoAlt: 'Dira OS logo',
    type: 'dira',
    tags: ['OFFLINE-FIRST', 'BUSINESS SOFTWARE', 'OPERATIONS'],
  },
  {
    number: '02',
    name: 'VornShield',
    category: 'PROXY INFRASTRUCTURE PLATFORM',
    description: 'A proxy management platform in the Vickins Technologies product portfolio.',
    link: 'https://vornshield.vickinstechnologies.com/',
    logo: '/images/projects/vornshield-logo.png',
    logoAlt: 'VornShield logo',
    type: 'vornshield',
    tags: ['INFRASTRUCTURE', 'PROXY', 'PRODUCT'],
  },
  {
    number: '03',
    name: 'My Accurate Rent',
    category: 'PROPERTY MANAGEMENT PLATFORM',
    description: 'A rental platform for tenant records, rent tracking, billing, payment workflows and property administration.',
    link: 'https://myaccuraterent.com/',
    logo: '/images/projects/my-accurate-rent-logo.png',
    logoAlt: 'My Accurate Rent official logo',
    type: 'my-accurate-rent',
    tags: ['SAAS', 'PROPERTY MANAGEMENT', 'RENTAL OPERATIONS'],
  },
  {
    number: '04',
    name: 'ChamaPulse',
    category: 'CHAMA & GROUP MANAGEMENT PLATFORM',
    description: 'A savings and investment workspace for group contributions, payout rotations, shared records and meetings.',
    link: 'https://chamapulse.vickinstechnologies.com/',
    logo: '/images/projects/chamapulse.png',
    logoAlt: 'ChamaPulse group management logo',
    type: 'chamapulse',
    tags: ['SAAS', 'GROUP MANAGEMENT', 'PAYOUT ROTATION', 'FINANCIAL RECORDS'],
  },
];

const otherProjects: Project[] = [
  {
    number: '05', name: 'Sorana Property Managers', category: 'PROPERTY MANAGEMENT · FULL-STACK',
    description: 'Property management for tenants, M-Pesa payments, invoicing, SMS, listings and administration.',
    link: 'https://www.soranapropertymanagers.com/', logo: '/images/projects/sorana.png',
    logoAlt: 'Sorana Property Managers logo', type: 'sorana', tags: ['PROPERTY', 'PAYMENTS'],
  },
  {
    number: '06', name: 'Baggit', category: 'E-COMMERCE',
    description: 'An online shopping experience for fashion and tech essentials.',
    link: 'https://baggit-psi.vercel.app/', logo: '/images/projects/baggit.png',
    logoAlt: 'Baggit logo', type: 'baggit', tags: ['E-COMMERCE', 'WEB'],
  },
  {
    number: '07', name: 'Wanjahi Group', category: 'CORPORATE WEBSITE',
    description: 'A company site for motors, property services, business solutions and company information.',
    link: 'https://wanjahi-group-six.vercel.app/', logo: '/images/projects/wanjahi.png',
    logoAlt: 'Wanjahi Group logo', type: 'wanjahi', tags: ['CORPORATE', 'WEB'],
  },
  {
    number: '08', name: 'Macdee Entertainment', category: 'ENTERPRISE WEB APP',
    description: 'An entertainment platform with backend services, user management and custom interface components.',
    link: 'https://macdeeentertainment.vercel.app/', logo: '/images/projects/macdee.png',
    logoAlt: 'Macdee Entertainment logo', type: 'macdee', tags: ['WEB APP', 'BACKEND'],
  },
];

const expertise = [
  ['Software Engineering', 'Web · Mobile · Backend'],
  ['Product Development', 'SaaS · Business Platforms · Digital Products'],
  ['Systems & Infrastructure', 'Networks · Deployment · Support'],
  ['IT Solutions', 'Technical Support · Implementation'],
  ['Technical Architecture', 'APIs · Databases · Integrations'],
  ['Business Technology', 'Workflows · Digital Systems'],
] as const;

const technologies = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Go', 'Kotlin', 'Android', 'PostgreSQL', 'MongoDB', 'Docker', 'Linux', 'GitHub', 'Redis'];

const engineeringSteps = [
  ['01', 'Understand', 'Start with the problem and requirements.'],
  ['02', 'Architect', 'Design the system and technical foundations.'],
  ['03', 'Build', 'Engineer the product for real workflows.'],
  ['04', 'Ship', 'Deploy, improve and maintain.'],
];

const currentFocus = ['Software products', 'SaaS platforms', 'IT & infrastructure', 'Digital business systems'];

function ExternalLink({ href, children, className = '', ...props }: { href: string; children: ReactNode; className?: string; 'aria-label'?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#top" onClick={onClick} aria-label="Kelvin Thuo home">
      <span className="brand-mark"><Image src="/images/vickins-logo.png" alt="" width={38} height={38} /></span>
      <span><strong>Kelvin Thuo</strong><small>Founder · Engineer</small></span>
    </a>
  );
}

function FeaturedProject({ project, reverse }: { project: Project; reverse: boolean }) {
  return (
    <article className={`project-row ${project.type} ${reverse ? 'is-reversed' : ''}`} data-reveal>
      <div className="project-art">
        <span className="project-art-grid" aria-hidden="true" />
        <span className="project-art-index">{project.number} / 04</span>
        <div className="project-art-logo"><Image src={project.logo} alt={project.logoAlt} width={600} height={400} sizes="(max-width: 760px) 90vw, 46vw" /></div>
        <span className="project-art-foot">KELVIN THUO / SELECTED WORK</span>
      </div>
      <div className="project-copy">
        <span className="project-category">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label={`${project.name} categories`}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <ExternalLink href={project.link} className="project-link" aria-label={`View ${project.name} project (opens in a new tab)`}>View project <Icon name="arrow" size={16} /></ExternalLink>
      </div>
    </article>
  );
}

function OtherProjectCard({ project }: { project: Project }) {
  return (
    <article className={`other-project-card ${project.type}`} data-reveal>
      <ExternalLink href={project.link} className="other-project-image" aria-label={`Visit ${project.name} (opens in a new tab)`}>
        <Image src={project.logo} alt={project.logoAlt} width={360} height={240} sizes="(max-width: 560px) 86vw, (max-width: 900px) 42vw, 28vw" />
        <span className="other-project-index">{project.number}</span>
        <span className="other-project-arrow" aria-hidden="true"><Icon name="arrow" size={15} /></span>
      </ExternalLink>
      <div className="other-project-copy">
        <span>{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="other-project-meta"><span>{project.tags.join(' · ')}</span><ExternalLink href={project.link}>View project <Icon name="external" size={12} /></ExternalLink></div>
      </div>
    </article>
  );
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [hasScrolled, setHasScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const themeToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const startedAt = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimumDuration = reducedMotion ? 180 : 1350;
    let completionTimer: number | undefined;
    const complete = () => {
      completionTimer = window.setTimeout(() => setIsLoading(false), Math.max(0, minimumDuration - (performance.now() - startedAt)));
    };

    if (document.readyState === 'complete') complete();
    else window.addEventListener('load', complete, { once: true });
    const fallbackTimer = window.setTimeout(() => setIsLoading(false), reducedMotion ? 900 : 2400);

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
    const sections = ['top', ...navItems.map(([id]) => id)];

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(100, window.scrollY / maxScroll * 100) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress / 100})`;
        const scrolled = window.scrollY > 18;
        if (scrolled !== previousScrolled) { previousScrolled = scrolled; setHasScrolled(scrolled); }
        const current = sections.reduce((selected, id) => {
          const element = document.getElementById(id);
          return element && element.getBoundingClientRect().top <= window.innerHeight * .32 ? id : selected;
        }, 'top');
        if (current !== previousSection) { previousSection = current; setActiveSection(current); }
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .1, rootMargin: '0px 0px -6% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    const nextDark = !dark;
    const nextTheme = nextDark ? 'dark' : 'light';
    const root = document.documentElement;
    const toggleBounds = themeToggleRef.current?.getBoundingClientRect();

    if (toggleBounds) {
      root.style.setProperty('--theme-origin-x', `${toggleBounds.left + toggleBounds.width / 2}px`);
      root.style.setProperty('--theme-origin-y', `${toggleBounds.top + toggleBounds.height / 2}px`);
    }

    const applyTheme = () => {
      root.dataset.theme = nextTheme;
      window.localStorage.setItem('kelvin-theme', nextTheme);
      setDark(nextDark);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startViewTransition = (document as DocumentWithViewTransition).startViewTransition;
    if (reducedMotion || !startViewTransition) {
      applyTheme();
      root.style.removeProperty('--theme-origin-x');
      root.style.removeProperty('--theme-origin-y');
      return;
    }

    try {
      const transition = startViewTransition.call(document, () => flushSync(applyTheme));
      const clearOrigin = () => {
        root.style.removeProperty('--theme-origin-x');
        root.style.removeProperty('--theme-origin-y');
      };
      void transition.finished.then(clearOrigin, clearOrigin);
    } catch {
      applyTheme();
      root.style.removeProperty('--theme-origin-x');
      root.style.removeProperty('--theme-origin-y');
    }
  };

  return (
    <>
      <div className={isLoading ? 'preloader is-active' : 'preloader is-dismissed'} role="status" aria-live="polite" aria-hidden={!isLoading}>
        <div className="preloader-field" aria-hidden="true"><span className="preloader-grid" /><span className="preloader-particles" /><span className="preloader-ring preloader-ring-one" /><span className="preloader-ring preloader-ring-two" /><span className="preloader-ring preloader-ring-three" /><span className="preloader-crosshair" /></div>
        <div className="preloader-center">
          <div className="preloader-logo-frame"><Image src="/images/vickins-logo.png" alt="KT logo" width={92} height={92} priority className="preloader-logo-image" /></div>
          <span className="preloader-kicker">KELVIN THUO</span>
          <p className="preloader-title">Founder · Software Engineer · IT Specialist</p>
          <div className="preloader-loader" aria-hidden="true"><span /></div>
          <span className="preloader-status">INITIALIZING PORTFOLIO <i /> NAIROBI, KE</span>
        </div>
      </div>

      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={hasScrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="container nav-shell">
          <Brand onClick={closeMenu} />
          <button className={menuOpen ? 'nav-backdrop is-open' : 'nav-backdrop'} aria-label="Close navigation" aria-hidden={!menuOpen} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu} />
          <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation" id="primary-navigation">
            <div className="mobile-nav-heading"><span>Navigation</span><strong>Kelvin Thuo</strong></div>
            {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}
          </nav>
          <div className="nav-actions">
            <button ref={themeToggleRef} type="button" className="theme-toggle" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}><Icon name={dark ? 'sun' : 'moon'} size={16} /><span>{dark ? 'Light' : 'Dark'}</span></button>
            <button type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={19} /></button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <div className="page-progress" aria-hidden="true"><span ref={progressRef} /></div>

        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid container">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> FOUNDER · ENGINEER · BUILDER</span>
              <h1 id="hero-title">Kelvin<br />Thuo<span>.</span></h1>
              <p className="hero-role">Founder · Software Engineer · IT Specialist</p>
              <p className="hero-statement">I build software, systems and digital products that solve real business problems.</p>
              <p className="hero-support">Founder of Vickins Technologies, building practical software products, business systems and technology solutions across web, mobile and IT infrastructure.</p>
              <div className="hero-actions"><a className="button button-primary" href="#work">View my work <Icon name="arrow" size={16} /></a><a className="button button-quiet" href="#contact">Let&apos;s connect <Icon name="arrow" size={16} /></a></div>
            </div>
            <figure className="hero-visual">
              <div className="portrait-backdrop" aria-hidden="true" /><div className="portrait-technical" aria-hidden="true"><span>KT / 01</span><span>PRODUCT ENGINEERING</span></div>
              <div className="portrait-frame"><Image src="/images/kelvin-portrait-transparent.png" alt="Kelvin Thuo, Founder of Vickins Technologies, software engineer and IT specialist" fill priority sizes="(max-width: 760px) 88vw, 44vw" /></div>
              <figcaption className="portrait-note"><span>FOUNDER</span><i>·</i><span>FULL-STACK ENGINEER</span><i>·</i><span>PRODUCT BUILDER</span></figcaption>
            </figure>
          </div>
          <div className="hero-base container"><span>NAIROBI, KENYA</span><span>INDEPENDENT THINKING. PRACTICAL ENGINEERING.</span></div>
        </section>

        <section className="snapshot-section" aria-label="Professional snapshot"><div className="container snapshot-grid" data-reveal>
          <div><span>FOUNDER &amp; CEO</span><strong>Vickins Technologies</strong></div>
          <div><span>TECHNICAL FOCUS</span><strong>Software + IT</strong></div>
          <div><span>WHAT I BUILD</span><strong>Products + Systems</strong></div>
          <div><span>BASED IN</span><strong>Nairobi, Kenya</strong></div>
        </div></section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="container about-layout" data-reveal>
            <div className="section-label">01 / ABOUT ME</div>
            <div className="about-copy"><h2 id="about-title">Founder by perspective.<br /><span>Engineer by practice.</span></h2>
              <p>I lead Vickins Technologies, building software products, business systems and digital platforms.</p>
              <p>From requirements and architecture to development, integrations, deployment and IT infrastructure, I turn business needs into practical technology systems.</p>
              <div className="about-positioning"><span>PRODUCT DEVELOPMENT</span><i>·</i><span>SOFTWARE ENGINEERING</span><i>·</i><span>IT INFRASTRUCTURE</span></div>
            </div>
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="section-heading" data-reveal><div className="section-label">02 / SELECTED WORK</div><div><h2 id="work-title">Real products.<br />Real systems.</h2><p>Real engineering across products and business platforms.</p></div></div>
            <div className="project-list">{featuredProjects.map((project, index) => <FeaturedProject key={project.name} project={project} reverse={index % 2 === 0} />)}</div>
          </div>
        </section>

        <section className="section other-work-section" id="other-work" aria-labelledby="other-work-title">
          <div className="container">
            <div className="section-heading" data-reveal><div className="section-label">03 / OTHER PROJECTS</div><div><h2 id="other-work-title">More work</h2><p>Web platforms, business tools and digital experiences.</p></div></div>
            <div className="other-projects-grid">{otherProjects.map((project) => <OtherProjectCard key={project.name} project={project} />)}</div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise" aria-labelledby="expertise-title">
          <div className="container expertise-layout">
            <div className="section-heading" data-reveal><div className="section-label">04 / EXPERTISE</div><div><h2 id="expertise-title">What I work across</h2><p>Product thinking. Practical engineering.</p></div></div>
            <div className="expertise-list" data-reveal>{expertise.map(([title, areas], index) => <div className="expertise-row" key={title}><span className="expertise-number">0{index + 1}</span><h3>{title}</h3><p>{areas}</p><Icon name="arrow" size={15} /></div>)}</div>
          </div>
        </section>

        <section className="section build-section" id="engineering" aria-labelledby="engineering-title">
          <div className="container">
            <div className="section-heading" data-reveal><div className="section-label">05 / ENGINEERING APPROACH</div><div><h2 id="engineering-title">How I build</h2><p>Clear steps from problem to product.</p></div></div>
            <div className="engineering-steps" data-reveal>{engineeringSteps.map(([number, title, description]) => <article className="engineering-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
          </div>
        </section>

        <section className="section technology-section" id="technology" aria-labelledby="technology-title">
          <div className="container technology-layout" data-reveal><div className="section-label">06 / TECHNOLOGY</div><div><h2 id="technology-title">Tools for the work.</h2><p>Chosen for the product, its users and the team behind it.</p><ul className="technology-list" aria-label="Technology stack">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></div></div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="container experience-layout" data-reveal><div className="section-label">07 / EXPERIENCE</div><div className="experience-entry"><div className="experience-date">2021 — PRESENT</div><div><h2 id="experience-title">Founder &amp; CEO</h2><span className="experience-company">Vickins Technologies</span><p>Leading software development, IT solutions, product engineering and technology delivery across business-focused digital products.</p></div><span className="experience-index">01</span></div></div>
        </section>

        <section className="section focus-section" id="focus" aria-labelledby="focus-title">
          <div className="container focus-layout" data-reveal><div className="section-label">08 / CURRENT FOCUS</div><div><h2 id="focus-title">Building useful technology.</h2><ul className="focus-list">{currentFocus.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}<Icon name="arrow" size={14} /></li>)}</ul></div></div>
        </section>

        <section className="github-section" aria-labelledby="github-title">
          <div className="container github-card" data-reveal><span className="github-icon"><Icon name="github" size={22} /></span><div><span className="eyebrow">OPEN WORK / GITHUB</span><h2 id="github-title">Engineering in the open</h2><p>Explore selected code, projects and engineering work.</p></div><ExternalLink href="https://github.com/Vickins-Technologies1" className="button button-outline">Visit GitHub <Icon name="external" size={14} /></ExternalLink></div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-layout" data-reveal>
            <div><div className="section-label">09 / CONTACT</div><span className="eyebrow contact-eyebrow">HAVE A PRODUCT OR TECHNICAL CHALLENGE?</span><h2 id="contact-title">Let&apos;s build<br /><em>something useful.</em></h2><p>Have a product idea, business system or technical challenge? Let&apos;s talk.</p><a className="button button-primary" href="mailto:vickins@vickinstechnologies.com">Start a conversation <Icon name="arrow" size={16} /></a></div>
            <div className="contact-details"><a href="mailto:vickins@vickinstechnologies.com"><Icon name="mail" size={16} /><span>vickins@vickinstechnologies.com</span></a><a href="tel:0768476469"><Icon name="phone" size={16} /><span>0768476469</span></a><ExternalLink href="https://github.com/Vickins-Technologies1"><Icon name="github" size={16} /><span>GitHub</span><Icon name="external" size={13} /></ExternalLink><ExternalLink href="https://www.vickinstechnologies.com"><span className="company-contact-mark">V</span><span>Vickins Technologies</span><Icon name="external" size={13} /></ExternalLink></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><Brand /><span>Founder · Software Engineer · IT Specialist</span><div><ExternalLink href="https://github.com/Vickins-Technologies1">GitHub</ExternalLink><ExternalLink href="https://www.vickinstechnologies.com">Vickins Technologies</ExternalLink><a href="#contact">Contact</a></div><small>© {new Date().getFullYear()} Kelvin Thuo</small></div></footer>
    </>
  );
}
