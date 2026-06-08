import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/data/content';
import SectionHeading from '../common/SectionHeading';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((n) => {
    setDir(n > i ? 1 : -1);
    setI((n + testimonials.length) % testimonials.length);
  }, [i]);

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setI((v) => (v + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[i];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-grad-hero py-24">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container-px relative">
        <SectionHeading
          tag="Patient Love"
          title="Loved by thousands of"
          highlight="happy smiles"
          subtitle="Don't take our word for it. Here's what real patients say about their Lumina experience."
          light
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.45 }}
              className="glass-dark rounded-[2rem] p-8 text-center shadow-lux sm:p-12"
            >
              <Quote className="mx-auto h-10 w-10 text-gold-400" />
              <div className="mt-4 flex justify-center">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-5 w-5 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="mt-6 font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                “{t.quote}”
              </p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <img src={t.img} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-white/30" />
                <div className="text-left">
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-sm text-white/70">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button onClick={() => go(i - 1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  onClick={() => go(k)}
                  aria-label={`Go to testimonial ${k + 1}`}
                  className={`h-2.5 rounded-full transition-all ${k === i ? 'w-7 bg-gold-400' : 'w-2.5 bg-white/30'}`}
                />
              ))}
            </div>
            <button onClick={() => go(i + 1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
