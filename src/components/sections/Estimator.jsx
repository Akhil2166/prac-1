import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { estimatorTreatments } from '@/data/content';
import TextReveal from '../system/TextReveal';

export default function Estimator({ onBook }) {
  const [sel, setSel] = useState(() => new Set([1]));
  const [months, setMonths] = useState(12);

  const toggle = (i) => {
    setSel((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const total = useMemo(
    () => [...sel].reduce((sum, i) => sum + estimatorTreatments[i].price, 0),
    [sel]
  );
  const monthly = total > 0 ? Math.ceil(total / months) : 0;

  return (
    <section id="estimator" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="mb-14 max-w-2xl">
          <span className="eyebrow">Transparent Pricing</span>
          <TextReveal text="Estimate your investment in seconds" className="mt-6 font-display text-4xl font-semibold text-white sm:text-5xl" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {estimatorTreatments.map((t, i) => {
              const on = sel.has(i);
              return (
                <button
                  key={t.name}
                  onClick={() => toggle(i)}
                  className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${on ? 'border-royal-500/50 bg-royal-500/10' : 'border-white/10 hover:border-white/20'}`}
                >
                  <span>
                    <span className="block font-medium text-white">{t.name}</span>
                    <span className="text-sm text-white/50">from ${t.price.toLocaleString()}</span>
                  </span>
                  <span className={`grid h-6 w-6 place-items-center rounded-full border transition ${on ? 'border-royal-400 bg-royal-500 text-white' : 'border-white/25 text-transparent'}`}>
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong flex flex-col rounded-3xl p-7"
          >
            <div className="text-sm uppercase tracking-wider text-white/50">Estimated total</div>
            <div className="mt-2 font-display text-5xl font-semibold text-grad">${total.toLocaleString()}</div>

            <div className="mt-8">
              <div className="flex items-center justify-between text-sm text-white/70">
                <span>Spread over</span>
                <span className="font-semibold text-white">{months} months</span>
              </div>
              <input
                type="range" min="3" max="24" step="3" value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="mt-3 w-full accent-royal-500"
              />
              <div className="mt-4 flex items-end justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <div>
                  <div className="text-sm text-white/55">From</div>
                  <div className="font-display text-3xl font-semibold text-white">${monthly.toLocaleString()}<span className="text-base text-white/50">/mo</span></div>
                </div>
                <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">0% APR</div>
              </div>
            </div>

            <button onClick={onBook} className="btn-primary group mt-7 w-full">
              Reserve this plan
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <p className="mt-3 text-center text-xs text-white/40">Indicative only · final quote after consultation</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
