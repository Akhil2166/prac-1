import { useRef } from 'react';
import {
  motion, useScroll, useVelocity, useTransform, useSpring, useMotionValue, useAnimationFrame,
} from 'framer-motion';
import { marquee } from '@/data/content';
import { Sparkles } from 'lucide-react';

function wrap(min, max, v) {
  const range = max - min;
  const mod = (((v - min) % range) + range) % range;
  return mod + min;
}

function VelocityRow({ baseV = 4, items, direction = 1 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const directionRef = useRef(direction);

  useAnimationFrame((t, delta) => {
    let moveBy = directionRef.current * baseV * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * vf;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="flex flex-nowrap overflow-hidden whitespace-nowrap">
      <motion.div className="flex flex-nowrap whitespace-nowrap" style={{ x }}>
        {[...items, ...items, ...items, ...items].map((it, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 font-display text-3xl font-semibold text-foreground/85 sm:text-5xl">
            {it}
            <Sparkles className="h-6 w-6 text-gold-500 sm:h-8 sm:w-8" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function ScrollVelocity() {
  return (
    <section aria-label="Highlights" className="relative overflow-hidden border-y border-border bg-secondary/40 py-10">
      <VelocityRow baseV={3} items={marquee} direction={1} />
    </section>
  );
}
