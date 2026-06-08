import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Star, ShieldCheck, PlayCircle, ArrowRight, Sparkles } from 'lucide-react';
import { CLINIC, scrollToId } from '@/lib/utils';
import { stats } from '@/data/content';

function Particles() {
  const dots = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 4 + (i % 5) * 3;
        const left = (i * 53) % 100;
        const top = (i * 37) % 100;
        const dur = 9 + (i % 6) * 2;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white/30"
            style={{ width: size, height: size, left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -40, 0], opacity: [0.15, 0.6, 0.15] }}
            transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
          />
        );
      })}
    </div>
  );
}

export default function Hero({ onBook }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-grad-hero pt-28">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <Particles />
      {/* glow blobs */}
      <div className="anim-blob anim-float absolute -right-24 top-24 h-80 w-80 bg-primary/30 blur-3xl" />
      <div className="anim-blob absolute -left-24 bottom-0 h-72 w-72 bg-gold-500/20 blur-3xl" />

      <motion.div style={{ y: yText, opacity }} className="container-px relative z-10 grid items-center gap-12 pb-20 pt-10 lg:grid-cols-2 lg:pt-16">
        {/* Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-white"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
              ))}
            </span>
            Rated 4.9 by 2,400+ patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Your Smile,
            <br />
            <span className="text-gold anim-gradient bg-grad-gold bg-clip-text">Perfected.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
          >
            {CLINIC.tagline}. Experience award-winning, pain-free dentistry in a spa-like
            sanctuary — powered by AI diagnostics and a team obsessed with detail.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onBook}
              className="btn-shimmer group flex items-center gap-2 rounded-2xl bg-grad-gold px-7 py-4 text-base font-bold text-ink shadow-glow transition hover:scale-[1.03]"
            >
              Book Free Consultation
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToId('gallery')}
              className="flex items-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              <PlayCircle className="h-5 w-5" /> See Smile Stories
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex items-center gap-5 text-sm text-white/70"
          >
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Painless Promise</span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-gold-400" /> 0% Financing</span>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div style={{ y: yImg }} className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto max-w-md"
          >
            <div className="anim-spin-slow absolute -inset-6 rounded-full border border-dashed border-white/15" />
            <img
              src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=900&q=80"
              alt="Smiling dental patient"
              loading="eager"
              className="relative z-10 aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lux ring-1 ring-white/20"
            />

            {/* floating stat cards */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="glass absolute -left-6 top-10 z-20 rounded-2xl p-4 shadow-lux"
            >
              <p className="text-2xl font-bold text-primary">24k+</p>
              <p className="text-xs font-medium text-foreground/70">Smiles transformed</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity }}
              className="glass absolute -right-4 bottom-12 z-20 flex items-center gap-3 rounded-2xl p-4 shadow-lux"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-grad-brand text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Pain-Free</p>
                <p className="text-xs text-foreground/70">Sedation options</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* hero stats strip */}
      <div className="container-px relative z-10 pb-12">
        <div className="glass-dark grid grid-cols-2 gap-4 rounded-2xl p-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                {s.value}{s.suffix}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* wave divider */}
      <div className="absolute bottom-0 left-0 right-0 leading-[0]">
        <svg viewBox="0 0 1440 120" className="h-[60px] w-full sm:h-[90px]" preserveAspectRatio="none">
          <path fill="hsl(var(--background))" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L0,120Z" />
        </svg>
      </div>
    </section>
  );
}
