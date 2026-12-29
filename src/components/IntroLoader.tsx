import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolio';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const progress = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => onComplete(),
      });

      // Run across viewport from left to right using the real running sprite/GIF
      tl.fromTo(
        walkerRef.current,
        { x: '-22vw' },
        {
          x: '112vw',
          duration: 2.8,
          ease: 'power1.inOut',
        },
        0
      )
        .to(
          progress,
          {
            value: 100,
            duration: 2.6,
            ease: 'power1.inOut',
            onUpdate: () => setPercent(Math.round(progress.value)),
          },
          0
        )
        .to(
          '.loader-bar',
          {
            scaleX: 1,
            duration: 2.6,
            ease: 'power1.inOut',
          },
          0
        )
        // Smooth curtain exit upward
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-white text-black"
    >
      {/* Top HUD */}
      <div className="flex items-center justify-between px-6 py-5 font-display text-[11px] font-bold uppercase tracking-[0.2em]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff295e]" />
          {PROFILE.shortName}
        </span>
        <button
          type="button"
          onClick={onComplete}
          className="rounded-full border border-black/15 px-3.5 py-1 text-[10px] tracking-[0.18em] transition hover:border-[#ff295e] hover:text-[#ff295e]"
        >
          Skip
        </button>
      </div>

      {/* Running Character Stage */}
      <div className="relative flex flex-1 items-center">
        <div ref={walkerRef} className="relative will-change-transform">
          <img
            src="/assets/runner.gif"
            alt={`${PROFILE.name} running intro`}
            className="h-48 w-auto select-none object-contain mix-blend-multiply [image-rendering:pixelated] sm:h-64"
            draggable={false}
          />
        </div>

        {/* Ground line */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 mt-[86px] h-[1px] bg-black/10 sm:mt-[114px]">
          <div className="loader-bar h-[2px] w-full origin-left scale-x-0 bg-[#ff295e]" />
        </div>
      </div>

      {/* Bottom Progress Counter */}
      <div className="flex items-end justify-between px-6 py-6 font-display uppercase">
        <span className="text-[10px] font-semibold tracking-[0.24em] text-black/50">
          Loading Experience
        </span>
        <span className="text-4xl font-bold tabular-nums tracking-tight sm:text-6xl">
          {String(percent).padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
}
