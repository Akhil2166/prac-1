import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, HelpCircle } from 'lucide-react';
import { faqs } from '@/data/content';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';

export default function FAQ({ onChat }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="container-px grid gap-12 lg:grid-cols-[0.8fr,1.2fr]">
        <div>
          <SectionHeading
            tag="Good To Know"
            title="Frequently asked"
            highlight="questions"
            center={false}
            subtitle="Everything you need to feel confident before your first visit."
          />
          <Reveal delay={0.15}>
            <button
              onClick={onChat}
              className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-left transition hover:border-primary"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-grad-brand text-white">
                <HelpCircle className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-bold">Still have questions?</span>
                <span className="block text-sm text-muted-foreground">Chat with Lumi, our AI assistant — instant answers, 24/7.</span>
              </span>
            </button>
          </Reveal>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className={`overflow-hidden rounded-2xl border transition ${isOpen ? 'border-primary bg-primary/[0.03]' : 'border-border bg-card'}`}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold">{f.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ${isOpen ? 'rotate-45 bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
