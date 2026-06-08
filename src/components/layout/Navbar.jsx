import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, CalendarHeart, Sparkles, ChevronDown } from 'lucide-react';
import { navLinks, megaMenu } from '@/data/content';
import { CLINIC, scrollToId, cn } from '@/lib/utils';

export default function Navbar({ onBook, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    setMega(false);
    scrollToId(id);
  };

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-2.5' : 'py-4'
      )}
    >
      <div className="container-px">
        <div
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6',
            scrolled ? 'glass shadow-soft' : 'bg-transparent'
          )}
        >
          {/* Logo */}
          <button onClick={() => go('home')} className="flex items-center gap-2.5">
            <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-grad-brand text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-left leading-none">
              <span className="block font-display text-lg font-bold tracking-tight">Lumina</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">Dental</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) =>
              l.mega ? (
                <div
                  key={l.id}
                  className="relative"
                  onMouseEnter={() => setMega(true)}
                  onMouseLeave={() => setMega(false)}
                >
                  <button
                    onClick={() => go(l.id)}
                    className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-primary/5 hover:text-primary"
                  >
                    {l.label}
                    <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', mega && 'rotate-180')} />
                  </button>
                  <AnimatePresence>
                    {mega && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 14 }}
                        transition={{ duration: 0.22 }}
                        className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
                      >
                        <div className="glass grid grid-cols-4 gap-2 rounded-2xl p-5 shadow-lux">
                          {megaMenu.map((col) => (
                            <div key={col.heading}>
                              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">{col.heading}</p>
                              <ul className="space-y-1">
                                {col.items.map((it) => (
                                  <li key={it}>
                                    <button
                                      onClick={() => go('services')}
                                      className="w-full rounded-md px-2 py-1.5 text-left text-sm text-foreground/75 transition hover:bg-primary/5 hover:text-primary"
                                    >
                                      {it}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="rounded-lg px-3.5 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-primary/5 hover:text-primary"
                >
                  {l.label}
                </button>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="hidden h-10 w-10 place-items-center rounded-xl border border-border text-foreground/70 transition hover:text-primary sm:grid"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <a
              href={CLINIC.phoneHref}
              className="hidden items-center gap-2 rounded-xl border border-border px-3.5 py-2.5 text-sm font-semibold text-foreground/80 transition hover:border-primary hover:text-primary xl:flex"
            >
              <Phone className="h-4 w-4" /> {CLINIC.phone}
            </a>
            <button
              onClick={onBook}
              className="btn-shimmer hidden items-center gap-2 rounded-xl bg-grad-brand px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:scale-[1.03] sm:flex"
            >
              <CalendarHeart className="h-4 w-4" /> Book Now
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-border lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 overflow-hidden lg:hidden"
            >
              <div className="glass rounded-2xl p-4 shadow-soft">
                {navLinks.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => go(l.id)}
                    className="block w-full rounded-lg px-3 py-3 text-left text-base font-semibold text-foreground/85 transition hover:bg-primary/5 hover:text-primary"
                  >
                    {l.label}
                  </button>
                ))}
                <button
                  onClick={() => { setOpen(false); onBook(); }}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-grad-brand px-4 py-3 text-sm font-bold text-white"
                >
                  <CalendarHeart className="h-4 w-4" /> Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
