import { motion } from 'framer-motion';
import { Award, Star, Shield, Globe } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const trustItems = [
  { icon: Award, text: 'Award-Winning Practice' },
  { icon: Star, text: '4.98/5 from 1,247 Patients' },
  { icon: Shield, text: 'Invisalign Diamond Provider' },
  { icon: Globe, text: '10+ International Awards' },
];

export default function TrustBar() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className="relative -mt-1 bg-white dark:bg-gray-900 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-12"
        >
          {trustItems.map((item, i) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 10 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-2 text-sm md:text-base text-muted-foreground"
            >
              <item.icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="font-medium whitespace-nowrap">{item.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
