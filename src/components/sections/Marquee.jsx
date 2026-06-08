import { useRef } from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring, useMotionValue, useAnimationFrame } from 'framer-motion';

const words = ['Veneers', 'Implants', 'Aligners', 'Whitening', 'Smile Design', 'AI Diagnostics', 'Pain-Free', 'Same-Day'];

function wrap(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

export default function Marquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [1, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);

  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    let move = dir.current * 2.4 * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <section id="marquee" className="relative overflow-hidden border-y border-white/5 py-10">
      <motion.div className="flex whitespace-nowrap" style={{ x }}>
        {Array.from({ length: 4 }).map((_, r) => (
          <span key={r} className="flex items-center">
            {words.map((w) => (
              <span key={w + r} className="mx-6 flex items-center gap-6 font-display text-5xl font-semibold text-white/10 sm:text-7xl">
                {w}
                <span className="text-royal-500/40">✦</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
