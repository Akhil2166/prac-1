import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { process } from '@/data/content';
import SectionHeading from '../common/SectionHeading';

function StackCard({ item, index, total, progress }) {
  const start = index / total;
  const end = 1;
  const scale = useTransform(progress, [start, end], [1, 1 - (total - index) * 0.04]);
  const cardGradients = [
    'from-teal-700 to-teal-500',
    'from-primary to-teal-300',
    'from-teal-500 to-gold-500',
    'from-gold-600 to-gold-400',
  ];
  return (
    <div className="sticky top-0 flex h-screen items-center justify-center">
      <motion.div
        style={{ scale, top: `${index * 28}px` }}
        className="relative w-full max-w-4xl"
      >
        <div className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${cardGradients[index % 4]} p-8 text-white shadow-lux sm:p-12`}>
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid items-center gap-8 sm:grid-cols-[auto,1fr]">
            <div className="flex items-center gap-5">
              <span className="font-display text-6xl font-bold text-white/30 sm:text-8xl">{item.step}</span>
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                <item.icon className="h-8 w-8" />
              </span>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{item.title}</h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85">{item.desc}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ScrollStack() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section className="relative bg-secondary/30 py-24">
      <div className="container-px">
        <SectionHeading
          tag="The Lumina Journey"
          title="Four simple steps to"
          highlight="your dream smile"
          subtitle="A frictionless, transparent experience designed around your comfort — from first click to final reveal."
        />
      </div>
      <div ref={ref} className="container-px relative mt-10" style={{ height: `${process.length * 100}vh` }}>
        {process.map((item, i) => (
          <StackCard key={item.step} item={item} index={i} total={process.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
