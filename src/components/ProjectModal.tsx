import { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import gsap from 'gsap';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.92, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }
      );
    }

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-7 text-[var(--fg)] shadow-2xl sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project popup"
          className="absolute top-5 right-5 rounded-full border border-[var(--border)] p-2 text-[var(--muted)] transition hover:border-[#ff295e] hover:text-[#ff295e]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
          <span className="text-[#ff295e]">PROJECT {project.number}</span>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] text-[var(--muted)]">
            {project.category}
          </span>
        </div>

        <h3 className="font-display mt-4 pr-10 text-2xl font-bold uppercase tracking-[0.03em] sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#ff295e]">
          {project.tagline}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[11px] uppercase"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff295e] px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-white transition hover:opacity-90"
            >
              Open Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-[#ff295e] hover:text-[#ff295e]"
          >
            View Source Code
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
