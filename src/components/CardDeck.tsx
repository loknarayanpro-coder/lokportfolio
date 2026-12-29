import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Shuffle } from 'lucide-react';
import type { LightboxItem } from './LightboxModal';

interface CardDeckProps {
  items: LightboxItem[];
  onOpenLightbox: (index: number) => void;
  variant?: 'portrait' | 'landscape';
}

export function CardDeck({ items, onOpenLightbox, variant = 'portrait' }: CardDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const isLandscape = variant === 'landscape';

  const count = items.length;
  const safeActive = activeIndex >= count ? 0 : activeIndex;

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);
  const shuffle = () => {
    if (count <= 1) return;
    let pick = safeActive;
    while (pick === safeActive) {
      pick = Math.floor(Math.random() * count);
    }
    setActiveIndex(pick);
  };

  return (
    <div className="mt-10 flex flex-col items-center">
      {/* Stacked / Fanned Card Deck Stage (swipeable on Android/touch) */}
      <div
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (dx > 40) prev();
          else if (dx < -40) next();
        }}
        className={`relative flex w-full touch-pan-y items-center justify-center overflow-hidden ${
          isLandscape ? 'h-[300px] max-w-4xl sm:h-[380px]' : 'h-[350px] max-w-2xl sm:h-[430px]'
        }`}
      >
        {items.map((item, idx) => {
          // Signed shortest circular distance from active card
          let offset = idx - safeActive;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const abs = Math.abs(offset);
          const isActive = offset === 0;
          const visible = abs <= 4;

          if (!visible) return null;

          const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
          const stepX = isMobile ? (isLandscape ? 26 : 30) : isLandscape ? 58 : 48;
          const translateX = offset * stepX;
          const translateY = abs * 10;
          const rotate = offset * (isLandscape ? 4 : 6);
          const scale = 1 - abs * 0.065;
          const opacity = 1 - abs * 0.16;
          const zIndex = 30 - abs;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (isActive) {
                  onOpenLightbox(idx);
                } else {
                  setActiveIndex(idx);
                }
              }}
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className={`group absolute overflow-hidden rounded-2xl border bg-white text-left shadow-2xl transition-all duration-500 ease-out ${
                isLandscape ? 'w-[270px] sm:w-[440px]' : 'w-56 sm:w-72'
              } ${
                isActive
                  ? 'border-[#ff295e] ring-2 ring-[#ff295e]/25 hover:-translate-y-2'
                  : 'border-[var(--border)] hover:-translate-y-3 hover:border-[#ff295e]/60'
              }`}
              aria-label={isActive ? `Open ${item.title}` : `Pick ${item.title}`}
            >
              <div
                className={`w-full overflow-hidden ${
                  isLandscape ? 'aspect-[4/3] bg-white p-2' : 'aspect-[4/5] bg-neutral-100'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                    isLandscape ? 'object-contain' : 'object-cover'
                  }`}
                  draggable={false}
                />
              </div>
              <div className="flex items-center justify-between bg-[var(--bg)] px-4 py-3 text-[var(--fg)]">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em]">
                  {item.title}
                </span>
                {isActive && (
                  <Maximize2 className="h-3.5 w-3.5 text-[#ff295e]" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Deck Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous card"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[#ff295e] hover:text-[#ff295e]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span className="min-w-[72px] text-center font-mono text-xs font-medium tracking-widest text-[var(--muted)]">
          {String(safeActive + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={next}
          aria-label="Next card"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[#ff295e] hover:text-[#ff295e]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={shuffle}
          className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 font-display text-[10px] font-bold uppercase tracking-[0.16em] transition hover:border-[#ff295e] hover:text-[#ff295e]"
        >
          <Shuffle className="h-3.5 w-3.5" />
          Pick Random
        </button>

        <button
          type="button"
          onClick={() => onOpenLightbox(safeActive)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#ff295e] px-4 py-2 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:opacity-90"
        >
          <Maximize2 className="h-3 w-3" />
          Open Full
        </button>
      </div>
    </div>
  );
}
