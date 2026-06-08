import { motion } from 'framer-motion';
import { Linkedin, Award } from 'lucide-react';
import { doctors } from '@/data/content';
import SectionHeading from '../common/SectionHeading';

export default function Doctors() {
  return (
    <section id="doctors" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          tag="Meet The Specialists"
          title="World-class clinicians,"
          highlight="genuine care"
          subtitle="An award-winning team of specialists, hand-picked for their craft, their gentleness, and their obsession with detail."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="card-hover group overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-primary">
                  <Award className="h-3.5 w-3.5" /> Specialist
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="font-display text-lg font-bold">{d.name}</h3>
                  <p className="text-xs font-medium text-white/80">{d.role}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-muted-foreground">{d.bio}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {d.tags.map((t) => (
                    <span key={t} className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">{t}</span>
                  ))}
                  <Linkedin className="ml-auto h-4 w-4 text-muted-foreground transition hover:text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
