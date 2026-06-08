import { motion } from 'framer-motion';
import { Smile, Sparkles, Shield, Zap, Heart, Eye } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const services = [
  {
    icon: Smile,
    title: 'Invisalign',
    desc: 'Custom clear aligners powered by AI treatment planning for a perfectly aligned smile.',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: Sparkles,
    title: 'Porcelain Veneers',
    desc: 'Ultra-thin, handcrafted veneers that deliver a natural, luminous Hollywood smile.',
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
  },
  {
    icon: Shield,
    title: 'Dental Implants',
    desc: 'Titanium implants with 3D-guided surgery for permanent, natural-looking replacement.',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    icon: Zap,
    title: 'Laser Whitening',
    desc: 'Advanced Philips Zoom whitening that brightens up to 8 shades in a single visit.',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
  },
  {
    icon: Heart,
    title: 'Full Smile Makeover',
    desc: 'Comprehensive smile transformation combining multiple treatments for your dream smile.',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'bg-rose-50 dark:bg-rose-900/20',
  },
  {
    icon: Eye,
    title: 'AI Diagnostics',
    desc: 'Cutting-edge artificial intelligence for early detection and precision treatment planning.',
    color: 'from-teal-500 to-emerald-500',
    bgColor: 'bg-teal-50 dark:bg-teal-900/20',
  },
];

export default function Services() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="services" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Our Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Premium Dental <span className="gradient-text">Treatments</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every treatment is personalized with state-of-the-art technology and delivered with exceptional care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl border border-border bg-card hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
