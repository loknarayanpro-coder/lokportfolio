import { useEffect, useRef } from 'react';
import type { LightboxItem } from './LightboxModal';

interface OrbitGalleryProps {
  items: LightboxItem[];
  onSelect: (index: number) => void;
}

export function OrbitGallery({ items, onSelect }: OrbitGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angleRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const tiltRef = useRef({ x: 0, y: 0 });
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const hoveredIndexRef = useRef<number | null>(null);
  const popRefs = useRef<number[]>(items.map(() => 0));

  useEffect(() => {
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      // Gentle, slow cursor-driven swirl
      targetOffsetRef.current = nx * Math.PI * 0.45;
      targetTiltRef.current = { x: nx * 0.08, y: ny * 0.1 };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const tick = () => {
      if (hoveredIndexRef.current === null) {
        angleRef.current += 0.0011;
      }

      // Smooth slow damping for swirl
      currentOffsetRef.current += (targetOffsetRef.current - currentOffsetRef.current) * 0.03;
      tiltRef.current.x += (targetTiltRef.current.x - tiltRef.current.x) * 0.04;
      tiltRef.current.y += (targetTiltRef.current.y - tiltRef.current.y) * 0.04;

      const count = items.length;
      const rx = Math.min(window.innerWidth * 0.46, 640);
      const ry = Math.min(window.innerHeight * 0.43, 360);

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const baseAngle = (i / count) * Math.PI * 2;
        const a = baseAngle + angleRef.current + currentOffsetRef.current;

        const isHovered = hoveredIndexRef.current === i;
        const targetPop = isHovered ? 1 : 0;
        popRefs.current[i] += (targetPop - popRefs.current[i]) * 0.14;
        const pop = popRefs.current[i];

        const x = Math.cos(a) * rx + tiltRef.current.x * 80;
        const y = Math.sin(a) * ry + tiltRef.current.y * 55;
        const depth = (Math.sin(a) + 1) / 2; // 0 (back) -> 1 (front)

        const baseScale = 0.72 + depth * 0.34;
        const scale = baseScale + pop * 0.48;
        const opacity = 0.45 + depth * 0.55 + pop * (1 - (0.45 + depth * 0.55));
        const rotate = Math.cos(a) * 6 * (1 - pop);
        const zIndex = isHovered ? 50 : Math.round(depth * 18);

        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rotate.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = Math.min(1, opacity).toFixed(2);
        el.style.zIndex = String(zIndex);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [items.length]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      aria-label="Orbiting design works gallery"
    >
      {items.map((item, idx) => (
        <button
          key={item.id}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          type="button"
          onClick={() => onSelect(idx)}
          onMouseEnter={() => {
            hoveredIndexRef.current = idx;
          }}
          onMouseLeave={() => {
            hoveredIndexRef.current = null;
          }}
          className="pointer-events-auto absolute top-1/2 left-1/2 w-28 overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-xl transition-shadow duration-300 hover:border-[#ff295e] hover:shadow-2xl lg:w-36"
          style={{ willChange: 'transform, opacity' }}
        >
          <img
            src={item.src}
            alt={item.title}
            className="aspect-[4/5] w-full object-cover"
            draggable={false}
          />
        </button>
      ))}
    </div>
  );
}
