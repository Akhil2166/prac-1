import { useState } from 'react';
import { Sparkles, Facebook, Instagram, Twitter, Youtube, Send, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { CLINIC, scrollToId } from '@/lib/utils';
import { navLinks, services } from '@/data/content';

function WaveBg() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -translate-y-[98%] overflow-hidden leading-[0]">
      <svg viewBox="0 0 1440 120" className="h-[70px] w-[200%] animate-[wave_12s_linear_infinite]" preserveAspectRatio="none">
        <path fill="hsl(var(--ink))" d="M0,40 C240,90 480,0 720,40 C960,80 1200,10 1440,50 L1440,120 L0,120 Z" opacity="0.6" />
        <path fill="hsl(var(--ink))" d="M0,60 C240,20 480,100 720,60 C960,20 1200,90 1440,55 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
}

function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 22 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: 2 + (i % 4) * 2,
            height: 2 + (i % 4) * 2,
            left: `${(i * 47) % 100}%`,
            top: `${(i * 29) % 100}%`,
            animation: `float-y ${6 + (i % 5)}s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function Footer({ onBook }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail('');
    setTimeout(() => setSent(false), 3500);
  };

  const socials = [Instagram, Facebook, Twitter, Youtube];

  return (
    <footer className="relative mt-12 bg-ink text-white">
      <WaveBg />
      <Particles />
      <div className="container-px relative z-10 pt-20">
        {/* Newsletter */}
        <div className="grid gap-8 rounded-[2rem] bg-white/[0.04] p-8 ring-1 ring-white/10 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Smile smarter — join our newsletter</h3>
            <p className="mt-2 text-white/65">Oral-care tips, exclusive offers & new-treatment alerts. No spam, ever.</p>
          </div>
          <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
            />
            <button type="submit" className="btn-shimmer flex items-center justify-center gap-2 rounded-xl bg-grad-brand px-6 py-3.5 font-bold text-white">
              {sent ? 'Subscribed!' : <>Subscribe <Send className="h-4 w-4" /></>}
            </button>
          </form>
        </div>

        {/* Links */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <button onClick={() => scrollToId('home')} className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-grad-brand text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold">{CLINIC.name}</span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {CLINIC.tagline}. Award-winning, technology-driven dentistry with a human touch.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((S, i) => (
                <a key={i} href="#" aria-label="social link" className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white/70 transition hover:bg-grad-brand hover:text-white">
                  <S className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-white/50">Explore</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button onClick={() => scrollToId(l.id)} className="text-sm text-white/70 transition hover:text-primary">{l.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-white/50">Treatments</p>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <button onClick={() => scrollToId('services')} className="text-sm text-white/70 transition hover:text-primary">{s.title}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-white/50">Get in touch</p>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> {CLINIC.address}</li>
              <li><a href={CLINIC.phoneHref} className="flex items-center gap-2.5 transition hover:text-primary"><Phone className="h-4 w-4 text-primary" /> {CLINIC.phone}</a></li>
              <li><a href={`mailto:${CLINIC.email}`} className="flex items-center gap-2.5 transition hover:text-primary"><Mail className="h-4 w-4 text-primary" /> {CLINIC.email}</a></li>
            </ul>
            <button onClick={onBook} className="btn-shimmer mt-5 w-full rounded-xl bg-grad-gold px-4 py-3 text-sm font-bold text-ink">
              Book Appointment
            </button>
          </div>
        </div>

        {/* trust badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 py-6 text-xs font-semibold text-white/50">
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> HIPAA Compliant</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> ADA Member Clinic</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> ISO 9001 Certified</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Google 4.9 ★</span>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="transition hover:text-primary">Privacy</a>
            <a href="#" className="transition hover:text-primary">Terms</a>
            <a href="#" className="transition hover:text-primary">Accessibility</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
