import { motion } from 'framer-motion';
import { Check, Star, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const plans = [
  {
    name: 'Essential Care',
    price: '149',
    period: 'per visit',
    desc: 'Comprehensive general dentistry with premium care.',
    popular: false,
    features: [
      'Thorough examination & cleaning',
      'Digital X-rays included',
      'Personalized care plan',
      'Fluoride treatment',
      'Oral cancer screening',
    ],
  },
  {
    name: 'Invisalign Complete',
    price: '4,999',
    period: 'full treatment',
    desc: 'Diamond-level Invisalign with AI treatment planning.',
    popular: true,
    features: [
      'Full Invisalign treatment',
      'AI smile simulation included',
      '3D-printed retainers',
      'Unlimited refinements',
      'Whitening kit included',
      'Monthly progress scans',
      '2-year retention guarantee',
    ],
  },
  {
    name: 'Smile Makeover',
    price: '8,999',
    period: 'starting from',
    desc: 'Full cosmetic transformation with porcelain veneers.',
    popular: false,
    features: [
      '6-10 porcelain veneers',
      'Digital smile design',
      'Temporary veneers included',
      'Premium materials (e.max/Zirconia)',
      'Color-matched to perfection',
      '10-year warranty',
    ],
  },
];

export default function Pricing() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="pricing" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Transparent Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Investment in Your <span className="gradient-text">Smile</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            No hidden fees. Flexible payment plans available. Most insurance accepted.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-gradient-to-b from-emerald-500 to-teal-600 text-white shadow-2xl shadow-emerald-500/20 scale-105'
                  : 'bg-white dark:bg-gray-800/50 border border-border hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  <Star className="w-3 h-3" /> Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-bold ${plan.popular ? 'text-white' : ''}`}>{plan.name}</h3>
                <p className={`text-sm mt-1 ${plan.popular ? 'text-emerald-100' : 'text-muted-foreground'}`}>
                  {plan.desc}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className={`text-sm ml-1 ${plan.popular ? 'text-emerald-100' : 'text-muted-foreground'}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? 'text-emerald-200' : 'text-emerald-500'}`} />
                    <span className={plan.popular ? 'text-emerald-50' : 'text-muted-foreground'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? 'bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg'
                    : 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                }`}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          0% APR financing available up to 24 months • CareCredit &amp; Proceed Finance accepted
        </p>
      </div>
    </section>
  );
}
