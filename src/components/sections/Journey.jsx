import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { journey } from '@/data/content';
import TextReveal from '../system/TextReveal';

function StickyMedia({ active }) {
  const step = journey[active];
  return (
    <div className="sticky top-0 hidden h-screen items-center lg:flex">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10">
        <AnimatePresence mode="wait">
          <motion.img
            key={step.img}
            src={step.img}
            alt={step.title}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-ink-900/30" />

        {/* giant step number */}
        <AnimatePresence mode="wait">
          <motion.span
            key={step.num}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="absolute left-8 top-6 font-display text-[8rem] font-bold leading-none text-white/10"
          >
            {step.num}
          </motion.span>
        </AnimatePresence>

        {/* progress dots */}
        <div className="absolute bottom-8 left-8 flex gap-2">
          {journey.map((s, i) => (
            <span key={s.num} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-royal-400' : 'w-1.5 bg-white/30'}`} />
          ))}
        </div>
        <div className="absolute bottom-7 right-8 text-sm text-white/60">{active + 1} / {journey.length}</div>
      </div>
    </div>
  );
}

export default function Journey() {
  const [active, setActive] = useState(0);

  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="mb-16 max-w-3xl">
          <span className="eyebrow">The Experience</span>
          <TextReveal
            text="Six chapters to a smile you’ll never stop wearing"
            className="mt-6 font-display text-4xl font-semibold leading-tight text-white sm:text-6xl"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <StickyMedia active={active} />

          <div>
            {journey.map((step, i) => (
              <motion.div
                key={step.num}
                onViewportEnter={() => setActive(i)}
                viewport={{ amount: 0.6, margin: '-20% 0px -20% 0px' }}
                className="flex min-h-[70vh] flex-col justify-center py-10 lg:min-h-screen"
              >
                {/* mobile image */}
                <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 lg:hidden">
                  <img src={step.img} alt={step.title} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                </div>

                <motion.div
                  initial={{ opacity: 0.3, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ amount: 0.6 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.3em] text-royal-400">{step.kicker} · {step.num}</span>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-white sm:text-5xl">{step.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-white/60">{step.body}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
