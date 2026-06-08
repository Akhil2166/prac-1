import { MapPin, Phone, Mail, Clock, AlarmClock, ArrowUpRight } from 'lucide-react';
import { CLINIC } from '@/lib/utils';
import TextReveal from '../system/TextReveal';
import Reveal from '../system/Reveal';
import Magnetic from '../system/Magnetic';

export default function Contact({ onBook }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapsQuery)}&output=embed`;
  const info = [
    { icon: MapPin, label: 'Visit', value: CLINIC.address },
    { icon: Phone, label: 'Call', value: CLINIC.phone, href: CLINIC.phoneHref },
    { icon: Mail, label: 'Email', value: CLINIC.email, href: `mailto:${CLINIC.email}` },
    { icon: Clock, label: 'Hours', value: CLINIC.hours },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Find Us</span>
            <TextReveal text="Step into the future of dentistry" className="mt-6 font-display text-4xl font-semibold text-white sm:text-6xl" />
          </div>
          <Magnetic>
            <button onClick={onBook} className="btn-primary group">
              Book your visit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr,1.3fr]">
          <Reveal dir="right">
            <div className="flex h-full flex-col gap-3">
              {info.map((it) => (
                <a key={it.label} href={it.href || undefined} className="group flex items-start gap-4 rounded-2xl border border-white/10 p-5 transition hover:border-royal-500/30">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-500/15 text-royal-300"><it.icon className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/45">{it.label}</span>
                    <span className="block font-medium text-white">{it.value}</span>
                  </span>
                </a>
              ))}
              <div className="mt-auto flex flex-col gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-3 font-medium text-red-300"><AlarmClock className="h-5 w-5" /> Dental emergency? Seen today.</span>
                <a href={CLINIC.phoneHref} className="rounded-full bg-red-500 px-4 py-2.5 text-center text-sm font-semibold text-white">Call now</a>
              </div>
            </div>
          </Reveal>

          <Reveal dir="left">
            <div className="overflow-hidden rounded-3xl border border-white/10">
              <iframe title="DentaStream location" src={mapSrc} className="h-[460px] w-full grayscale invert-[0.92] hue-rotate-180" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
