import { motion } from 'framer-motion';
import { Award, Quote } from 'lucide-react';
import { team } from '@/data/content';
import TextReveal from '../system/TextReveal';

export default function Team() {
  return (
    <section id="team" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="mb-16 grid items-end gap-8 lg:grid-cols-2">
          <div>
            <span className="eyebrow">The Artists</span>
            <TextReveal text="Hands that have shaped 24,000 smiles" className="mt-6 font-display text-4xl font-semibold text-white sm:text-6xl" />
          </div>
          <p className="text-lg leading-relaxed text-white/55 lg:text-right">
            Not a roster of profiles — a collective of clinicians who treat dentistry as fine art, obsessing over the millimetre that changes everything.
          </p>
        </div>

        <div className="space-y-6">
          {team.map((d, i) => (
            <motion.article
              key={d.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="group grid gap-8 rounded-3xl border border-white/10 p-6 transition-colors hover:border-royal-500/30 lg:grid-cols-[0.9fr,1.1fr] lg:p-8"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
              </div>

              <div className="flex flex-col justify-center">
                <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">{d.name}</h3>
                <p className="mt-2 text-royal-300">{d.role}</p>
                <div className="mt-6 flex items-start gap-3">
                  <Quote className="mt-1 h-6 w-6 shrink-0 text-white/30" />
                  <p className="text-lg italic leading-relaxed text-white/70">{d.quote}</p>
                </div>
                <div className="mt-7 flex flex-wrap gap-2">
                  {d.awards.map((a) => (
                    <span key={a} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70">
                      <Award className="h-3.5 w-3.5 text-royal-300" /> {a}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
