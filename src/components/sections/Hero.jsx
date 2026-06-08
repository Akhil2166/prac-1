import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Play, Sparkles, ShieldCheck, Star } from 'lucide-react';
import { heroStats } from '@/data/content';
import { scrollToId } from '@/lib/utils';
import Magnetic from '../system/Magnetic';
import Counter from '../system/Counter';
import TextReveal from '../system/TextReveal';

const VIDEO = 'https://assets.mixkit.co/videos/preview/mixkit-white-and-blue-abstract-background-1635-large.mp4';
const POSTER = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80';

function Particles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 26 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-royal-300/40"
          style={{
            width: 1 + (i % 3),
            height: 1 + (i % 3),
            left: `${(i * 37) % 100}%`,
            bottom: `-${(i % 5) * 10}px`,
            animation: `drift ${14 + (i % 8)}s linear ${i * 0.4}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero({ onBook, onChat }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* video / visual layer */}
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-40"
          autoPlay
          muted
          loop
          playsInline
          poster={POSTER}
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 mesh-bg anim-mesh" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/60 to-ink-900" />
        <div className="absolute inset-0 grid-lines opacity-40" />
      </motion.div>
      <Particles />

      <motion.div style={{ opacity }} className="container-px relative z-10 pt-28">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="eyebrow"
          >
            <Sparkles className="h-3.5 w-3.5" /> Luxury Dental, Reimagined
          </motion.div>

          <TextReveal
            as="h1"
            text="Transforming Smiles"
            delay={0.3}
            className="mt-7 font-display text-[13vw] font-semibold leading-[0.95] text-white sm:text-7xl lg:text-8xl"
          />
          <TextReveal
            as="h1"
            text="Into Confidence"
            delay={0.5}
            className="font-display text-[13vw] font-semibold leading-[0.95] text-grad sm:text-7xl lg:text-8xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/65"
          >
            A cinematic standard of dental care — where AI precision, digital artistry and spa-grade comfort converge to craft a smile that’s unmistakably yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button onClick={onBook} className="btn-primary group">
                Begin Your Transformation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button onClick={onChat} className="btn-ghost group">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10"><Play className="h-3 w-3 fill-current" /></span>
                Meet your AI concierge
              </button>
            </Magnetic>
          </motion.div>

          {/* trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/55"
          >
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-royal-300" /> Pain-free guarantee</span>
            <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-royal-300 text-royal-300" /> 4.9 from 2,400+ reviews</span>
            <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-royal-300" /> Same-day smile design</span>
          </motion.div>
        </div>

        {/* floating stat cards */}
        <div className="mt-16 grid max-w-3xl grid-cols-3 gap-4">
          {heroStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + i * 0.12, duration: 0.7 }}
              className="glass rounded-2xl p-5"
            >
              <div className="font-display text-3xl font-semibold text-white sm:text-4xl">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-white/50">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollToId('marquee')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-12 w-px bg-gradient-to-b from-royal-300 to-transparent" />
      </motion.button>
    </section>
  );
}
