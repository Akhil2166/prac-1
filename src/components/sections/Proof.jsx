import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { proofStats, testimonials, certifications } from '@/data/content';
import Counter from '../system/Counter';
import TextReveal from '../system/TextReveal';

export default function Proof() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);
  const item = testimonials[t];

  return (
    <section id="proof" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="mb-16 max-w-3xl">
          <span className="eyebrow">The Proof</span>
          <TextReveal text="Numbers whisper. Smiles roar." className="mt-6 font-display text-4xl font-semibold text-white sm:text-6xl" />
        </div>

        {/* big stats */}
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {proofStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-ink-900 p-8"
            >
              <div className="font-display text-5xl font-semibold text-grad sm:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 font-medium text-white">{s.label}</div>
              <div className="text-sm text-white/45">{s.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* testimonial */}
        <div className="mt-10 grid gap-8 rounded-3xl border border-white/10 p-8 sm:p-14 lg:grid-cols-[1.6fr,1fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-5 w-5 fill-royal-400 text-royal-400" />
                ))}
              </div>
              <p className="mt-6 font-display text-2xl font-medium leading-snug text-white sm:text-3xl">“{item.quote}”</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={item.img} alt={item.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                <div>
                  <div className="font-semibold text-white">{item.name}</div>
                  <div className="text-sm text-royal-300">{item.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col justify-between gap-6 border-white/10 lg:border-l lg:pl-10">
            <div>
              <div className="text-sm uppercase tracking-wider text-white/45">Trusted &amp; certified</div>
              <ul className="mt-4 space-y-3">
                {certifications.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-royal-400" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-2">
              {testimonials.map((tt, idx) => (
                <button key={tt.name} onClick={() => setT(idx)} aria-label={`Review ${idx + 1}`} className={`h-1.5 rounded-full transition-all ${idx === t ? 'w-8 bg-royal-400' : 'w-3 bg-white/25'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
