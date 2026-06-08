import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, Linkedin, Send } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Smile Assessment', href: '#smile-simulator' },
  { label: 'Our Team', href: '#team' },
  { label: 'Technology', href: '#technology' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Education Hub', href: '#education' },
];

const treatments = [
  'Invisalign', 'Porcelain Veneers', 'Dental Implants',
  'Teeth Whitening', 'Crowns & Bridges', 'Root Canal',
];

export default function Footer() {
  const [ref, isVisible] = useScrollAnimation(0.05);

  return (
    <footer ref={ref} className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Stay Updated with Smile Tips</h3>
              <p className="text-sm text-gray-400">Join 5,000+ subscribers. No spam, just expert dental insights.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-3 rounded-l-xl bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-white"
              />
              <button className="px-5 py-3 rounded-r-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-sm transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" /> Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                  <path d="M12 2C8 2 5 5 5 9c0 3 1.5 5 3 7 1 1.5 2 3 2 5h4c0-2 1-3.5 2-5 1.5-2 3-4 3-7 0-4-3-7-7-7z" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-white">Lumina</span>
                <span className="text-[10px] block -mt-0.5 text-gray-400 tracking-widest uppercase">Dental Studio</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Award-winning luxury dental practice combining advanced technology 
              with compassionate care for extraordinary smiles.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-emerald-500 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-bold text-white mb-4">Treatments</h4>
            <ul className="space-y-2">
              {treatments.map((t) => (
                <li key={t}>
                  <a href="#services" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>456 Lumina Avenue, Suite 200<br />Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+18005551234" className="hover:text-emerald-400 transition-colors">(800) 555-1234</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:hello@luminadental.com" className="hover:text-emerald-400 transition-colors">hello@luminadental.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>Mon–Fri: 8AM–6PM<br />Sat: 9AM–3PM • Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-12 rounded-2xl overflow-hidden h-48 bg-gray-800">
          <iframe
            title="Lumina Dental Studio Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.0!2d-118.4!3d34.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzEyLjAiTiAxMTjCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1"
            className="w-full h-full border-0 opacity-70 hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        </div>

        {/* Trust Logos */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 opacity-50">
          {['ADA Member', 'Invisalign Diamond', 'AACD Fellow', 'BBB A+', 'HIPAA Compliant'].map((logo) => (
            <span key={logo} className="text-xs font-bold tracking-wider uppercase text-gray-500 border border-gray-700 px-3 py-1 rounded">
              {logo}
            </span>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <span>&copy; {new Date().getFullYear()} Lumina Dental Studio. All rights reserved.</span>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
