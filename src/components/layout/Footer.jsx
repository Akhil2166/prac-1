import { useState } from 'react';
import { Instagram, Facebook, Twitter, Youtube, Send, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CLINIC, scrollToId } from '@/lib/utils';
import { nav, certifications } from '@/data/content';

function Particles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-royal-300/30"
          style={{
            width: 1 + (i % 3),
            height: 1 + (i % 3),
            left: `${(i * 41) % 100}%`,
            bottom: `-${(i % 6) * 8}px`,
            animation: `drift ${16 + (i % 9)}s linear ${i * 0.3}s infinite`,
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
    setSent(true); setEmail('');
    setTimeout(() => setSent(false), 3500);
  };
  const socials = [Instagram, Facebook, Twitter, Youtube];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-900">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      <Particles />

      <div className="container-px relative z-10 py-20">
        {/* giant CTA wordmark */}
        <div className="border-b border-white/10 pb-14">
          <h2 className="font-display text-5xl font-semibold leading-none text-white sm:text-7xl lg:text-8xl">
            Your new smile<br /><span className="text-grad">starts here.</span>
          </h2>
          <button onClick={onBook} className="btn-primary group mt-8">
            Book your consultation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-[1.4fr,1fr,1fr]">
          <div>
            <div className="font-display text-2xl font-semibold text-white">Denta<span className="text-grad-blue">Stream</span></div>
            <p className="mt-4 max-w-sm leading-relaxed text-white/55">{CLINIC.tagline}. A cinematic standard of dental care in the heart of New York.</p>
            <form onSubmit={subscribe} className="mt-7 flex max-w-sm gap-2">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-white placeholder:text-white/40 focus:border-royal-500/50 focus:outline-none" />
              <button type="submit" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-royal-600 text-white transition hover:scale-105">{sent ? '✓' : <Send className="h-5 w-5" />}</button>
            </form>
            <div className="mt-7 flex gap-3">
              {socials.map((S, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-royal-500/40 hover:text-white"><S className="h-5 w-5" /></a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm uppercase tracking-wider text-white/45">Explore</div>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.id}><button onClick={() => scrollToId(n.id)} className="text-white/70 transition hover:text-royal-300">{n.label}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm uppercase tracking-wider text-white/45">Visit</div>
            <ul className="mt-5 space-y-3 text-white/70">
              <li>{CLINIC.address}</li>
              <li><a href={CLINIC.phoneHref} className="transition hover:text-royal-300">{CLINIC.phone}</a></li>
              <li><a href={`mailto:${CLINIC.email}`} className="transition hover:text-royal-300">{CLINIC.email}</a></li>
              <li className="text-white/45">{CLINIC.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/10 py-7 text-xs text-white/45">
          {certifications.map((c) => (
            <span key={c} className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-royal-300" /> {c}</span>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-sm text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="transition hover:text-royal-300">Privacy</a>
            <a href="#" className="transition hover:text-royal-300">Terms</a>
            <a href="#" className="transition hover:text-royal-300">Accessibility</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
