import { useState, useMemo } from 'react';
import { Calculator, Check, CreditCard } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';

const treatments = [
  { name: 'Teeth Whitening', price: 199 },
  { name: 'Porcelain Veneer (per tooth)', price: 480 },
  { name: 'Dental Implant', price: 1450 },
  { name: 'Invisible Aligners', price: 2200 },
  { name: 'Crown / Bridge', price: 850 },
  { name: 'Root Canal', price: 650 },
];

export default function CostEstimator({ onBook }) {
  const [selected, setSelected] = useState({ 'Teeth Whitening': true });
  const [months, setMonths] = useState(12);

  const total = useMemo(
    () => treatments.filter((t) => selected[t.name]).reduce((sum, t) => sum + t.price, 0),
    [selected]
  );
  const monthly = months > 0 ? Math.ceil(total / months) : total;

  const toggle = (name) => setSelected((s) => ({ ...s, [name]: !s[name] }));

  return (
    <section id="estimator" className="relative bg-secondary/30 py-24">
      <div className="container-px">
        <SectionHeading
          tag="Transparent Pricing"
          title="Instant treatment"
          highlight="cost estimator"
          subtitle="No surprises, ever. Build your plan, see an estimate, and split it into 0% monthly payments."
        />

        <Reveal className="mx-auto mt-12 max-w-4xl">
          <div className="grid gap-6 rounded-[2rem] border border-border bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-2">
            {/* selector */}
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">
                <Calculator className="h-4 w-4" /> Select treatments
              </p>
              <div className="mt-4 space-y-2.5">
                {treatments.map((t) => {
                  const on = !!selected[t.name];
                  return (
                    <button
                      key={t.name}
                      onClick={() => toggle(t.name)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                        on ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`grid h-5 w-5 place-items-center rounded-md border ${on ? 'border-primary bg-primary text-white' : 'border-border'}`}>
                          {on && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span className="text-sm font-semibold">{t.name}</span>
                      </span>
                      <span className="text-sm font-bold text-muted-foreground">${t.price.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* result */}
            <div className="flex flex-col rounded-2xl bg-grad-hero p-7 text-white">
              <p className="text-sm font-medium text-white/70">Estimated total</p>
              <p className="font-display text-5xl font-bold">${total.toLocaleString()}</p>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-white/80"><CreditCard className="h-4 w-4" /> Spread over</span>
                  <span className="font-bold">{months} months</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="24"
                  step="3"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="mt-3 w-full accent-gold-500"
                />
                <div className="mt-4 rounded-xl bg-white/10 p-4">
                  <p className="text-sm text-white/70">0% APR · approx.</p>
                  <p className="font-display text-3xl font-bold text-gold-400">${monthly.toLocaleString()}<span className="text-base font-medium text-white/70">/mo</span></p>
                </div>
              </div>

              <button
                onClick={onBook}
                className="btn-shimmer mt-auto rounded-xl bg-grad-gold px-5 py-3.5 text-sm font-bold text-ink transition hover:scale-[1.02]"
              >
                Reserve this plan
              </button>
              <p className="mt-3 text-center text-[11px] text-white/50">Estimate only · final quote confirmed at consultation.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
