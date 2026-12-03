'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

// Coffee beans on three depth layers: [left %, top %, size px, rotation deg].
// Far layers are small, blurred and move little; near layers are big and move a lot (2.5D parallax).
const LAYERS: { depth: number; beans: [number, number, number, number][] }[] = [
  { depth: 8, beans: [[6, 14, 16, -20], [24, 30, 12, 80], [47, 6, 12, -60], [66, 12, 14, 50], [93, 22, 16, 25], [58, 90, 14, 10], [83, 52, 12, -35]] },
  { depth: 20, beans: [[13, 68, 26, 35], [74, 74, 28, -40], [86, 34, 24, 15], [33, 88, 22, 120], [3, 40, 20, -75]] },
  { depth: 42, beans: [[2, 82, 46, 70], [91, 66, 52, 60], [79, 6, 38, -25], [17, 4, 34, 140]] },
];

/** Decorative 2.5D scene behind the hero: beans that float and follow the mouse and the scroll at their own depth. */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, mx = 0, my = 0, sy = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
      el.style.setProperty('--sy', String(Math.round(sy)));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };
    const onScroll = () => {
      sy = Math.min(window.scrollY, 1200); // past the hero, nothing to move
      schedule();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="hero-scene" ref={ref} aria-hidden="true">
      <div className="hero-glow" />
      {LAYERS.map((layer, li) => (
        <div key={li} className={`hs-layer hs-l${li}`} style={{ '--d': layer.depth } as CSSProperties}>
          {layer.beans.map(([x, y, size, rot], bi) => (
            <i
              key={bi}
              className="bean"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: Math.round(size * 1.35),
                '--r': `${rot}deg`,
                animationDelay: `${-(bi * 1.7 + li)}s`,
              } as CSSProperties}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
