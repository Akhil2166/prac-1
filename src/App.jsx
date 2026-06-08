import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import TrustBar from './components/sections/TrustBar';
import Services from './components/sections/Services';
import SmileSimulator from './components/sections/SmileSimulator';
import BookingCalendar from './components/sections/BookingCalendar';
import BeforeAfter from './components/sections/BeforeAfter';
import TreatmentVisualizer from './components/sections/TreatmentVisualizer';
import Technology from './components/sections/Technology';
import Team from './components/sections/Team';
import Testimonials from './components/sections/Testimonials';
import Pricing from './components/sections/Pricing';
import Education from './components/sections/Education';
import Membership from './components/sections/Membership';
import Footer from './components/layout/Footer';
import ChatWidget from './components/ui/ChatWidget';

function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <SmileSimulator />
        <BookingCalendar />
        <BeforeAfter />
        <TreatmentVisualizer />
        <Technology />
        <Team />
        <Testimonials />
        <Pricing />
        <Education />
        <Membership />
      </main>
      <Footer />
      <ChatWidget isOpen={chatOpen} setIsOpen={setChatOpen} />
    </div>
  );
}

export default App;
