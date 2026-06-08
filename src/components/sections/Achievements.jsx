import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { BadgeCheck, Trophy, Microscope, Heart } from 'lucide-react';
import { stats, certifications } from '@/data/content';
import Reveal from '../common/Reveal';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const duration = 1600;
    const startAt = performance.now();
    const tick = (now) => {
      const p = Math.min((now - startAt) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}{suffix}
    </span>
  );
}

const icons = [Trophy, Heart, BadgeCheck, Microscope];

export default function Achievements() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="card-hover relative overflow-hidden rounded-2xl border border-border bg-card p-7 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </span>
                  <p className="mt-5 font-display text-4xl font-bold text-gradient sm:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-border bg-secondary/40 px-6 py-6">
            {certifications.map((c) => (
              <span key={c} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <BadgeCheck className="h-5 w-5 text-primary" /> {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
