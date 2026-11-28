'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type IconName = 'arrow' | 'moon' | 'sun' | 'menu' | 'close' | 'external' | 'github' | 'mail' | 'phone';

const navItems = [
  ['about', 'About'],
  ['work', 'Work'],
  ['expertise', 'Expertise'],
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

const projects: Project[] = [
  {
    number: '01',
    name: 'Dira OS',
    category: 'BUSINESS OPERATING SYSTEM',
    description: 'Offline-first software for business operations.',
    link: 'https://dira-os.vickinstechnologies.com/',
    logo: '/images/projects/dira-os-logo.png',
    logoAlt: 'Dira OS logo',
    type: 'dira',
    tags: ['OFFLINE-FIRST', 'BUSINESS SYSTEMS'],
  },
  {
    number: '02',
    name: 'VornShield',
    category: 'PROXY INFRASTRUCTURE PLATFORM',
    description: 'A proxy management platform from Vickins Technologies.',
    link: 'https://vornshield.vickinstechnologies.com/',
    logo: '/images/projects/vornshield-logo.png',
    logoAlt: 'VornShield logo',
    type: 'vornshield',
    tags: ['INFRASTRUCTURE', 'PROXY PLATFORM'],
  },
  {
    number: '03',
    name: 'My Accurate Rent',
    category: 'PROPERTY MANAGEMENT PLATFORM',
    description: 'Property and rental operations, brought together.',
    link: 'https://myaccuraterent.com/',
    logo: '/images/projects/my-accurate-rent-logo.png',
    logoAlt: 'My Accurate Rent official logo',
    type: 'my-accurate-rent',
    tags: ['PROPERTY MANAGEMENT', 'SAAS'],
  },
  {
    number: '04',
    name: 'Vickins Technologies',
    category: 'TECHNOLOGY & IT SOLUTIONS',
    description: 'Software, digital platforms and practical technology for businesses.',
    link: 'https://www.vickinstechnologies.com/',
    logo: '/images/vickins-logo.png',
    logoAlt: 'Vickins Technologies logo',
    type: 'vickins',
    tags: ['SOFTWARE', 'IT SYSTEMS'],
  },
];

const otherProjects = [
  ['ChamaPulse', 'https://chamapulse.vickinstechnologies.com/'],
  ['Sorana Property Managers', 'https://www.soranapropertymanagers.com/'],
  ['Baggit', 'https://baggit-psi.vercel.app/'],
  ['Wanjahi Group', 'https://wanjahi-group-six.vercel.app/'],
  ['Macdee Entertainment', 'https://macdeeentertainment.vercel.app/'],
] as const;

const expertise = [
  ['Software Engineering', 'Web · Mobile · Backend'],
  ['Product Development', 'SaaS · Business Systems'],
  ['IT & Infrastructure', 'Networks · Deployment · Support'],
  ['Technical Strategy', 'Architecture · Integration · Delivery'],
] as const;

const technologies = ['NEXT.JS', 'REACT', 'NODE.JS', 'TYPESCRIPT', 'MONGODB', 'POSTGRESQL', 'ANDROID', 'DOCKER'];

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

function ProjectRow({ project, reverse }: { project: Project; reverse: boolean }) {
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

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [hasScrolled, setHasScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const startedAt = performance.now();
    const minimumDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 160 : 420;
    let completionTimer: number | undefined;
    const complete = () => {
      completionTimer = window.setTimeout(() => setIsLoading(false), Math.max(0, minimumDuration - (performance.now() - startedAt)));
    };

    if (document.readyState === 'complete') complete();
    else window.addEventListener('load', complete, { once: true });
    const fallbackTimer = window.setTimeout(() => setIsLoading(false), 1200);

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
        if (scrolled !== previousScrolled) {
          previousScrolled = scrolled;
          setHasScrolled(scrolled);
        }

        const current = sections.reduce((selected, id) => {
          const element = document.getElementById(id);
          return element && element.getBoundingClientRect().top <= window.innerHeight * .32 ? id : selected;
        }, 'top');
        if (current !== previousSection) {
          previousSection = current;
          setActiveSection(current);
        }
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: .12, rootMargin: '0px 0px -7% 0px' });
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className={isLoading ? 'preloader is-active' : 'preloader is-dismissed'} role="status" aria-live="polite" aria-hidden={!isLoading}>
        <div className="preloader-logo-frame"><div className="preloader-logo" aria-hidden="true" /></div>
        <span className="preloader-kicker">VICKINS TECHNOLOGIES</span>
        <p className="preloader-title">Kelvin Thuo</p>
        <div className="preloader-loader" aria-hidden="true"><span /></div>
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
            <button type="button" className="theme-toggle" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDark(!dark)}><Icon name={dark ? 'sun' : 'moon'} size={16} /><span>{dark ? 'Light' : 'Dark'}</span></button>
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
              <p className="hero-statement">I build software, systems and digital products.</p>
              <div className="hero-actions"><a className="button button-primary" href="#work">View work <Icon name="arrow" size={16} /></a><a className="button button-quiet" href="#contact">Contact me <Icon name="arrow" size={16} /></a></div>
            </div>
            <figure className="hero-visual">
              <div className="portrait-backdrop" aria-hidden="true" />
              <div className="portrait-frame"><Image src="/images/kelvin-portrait-transparent.png" alt="Kelvin Thuo, Founder of Vickins Technologies, software engineer and IT specialist" fill priority sizes="(max-width: 760px) 88vw, 44vw" /></div>
              <figcaption className="portrait-note"><span>FOUNDER</span><i>·</i><span>FULL-STACK</span><i>·</i><span>PRODUCT BUILDER</span></figcaption>
            </figure>
          </div>
          <div className="hero-base container"><span>NAIROBI, KENYA</span><span>INDEPENDENT THINKING. PRACTICAL ENGINEERING.</span></div>
        </section>

        <div className="intro-strip" aria-label="Professional focus"><div className="container intro-strip-inner"><span>VICKINS TECHNOLOGIES</span><i>·</i><span>SOFTWARE</span><i>·</i><span>BUSINESS SYSTEMS</span><i>·</i><span>IT SYSTEMS</span></div></div>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="container about-layout" data-reveal>
            <div className="section-label">01 / ABOUT</div>
            <div className="about-copy"><h2 id="about-title">Founder by perspective.<br /><span>Engineer by practice.</span></h2><p>I build practical technology across software, business systems and IT infrastructure.</p>
              <details className="about-details"><summary>More about me <Icon name="arrow" size={14} /></summary><p>At Vickins Technologies, I lead product development and technical direction, working from requirements and architecture through development and deployment.</p></details>
            </div>
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="section-heading" data-reveal><div className="section-label">02 / SELECTED WORK</div><div><h2 id="work-title">Products · Systems<br />· Digital solutions</h2><p>Built with Vickins Technologies.</p></div></div>
            <div className="project-list">{projects.map((project, index) => <ProjectRow key={project.name} project={project} reverse={index % 2 === 1} />)}</div>
            <div className="other-work" data-reveal><span>MORE WORK</span><div>{otherProjects.map(([name, link], index) => <span key={name}><ExternalLink href={link}>{name}</ExternalLink>{index < otherProjects.length - 1 && <i>·</i>}</span>)}</div></div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise" aria-labelledby="expertise-title">
          <div className="container expertise-layout">
            <div className="section-heading" data-reveal><div className="section-label">03 / EXPERTISE</div><div><h2 id="expertise-title">What I work across</h2><p>Product thinking. Practical engineering.</p></div></div>
            <div className="expertise-list" data-reveal>{expertise.map(([title, areas], index) => <div className="expertise-row" key={title}><span className="expertise-number">0{index + 1}</span><h3>{title}</h3><p>{areas}</p><Icon name="arrow" size={15} /></div>)}</div>
            <div className="tech-marquee" aria-label={`Technology stack: ${technologies.join(', ')}`}><div className="tech-track">{[...technologies, ...technologies].map((technology, index) => <span key={`${technology}-${index}`} aria-hidden={index >= technologies.length}>{technology}<i>·</i></span>)}</div></div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-layout" data-reveal>
            <div><div className="section-label">04 / CONTACT</div><span className="eyebrow contact-eyebrow">HAVE A PRODUCT, SYSTEM OR CHALLENGE?</span><h2 id="contact-title">Let&apos;s build<br /><em>something.</em></h2><p>Good work starts with a conversation.</p><a className="button button-primary" href="mailto:vickins@vickinstechnologies.com">Start a conversation <Icon name="arrow" size={16} /></a></div>
            <div className="contact-details"><a href="mailto:vickins@vickinstechnologies.com"><Icon name="mail" size={16} /><span>vickins@vickinstechnologies.com</span></a><a href="tel:0768476469"><Icon name="phone" size={16} /><span>0768476469</span></a><ExternalLink href="https://github.com/Vickins-Technologies1"><Icon name="github" size={16} /><span>GitHub</span><Icon name="external" size={13} /></ExternalLink><ExternalLink href="https://www.vickinstechnologies.com"><span className="company-contact-mark">V</span><span>Vickins Technologies</span><Icon name="external" size={13} /></ExternalLink></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><Brand /><span>© {new Date().getFullYear()} Kelvin Thuo</span><a href="#top">Back to top <Icon name="arrow" size={13} /></a></div></footer>
    </>
  );
}
