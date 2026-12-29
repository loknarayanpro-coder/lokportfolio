import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Moon, Sun } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CERTIFICATES,
  DESIGN_WORKS,
  GITHUB_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TIMELINE,
  type Project,
} from './data/portfolio';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { IntroLoader } from './components/IntroLoader';
import { ProjectModal } from './components/ProjectModal';
import { OrbitGallery } from './components/OrbitGallery';
import { CardDeck } from './components/CardDeck';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_CATEGORIES = ['All', 'Web App', '3D & Interactive', 'E-Commerce', 'AI & Tools'] as const;

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [dark, setDark] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof PROJECT_CATEGORIES)[number]>('All');
  const [archiveTab, setArchiveTab] = useState<'designs' | 'certs'>('designs');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const hoverCardRef = useRef<HTMLDivElement>(null);
  const hoverToX = useRef<gsap.QuickToFunc | null>(null);
  const hoverToY = useRef<gsap.QuickToFunc | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('is-dark', dark);
  }, [dark]);

  useEffect(() => {
    if (!hoverCardRef.current) return;
    hoverToX.current = gsap.quickTo(hoverCardRef.current, 'x', { duration: 0.35, ease: 'power3.out' });
    hoverToY.current = gsap.quickTo(hoverCardRef.current, 'y', { duration: 0.35, ease: 'power3.out' });
  }, []);

  useEffect(() => {
    if (!hoverCardRef.current) return;
    if (hoveredProject) {
      gsap.to(hoverCardRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.25,
        ease: 'back.out(1.6)',
      });
    } else {
      gsap.to(hoverCardRef.current, {
        scale: 0.85,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
    }
  }, [hoveredProject]);

  const handleWorkMouseMove = (e: React.MouseEvent) => {
    hoverToX.current?.(e.clientX + 24);
    hoverToY.current?.(e.clientY - 24);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top scroll progress bar
      gsap.to('.gsap-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });

      // Hero entrance stagger (clean, professional editorial reveal)
      gsap.from('.gsap-hero', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Split-character mask reveal on the hero name
      gsap.from('.gsap-char', {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.032,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      // Subtle letter-spacing settle on role tagline
      gsap.fromTo(
        '.gsap-role',
        { letterSpacing: '0.36em', opacity: 0 },
        {
          letterSpacing: '0.2em',
          opacity: 1,
          duration: 1.0,
          delay: 0.35,
          ease: 'power3.out',
          clearProps: 'opacity',
        }
      );

      // Hero mouse-follow depth parallax
      const avatarEl = document.querySelector<HTMLElement>('.gsap-avatar-tilt');
      const cards = gsap.utils.toArray<HTMLElement>('.gsap-float-card');
      const heroEl = document.querySelector<HTMLElement>('#top');

      const avatarX = avatarEl ? gsap.quickTo(avatarEl, 'x', { duration: 0.6, ease: 'power3' }) : null;
      const avatarY = avatarEl ? gsap.quickTo(avatarEl, 'y', { duration: 0.6, ease: 'power3' }) : null;
      const cardTos = cards.map((card) => ({
        x: gsap.quickTo(card, 'x', { duration: 0.8, ease: 'power3' }),
        y: gsap.quickTo(card, 'y', { duration: 0.8, ease: 'power3' }),
      }));

      const handleMouseMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        avatarX?.(nx * 14);
        avatarY?.(ny * 10);
        cardTos.forEach((to, i) => {
          const depth = (i % 2 === 0 ? 1 : -1) * (20 + i * 8);
          to.x(nx * depth);
          to.y(ny * depth * 0.65);
        });
      };

      heroEl?.addEventListener('mousemove', handleMouseMove);

      // Infinite horizontal marquee ticker
      gsap.to('.gsap-marquee-track', {
        xPercent: -50,
        duration: 24,
        ease: 'none',
        repeat: -1,
      });

      // Scroll-driven parallax on floating design cards
      cards.forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -95 : 80,
          rotation: i % 2 === 0 ? 5 : -5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });

      // Section scroll reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Staggered item reveals inside lists & grids
      gsap.utils.toArray<HTMLElement>('.gsap-stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.gsap-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            once: true,
          },
        });
      });

      return () => {
        heroEl?.removeEventListener('mousemove', handleMouseMove);
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const filteredProjects: Project[] =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const activeArchive = archiveTab === 'designs' ? DESIGN_WORKS : CERTIFICATES;

  const openLightbox = (items: LightboxItem[], idx: number) => {
    setLightboxItems(items);
    setLightboxIndex(idx);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {showIntro && <IntroLoader onComplete={() => setShowIntro(false)} />}

      {/* Top GSAP Scroll Progress Bar */}
      <div className="gsap-progress fixed top-0 left-0 z-50 h-[2px] w-full origin-left scale-x-0 bg-[#ff295e]" />

      {/* Fixed 6G-Style Minimal Chrome */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-7 md:py-5">
        <a
          href="#top"
          className="pointer-events-auto glass-pill inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] transition hover:text-[#ff295e]"
        >
          <img
            src="/favicon.svg"
            alt="LN Logo"
            className="h-6 w-6 rounded-full"
          />
          <span>{PROFILE.shortName}</span>
        </a>

        <nav className="pointer-events-auto glass-pill hidden items-center gap-5 rounded-full px-5 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.16em] md:flex">
          <a href="#work" className="transition hover:text-[#ff295e]">Work</a>
          <a href="#archive" className="transition hover:text-[#ff295e]">Archive</a>
          <a href="#info" className="transition hover:text-[#ff295e]">Info</a>
          <a href="#contact" className="transition hover:text-[#ff295e]">Contact</a>
        </nav>

        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          aria-label="Toggle color theme"
          className="pointer-events-auto glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.14em] transition hover:text-[#ff295e]"
        >
          {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          <span>{dark ? 'Light' : 'Dark'}</span>
        </button>
      </header>

      <main id="top">
        {/* HERO — Floating Pixel Avatar Surrounded by Visuals */}
        <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16">
          {/* Swirling Orbital Gallery of All Design Works */}
          <OrbitGallery
            items={DESIGN_WORKS}
            onSelect={(idx) => openLightbox(DESIGN_WORKS, idx)}
          />

          {/* Centerpiece Avatar */}
          <div className="relative z-30 flex flex-col items-center text-center">
            <p className="gsap-hero font-display text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
              Chennai, India • {PROFILE.publicRepos} Repos • {PROFILE.certificateCount} Certs
            </p>

            <div className="gsap-hero gsap-avatar-tilt animate-float-avatar my-5 flex h-64 w-48 items-end justify-center sm:h-80 sm:w-60">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-full w-full object-contain [image-rendering:pixelated]"
              />
            </div>

            <h1
              aria-label={PROFILE.name}
              className="font-display overflow-hidden text-4xl font-bold uppercase leading-[0.95] tracking-[0.04em] sm:text-6xl md:text-7xl"
            >
              {PROFILE.name.split('').map((ch, i) => (
                <span
                  key={`${ch}-${i}`}
                  className="gsap-char inline-block"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </h1>
            <p className="gsap-role mt-3 max-w-md font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#ff295e] sm:text-sm">
              {PROFILE.role}
            </p>

            <div className="gsap-hero mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#work"
                className="rounded-full bg-[var(--fg)] px-6 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bg)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff295e] hover:text-white hover:shadow-lg hover:shadow-[#ff295e]/25"
              >
                Explore Work
              </a>
              <a
                href="#archive"
                className="rounded-full border border-[var(--border)] bg-[var(--bg)]/85 px-6 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff295e] hover:text-[#ff295e]"
              >
                View Archive ({DESIGN_WORKS.length + CERTIFICATES.length})
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                download="M_Lok_Narayan_Resume.pdf"
                className="rounded-full border border-[var(--border)] bg-[var(--bg)]/85 px-6 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff295e] hover:text-[#ff295e]"
              >
                Resume ↓
              </a>
            </div>
          </div>

          {/* Bottom HUD Labels */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-between px-6 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] md:px-7">
            <span>{PROFILE.availability}</span>
            <span>Scroll ↓</span>
          </div>
        </section>

        {/* Infinite GSAP Marquee Ticker */}
        <div className="overflow-hidden border-y border-[var(--border)] bg-[var(--fg)] py-3 text-[var(--bg)]">
          <div className="gsap-marquee-track flex w-max gap-10 font-display text-xs font-bold uppercase tracking-[0.22em]">
            {[...Array(2)].map((_, copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-10">
                <span>AI Product Builder</span>
                <span className="text-[#ff295e]">✦</span>
                <span>Full-Stack Developer</span>
                <span className="text-[#ff295e]">✦</span>
                <span>React &amp; Next.js</span>
                <span className="text-[#ff295e]">✦</span>
                <span>3D &amp; Interactive Web</span>
                <span className="text-[#ff295e]">✦</span>
                <span>Chennai, India</span>
                <span className="text-[#ff295e]">✦</span>
                <span>{PROFILE.publicRepos} GitHub Repos</span>
                <span className="text-[#ff295e]">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* WORK — Clean Editorial Index */}
        <section id="work" className="gsap-reveal mx-auto max-w-6xl border-t border-[var(--border)] px-6 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff295e]">
                01 / Selected Builds
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
                Work Index
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] transition ${
                    selectedCategory === category
                      ? 'bg-[#ff295e] text-white'
                      : 'border border-[var(--border)] text-[var(--muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div
            className="gsap-stagger-group mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]"
            onMouseMove={handleWorkMouseMove}
            onMouseLeave={() => setHoveredProject(null)}
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProject(project)}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="gsap-item group grid cursor-pointer grid-cols-1 items-center gap-4 py-6 transition-all duration-300 hover:bg-[#ff295e]/[0.04] hover:px-3 md:grid-cols-12"
              >
                <div className="font-mono text-xs text-[var(--muted)] md:col-span-1">
                  {project.number}
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.03em] transition group-hover:text-[#ff295e]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    {project.tagline}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 md:col-span-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[var(--muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div
                  className="flex items-center gap-4 md:col-span-2 md:justify-end"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#ff295e] hover:underline"
                    >
                      Live
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--fg)]"
                  >
                    Code
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub Highlights */}
          <div className="mt-14">
            <div className="flex items-center justify-between">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
                AI &amp; Automation Repositories ({PROFILE.publicRepos} Total on GitHub)
              </p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff295e] hover:underline"
              >
                github.com/{PROFILE.githubHandle} ↗
              </a>
            </div>
            <div className="gsap-stagger-group mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GITHUB_HIGHLIGHTS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="gsap-item group rounded-xl border border-[var(--border)] p-4 transition hover:border-[#ff295e]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-[#ff295e]">
                      {repo.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)] transition group-hover:text-[#ff295e]" />
                  </div>
                  <div className="font-display mt-2 text-sm font-bold uppercase tracking-[0.04em]">
                    {repo.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    {repo.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ARCHIVE — Visual Grid for Designs (9) & Certificates (15) */}
        <section id="archive" className="gsap-reveal mx-auto max-w-6xl border-t border-[var(--border)] px-6 py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff295e]">
                02 / Visual Vault
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
                Archive
              </h2>
            </div>

            <div className="glass-pill inline-flex rounded-full p-1">
              <button
                type="button"
                onClick={() => setArchiveTab('designs')}
                className={`rounded-full px-4 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] transition ${
                  archiveTab === 'designs'
                    ? 'bg-[#ff295e] text-white'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                Design Works ({DESIGN_WORKS.length})
              </button>
              <button
                type="button"
                onClick={() => setArchiveTab('certs')}
                className={`rounded-full px-4 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] transition ${
                  archiveTab === 'certs'
                    ? 'bg-[#ff295e] text-white'
                    : 'text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                Certificates ({CERTIFICATES.length})
              </button>
            </div>
          </div>

          <CardDeck
            key={archiveTab}
            items={activeArchive}
            variant={archiveTab === 'certs' ? 'landscape' : 'portrait'}
            onOpenLightbox={(idx) => openLightbox(activeArchive, idx)}
          />
        </section>

        {/* INFO — Bio, Skills & Timeline */}
        <section id="info" className="gsap-reveal mx-auto max-w-6xl border-t border-[var(--border)] px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff295e]">
                03 / About
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold uppercase tracking-[0.04em] sm:text-5xl">
                Info
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {PROFILE.bio}
              </p>
              <dl className="mt-8 space-y-3 border-t border-[var(--border)] pt-6 text-xs uppercase tracking-[0.12em]">
                <div className="flex justify-between">
                  <dt className="text-[var(--muted)]">Location</dt>
                  <dd className="font-display font-bold">{PROFILE.location}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--muted)]">Degree</dt>
                  <dd className="font-display font-bold">B.Tech CSE</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--muted)]">Status</dt>
                  <dd className="font-display font-bold text-[#ff295e]">Open for Work</dd>
                </div>
              </dl>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="rounded-xl border border-[var(--border)] p-5">
                  <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#ff295e]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-xs">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="flex items-center justify-between">
                        <span className="font-medium uppercase tracking-wide">{skill.name}</span>
                        <span className="font-mono text-[var(--muted)]">{skill.level}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {TIMELINE.map((item) => (
              <div key={item.year} className="rounded-xl border border-[var(--border)] p-6">
                <div className="flex items-center justify-between font-display text-[11px] font-bold uppercase tracking-[0.16em]">
                  <span className="text-[#ff295e]">{item.year}</span>
                  <span className="text-[var(--muted)]">{item.phase}</span>
                </div>
                <h3 className="font-display mt-3 text-lg font-bold uppercase tracking-[0.03em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="gsap-reveal mx-auto max-w-6xl border-t border-[var(--border)] px-6 py-24">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ff295e]">
            04 / Contact
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold uppercase leading-[0.95] tracking-[0.03em] sm:text-6xl md:text-7xl">
            Let&apos;s build
            <br />
            something bold.
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-full bg-[var(--fg)] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.16em] text-[var(--bg)] transition hover:bg-[#ff295e] hover:text-white"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.16em] transition hover:border-[#ff295e] hover:text-[#ff295e]"
            >
              WhatsApp {PROFILE.phone}
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="M_Lok_Narayan_Resume.pdf"
              className="rounded-full border border-[var(--border)] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.16em] transition hover:border-[#ff295e] hover:text-[#ff295e]"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
            <div className="flex flex-wrap gap-6">
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#ff295e]">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-[#ff295e]">
                LinkedIn ↗
              </a>
              <a href={PROFILE.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-[#ff295e]">
                Instagram ↗
              </a>
            </div>
            <span>© 2026 {PROFILE.name}</span>
          </div>
        </section>
      </main>

      {/* Cursor-Following Hover Popup Card */}
      <div
        ref={hoverCardRef}
        className="pointer-events-none fixed top-0 left-0 z-50 hidden w-72 origin-top-left scale-85 rounded-2xl border border-[#ff295e]/40 bg-[var(--bg)]/95 p-5 opacity-0 shadow-2xl backdrop-blur-xl md:block"
      >
        {hoveredProject && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
              <span className="text-[#ff295e]">PROJECT {hoveredProject.number}</span>
              <span className="text-[var(--muted)]">{hoveredProject.category}</span>
            </div>
            <div className="font-display mt-2 text-base font-bold uppercase tracking-[0.03em]">
              {hoveredProject.title}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
              {hoveredProject.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {hoveredProject.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--border)] px-2 py-0.5 font-mono text-[9px] uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff295e]">
              Click to open details ↗
            </div>
          </>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <LightboxModal
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}

export default App;
