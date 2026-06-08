import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/content';
import SectionHeading from '../common/SectionHeading';

export default function Services({ onBook }) {
  return (
    <section id="services" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          tag="Our Treatments"
          title="Premium dental care,"
          highlight="every speciality"
          subtitle="From a single whitening session to a full smile reconstruction — world-class specialists and the latest technology, all under one roof."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.button
              key={s.title}
              onClick={onBook}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.08 }}
              className="card-hover group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-left"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-grad-brand opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30" />
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-grad-brand group-hover:text-white">
                  <s.icon className="h-7 w-7" />
                </span>
                <span className="rounded-full bg-gold-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-gold-600">
                  {s.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm font-bold text-primary">{s.price}</span>
                <span className="flex items-center gap-1 text-sm font-semibold text-foreground/70 transition group-hover:text-primary">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
