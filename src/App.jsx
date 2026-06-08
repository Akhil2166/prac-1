import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import ScrollVelocity from './components/sections/ScrollVelocity';
import Services from './components/sections/Services';
import ScrollStack from './components/sections/ScrollStack';
import BeforeAfter from './components/sections/BeforeAfter';
import Achievements from './components/sections/Achievements';
import Doctors from './components/sections/Doctors';
import Testimonials from './components/sections/Testimonials';
import CostEstimator from './components/sections/CostEstimator';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import CTA from './components/sections/CTA';

import FloatingActions from './components/floating/FloatingActions';
import ChatBot from './components/floating/ChatBot';
import BookingModal from './components/BookingModal';
import ScrollProgress from './components/common/ScrollProgress';
import CustomCursor from './components/common/CustomCursor';
import { CLINIC } from './lib/utils';

function Loader() {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-grad-hero"
    >
      <div className="flex flex-col items-center gap-4 text-white">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20"
        >
          <Sparkles className="h-8 w-8" />
        </motion.span>
        <p className="font-display text-xl font-bold tracking-wide">Lumina Dental</p>
        <div className="h-1 w-32 overflow-hidden rounded-full bg-white/20">
          <motion.div className="h-full bg-gold-400" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1, repeat: Infinity }} />
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const openBooking = () => setBooking(true);

  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC.name,
    description: 'Award-winning premium dental clinic offering cosmetic dentistry, implants, invisible aligners and pain-free care.',
    telephone: CLINIC.phone,
    email: CLINIC.email,
    address: { '@type': 'PostalAddress', streetAddress: CLINIC.address },
    openingHours: 'Mo-Sa 08:00-19:00',
    priceRange: '$$',
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '2400' },
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Lumina Dental — Award-Winning Premium Dental Clinic</title>
        <meta name="description" content="Lumina Dental: world-class cosmetic dentistry, implants & invisible aligners. Pain-free, AI-guided care in a spa-like clinic. Book your free consultation today." />
        <meta name="theme-color" content="#0a5c63" />
        <meta property="og:title" content="Lumina Dental — The Art & Science of a Perfect Smile" />
        <meta property="og:description" content="Award-winning premium dental care with AI diagnostics, 0% financing and a painless promise." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(ldJson)}</script>
      </Helmet>

      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <ScrollProgress />
      <CustomCursor />
      <Navbar onBook={openBooking} theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />

      <main>
        <Hero onBook={openBooking} />
        <ScrollVelocity />
        <Services onBook={openBooking} />
        <ScrollStack />
        <BeforeAfter />
        <Achievements />
        <Doctors />
        <Testimonials />
        <CostEstimator onBook={openBooking} />
        <FAQ onChat={() => setChatOpen(true)} />
        <Contact onBook={openBooking} />
        <CTA onBook={openBooking} />
      </main>

      <Footer onBook={openBooking} />

      <FloatingActions onBook={openBooking} />
      <ChatBot open={chatOpen} setOpen={setChatOpen} onBook={openBooking} />
      <BookingModal open={booking} onClose={() => setBooking(false)} />
    </>
  );
}
