import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ChevronDown, Phone, Calendar } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const treatments = [
  { name: 'Invisalign', desc: 'Clear aligner therapy' },
  { name: 'Veneers', desc: 'Porcelain smile makeover' },
  { name: 'Implants', desc: 'Permanent tooth replacement' },
  { name: 'Whitening', desc: 'Professional brightening' },
  { name: 'Crowns & Bridges', desc: 'Restorative dentistry' },
  { name: 'Root Canal', desc: 'Pain-free endodontics' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-lg shadow-black/5 border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
              <path d="M12 2C8 2 5 5 5 9c0 3 1.5 5 3 7 1 1.5 2 3 2 5h4c0-2 1-3.5 2-5 1.5-2 3-4 3-7 0-4-3-7-7-7z" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight">Lumina</span>
            <span className="text-xs block -mt-1 text-muted-foreground tracking-widest uppercase">Dental Studio</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          <a href="#services" className="px-4 py-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
            Services
          </a>
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="px-4 py-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 flex items-center gap-1">
              Treatments <ChevronDown className="w-3 h-3" />
            </button>
            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[500px] glass-card rounded-2xl p-6 shadow-2xl grid grid-cols-2 gap-3"
                >
                  {treatments.map((t) => (
                    <a
                      key={t.name}
                      href="#services"
                      className="flex flex-col p-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                    >
                      <span className="font-medium text-sm">{t.name}</span>
                      <span className="text-xs text-muted-foreground">{t.desc}</span>
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a href="#smile-simulator" className="px-4 py-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
            Smile Assessment
          </a>
          <a href="#team" className="px-4 py-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
            Our Team
          </a>
          <a href="#technology" className="px-4 py-2 text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20">
            Technology
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait">
              {theme === 'light' ? (
                <motion.div key="moon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <Moon className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div key="sun" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Sun className="w-5 h-5 text-yellow-400" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <a href="tel:+18005551234" className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            <Phone className="w-4 h-4" />
            <span>(800) 555-1234</span>
          </a>

          <a
            href="#booking"
            className="hidden md:flex items-center gap-2 btn-primary !px-5 !py-2.5 !text-sm"
          >
            <Calendar className="w-4 h-4" />
            Book Now
          </a>

          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-border"
          >
            <div className="p-6 space-y-4">
              <a href="#services" className="block py-2 font-medium" onClick={() => setMobileOpen(false)}>Services</a>
              <a href="#smile-simulator" className="block py-2 font-medium" onClick={() => setMobileOpen(false)}>Smile Assessment</a>
              <a href="#team" className="block py-2 font-medium" onClick={() => setMobileOpen(false)}>Our Team</a>
              <a href="#technology" className="block py-2 font-medium" onClick={() => setMobileOpen(false)}>Technology</a>
              <a href="#pricing" className="block py-2 font-medium" onClick={() => setMobileOpen(false)}>Pricing</a>
              <a href="#booking" className="btn-primary block text-center mt-4" onClick={() => setMobileOpen(false)}>Book Consultation</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
