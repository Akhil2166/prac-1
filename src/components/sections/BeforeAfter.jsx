import { useState, useRef, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { beforeAfter } from '@/data/content';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const update = useCallback((clientX) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  const item = beforeAfter[0];

  return (
    <section id="gallery" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          tag="Real Results"
          title="Smile transformations that"
          highlight="speak for themselves"
          subtitle="Drag the slider to reveal the before & after. Every smile is real, every result is ours."
        />

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div
            ref={ref}
            className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[2rem] shadow-lux ring-1 ring-border"
            onMouseMove={(e) => dragging.current && update(e.clientX)}
            onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchMove={(e) => update(e.touches[0].clientX)}
          >
            <img src={item.after} alt="After treatment" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
            <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">AFTER</span>

            <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <img
                src={item.before}
                alt="Before treatment"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ width: ref.current ? ref.current.offsetWidth : '100%', maxWidth: 'none' }}
                draggable={false}
              />
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-white">BEFORE</span>
            </div>

            {/* handle */}
            <div className="absolute inset-y-0 z-10 flex items-center" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
              <div className="h-full w-1 bg-white shadow-lg" />
              <button
                aria-label="Drag to compare"
                onMouseDown={() => (dragging.current = true)}
                onTouchStart={() => (dragging.current = true)}
                className="anim-pulse-ring absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-primary shadow-lux"
              >
                <MoveHorizontal className="h-5 w-5" />
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
            {item.label} · completed in 2 visits
          </p>
        </Reveal>
      </div>
    </section>
  );
}
