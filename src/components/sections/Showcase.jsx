import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MoveHorizontal, Quote } from 'lucide-react';
import { transformations } from '@/data/content';
import TextReveal from '../system/TextReveal';

function Comparison({ item }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const move = useCallback((clientX) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  return (
    <div
      ref={ref}
      className="group relative aspect-[16/11] w-full select-none overflow-hidden rounded-3xl border border-white/10"
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      <img src={item.after} alt="After" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute right-4 top-4 rounded-full bg-royal-500/90 px-3 py-1 text-xs font-semibold text-white">AFTER</div>

      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={item.before} alt="Before" className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: 'none' }} draggable={false} />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-900">BEFORE</div>
      </div>

      {/* handle */}
      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white/80" />
        <button
          onMouseDown={() => (dragging.current = true)}
          onTouchStart={() => {}}
          aria-label="Drag to compare"
          className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-xl anim-pulse-ring"
        >
          <MoveHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default function Showcase() {
  const [i, setI] = useState(0);
  const item = transformations[i];
  const go = (d) => setI((p) => (p + d + transformations.length) % transformations.length);

  return (
    <section id="showcase" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="container-px relative">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow">Real Transformations</span>
            <TextReveal text="Drag. Reveal. Believe." className="mt-6 font-display text-4xl font-semibold text-white sm:text-6xl" />
          </div>
          <div className="flex gap-3">
            <button onClick={() => go(-1)} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full glass text-white transition hover:bg-white/10">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full glass text-white transition hover:bg-white/10">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr,0.9fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.name + '-img'}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Comparison item={item} />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={item.name + '-txt'}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4 }}
            >
              <Quote className="h-10 w-10 text-royal-400" />
              <p className="mt-5 font-display text-2xl font-medium leading-snug text-white sm:text-3xl">“{item.story}”</p>
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="text-lg font-semibold text-white">{item.name}</div>
                <div className="text-sm text-royal-300">{item.treatment}</div>
              </div>
              <div className="mt-6 flex gap-2">
                {transformations.map((t, idx) => (
                  <button key={t.name} onClick={() => setI(idx)} aria-label={`Story ${idx + 1}`} className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-8 bg-royal-400' : 'w-3 bg-white/25'}`} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
