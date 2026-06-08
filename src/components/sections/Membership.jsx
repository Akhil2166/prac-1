import { motion } from 'framer-motion';
import { Check, Crown, Sparkles, Heart } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const plans = [
  {
    icon: Heart,
    name: 'Smile Essentials',
    price: '29',
    color: 'text-sky-500',
    bgColor: 'bg-sky-50 dark:bg-sky-900/20',
    features: [
      '2 cleanings per year',
      'Annual exam & X-rays',
      '10% off all treatments',
      'Priority scheduling',
    ],
  },
  {
    icon: Sparkles,
    name: 'Smile Premium',
    price: '59',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
    features: [
      'Everything in Essentials',
      '1 whitening session/year',
      '20% off cosmetic treatments',
      'Free emergency visits',
      'Custom night guard included',
    ],
  },
  {
    icon: Crown,
    name: 'Smile VIP',
    price: '99',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    features: [
      'Everything in Premium',
      'Unlimited whitening',
      '30% off all treatments',
      'Complimentary Botox touch-ups',
      'Concierge booking',
      'Annual smile assessment',
    ],
  },
];

export default function Membership() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="membership" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Wellness Programs
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Smile Care <span className="gradient-text">Memberships</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Subscription-style dental wellness plans. No insurance needed. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-border bg-white dark:bg-gray-800/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-2xl ${plan.bgColor} flex items-center justify-center mb-5`}>
                <plan.icon className={`w-6 h-6 ${plan.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold">${plan.price}</span>
                <span className="text-muted-foreground text-sm">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl font-semibold text-sm bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors">
                Join {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
