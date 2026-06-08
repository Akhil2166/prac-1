import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion } from 'framer-motion';

import SmoothScroll from './components/system/SmoothScroll';
import MouseGradient from './components/system/MouseGradient';
import ScrollProgress from './components/system/ScrollProgress';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Marquee from './components/sections/Marquee';
import Journey from './components/sections/Journey';
import Showcase from './components/sections/Showcase';
import Team from './components/sections/Team';
import Proof from './components/sections/Proof';
import Analyzer from './components/sections/Analyzer';
import Estimator from './components/sections/Estimator';
import Contact from './components/sections/Contact';

import FloatingActions from './components/floating/FloatingActions';
import Concierge from './components/floating/Concierge';
import BookingModal from './components/BookingModal';
import { CLINIC } from './lib/utils';

function Loader() {
  return (
    <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[100] grid place-items-center bg-ink-900">
      <div className="absolute inset-0 mesh-bg opacity-50" />
      <div className="relative flex flex-col items-center gap-5">
        <div className="font-display text-3xl font-semibold tracking-tight text-white">
          Denta<span className="text-grad-blue">Stream</span>
        </div>
        <div className="h-px w-44 overflow-hidden bg-white/10">
          <motion.div className="h-full bg-royal-400" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
        <div className="text-xs uppercase tracking-[0.3em] text-white/40">Transforming smiles</div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const openBooking = () => setBooking(true);
  const openChat = () => setChatOpen(true);

  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC.name,
    description: 'Luxury dental clinic — AI-guided cosmetic dentistry, implants and aligners with a cinematic patient experience.',
    telephone: CLINIC.phone,
    email: CLINIC.email,
    address: { '@type': 'PostalAddress', streetAddress: CLINIC.address },
    openingHours: 'Mo-Sa 08:00-20:00',
    priceRange: '$$$',
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '2400' },
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>DentaStream — Transforming Smiles Into Confidence</title>
        <meta name="description" content="DentaStream is a luxury dental clinic blending AI precision, digital 3D dentistry and spa-grade comfort. Book your cinematic smile transformation today." />
        <meta property="og:title" content="DentaStream — Transforming Smiles Into Confidence" />
        <meta property="og:description" content="Luxury, AI-guided dental care with a cinematic patient experience." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(ldJson)}</script>
      </Helmet>

      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <SmoothScroll>
        <MouseGradient />
        <ScrollProgress />
        <Navbar onBook={openBooking} />

        <main>
          <Hero onBook={openBooking} onChat={openChat} />
          <Marquee />
          <Journey />
          <Showcase />
          <Team />
          <Proof />
          <Analyzer onBook={openBooking} />
          <Estimator onBook={openBooking} />
          <Contact onBook={openBooking} />
        </main>

        <Footer onBook={openBooking} />
      </SmoothScroll>

      <FloatingActions onBook={openBooking} onChat={openChat} />
      <Concierge open={chatOpen} setOpen={setChatOpen} onBook={openBooking} />
      <BookingModal open={booking} onClose={() => setBooking(false)} />
    </>
  );
}
