import { CalendarHeart, ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function CTA({ onBook }) {
  return (
    <section className="relative py-12">
      <div className="container-px">
        <Reveal dir="scale">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-grad-hero px-6 py-16 text-center shadow-lux sm:px-12">
            <div className="absolute inset-0 bg-grid opacity-25" />
            <div className="anim-blob anim-float absolute -right-16 -top-10 h-56 w-56 bg-primary/30 blur-3xl" />
            <div className="anim-blob absolute -bottom-16 -left-10 h-56 w-56 bg-gold-500/25 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
                Ready for the smile you've always wanted?
              </h2>
              <p className="mt-4 text-lg text-white/75">
                Book your complimentary consultation today. No pressure, no judgement — just a plan that's right for you.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <button
                  onClick={onBook}
                  className="btn-shimmer group flex items-center gap-2 rounded-2xl bg-grad-gold px-7 py-4 text-base font-bold text-ink shadow-glow transition hover:scale-[1.03]"
                >
                  <CalendarHeart className="h-5 w-5" /> Book Free Consultation
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
