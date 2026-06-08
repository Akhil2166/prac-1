import { motion } from 'framer-motion';
import { Scan, Box, Zap, Brain, Microscope, Shield } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const tech = [
  {
    icon: Scan,
    name: 'iTero Intraoral Scanner',
    desc: 'Digital impressions in 60 seconds — no messy molds. 6,000 frames per second for perfect accuracy.',
    stat: '99.8% accuracy',
  },
  {
    icon: Box,
    name: 'CBCT 3D Imaging',
    desc: 'Cone-beam computed tomography provides full 3D visualization of bone, nerves, and tissue in one scan.',
    stat: '0.1mm resolution',
  },
  {
    icon: Zap,
    name: 'Laser Dentistry',
    desc: 'Minimally invasive soft & hard tissue procedures with faster healing and less discomfort.',
    stat: 'No sutures needed',
  },
  {
    icon: Brain,
    name: 'AI Diagnostics',
    desc: 'Machine learning algorithms detect cavities, bone loss, and pathology invisible to the human eye.',
    stat: '97% detection rate',
  },
  {
    icon: Microscope,
    name: 'PRF Therapy',
    desc: 'Platelet-rich fibrin from your own blood accelerates healing and tissue regeneration by 3x.',
    stat: '3x faster healing',
  },
  {
    icon: Shield,
    name: 'Guided Surgery',
    desc: '3D-printed surgical guides for implant placement with sub-millimeter precision every time.',
    stat: '<0.5mm deviation',
  },
];

export default function Technology() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="technology" ref={ref} className="section-padding bg-gradient-to-b from-gray-50 to-background dark:from-gray-900/50 dark:to-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            State-of-the-Art
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Technology &amp; <span className="gradient-text">Innovation</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We invest in the world&apos;s most advanced dental technology so every treatment is precise, comfortable, and efficient.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tech.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-white dark:bg-gray-800/50 border border-border hover:border-emerald-200 dark:hover:border-emerald-800 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">
                  {item.stat}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">{item.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
