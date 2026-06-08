import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { nav } from '@/data/content';
import { scrollToId, CLINIC } from '@/lib/utils';
import Magnetic from '../system/Magnetic';

function Wordmark() {
  return (
    <button onClick={() => scrollToId('home')} className="group flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center">
        <span className="absolute inset-0 rounded-xl bg-royal-500/20 blur-md transition group-hover:bg-royal-500/40" />
        <svg viewBox="0 0 64 64" className="relative h-9 w-9">
          <path fill="#5b86ff" d="M32 15c-5 0-7 2.5-7 2.5S23 15 18 15c-4.2 0-6.5 3.3-6.5 8.2 0 6.6 3.3 10.8 5.8 15.7 1.6 3.2 2.4 5.6 4.7 5.6 1.7 0 2.5-2.4 3.3-5 .8-2.5 1.5-4 2.4-4s1.6 1.5 2.4 4c.8 2.6 1.6 5 3.3 5 2.3 0 3.1-2.4 4.7-5.6 2.5-4.9 5.8-9.1 5.8-15.7 0-4.9-2.3-8.2-6.5-8.2-5 0-7 2.5-7 2.5" />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-white">
        Denta<span className="text-grad-blue">Stream</span>
      </span>
    </button>
  );
}

export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className={`transition-all duration-500 ${scrolled ? 'mt-3' : 'mt-0'}`}>
        <div className={`container-px flex items-center justify-between ${scrolled ? '' : ''}`}>
          <div className={`flex w-full items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${scrolled ? 'glass-strong' : ''}`}>
            <Wordmark />

            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map((n) => (
                <button
                  key={n.id}
                  onClick={() => scrollToId(n.id)}
                  className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                >
                  {n.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a href={CLINIC.phoneHref} className="hidden text-sm font-medium text-white/80 transition hover:text-white sm:block">
                {CLINIC.phone}
              </a>
              <Magnetic className="hidden sm:block">
                <button onClick={onBook} className="btn-primary group">
                  Book Now
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
              <button onClick={() => setOpen(true)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full glass text-white lg:hidden">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-ink-900/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col gap-2 bg-ink-800 p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <Wordmark />
                <button onClick={() => setOpen(false)} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full glass text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {nav.map((n) => (
                <button
                  key={n.id}
                  onClick={() => { scrollToId(n.id); setOpen(false); }}
                  className="rounded-xl px-4 py-3.5 text-left font-display text-xl text-white/85 transition hover:bg-white/5"
                >
                  {n.label}
                </button>
              ))}
              <button onClick={() => { onBook(); setOpen(false); }} className="btn-primary mt-4 w-full">Book Now</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
