import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  id: string;
  title: string;
  src: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function LightboxModal({ items, index, onClose, onChangeIndex }: LightboxModalProps) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [index, items.length, onClose, onChangeIndex]);

  if (index === null || !items[index]) return null;
  const current = items[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-5 right-5 rounded-full border border-white/15 bg-zinc-900/80 p-2.5 text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((index - 1 + items.length) % items.length);
        }}
        aria-label="Previous item"
        className="absolute left-4 rounded-full border border-white/15 bg-zinc-900/80 p-2.5 text-zinc-200 transition hover:bg-zinc-800 hover:text-white md:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        className="flex max-h-[88vh] max-w-5xl flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.title}
          className="max-h-[78vh] w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
        />
        <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
          <span className="text-zinc-100">{current.title}</span>
          <span>•</span>
          <span>
            {index + 1} / {items.length}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((index + 1) % items.length);
        }}
        aria-label="Next item"
        className="absolute right-4 rounded-full border border-white/15 bg-zinc-900/80 p-2.5 text-zinc-200 transition hover:bg-zinc-800 hover:text-white md:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
