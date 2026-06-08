import { MapPin, Phone, Mail, Clock, AlarmClock } from 'lucide-react';
import { CLINIC } from '@/lib/utils';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../common/Reveal';

export default function Contact({ onBook }) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapsQuery)}&output=embed`;

  const info = [
    { icon: MapPin, label: 'Visit us', value: CLINIC.address },
    { icon: Phone, label: 'Call us', value: CLINIC.phone, href: CLINIC.phoneHref },
    { icon: Mail, label: 'Email us', value: CLINIC.email, href: `mailto:${CLINIC.email}` },
    { icon: Clock, label: 'Opening hours', value: CLINIC.hours },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          tag="Find Us"
          title="Come say"
          highlight="hello"
          subtitle="In the heart of the Marina. Free patient parking, fully accessible, and easy to reach."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr,1.1fr]">
          <Reveal dir="right">
            <div className="flex h-full flex-col gap-4">
              {info.map((it) => (
                <a
                  key={it.label}
                  href={it.href || undefined}
                  className="card-hover flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <it.icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wide text-muted-foreground">{it.label}</span>
                    <span className="block font-semibold">{it.value}</span>
                  </span>
                </a>
              ))}
              <div className="mt-auto flex flex-col gap-3 rounded-2xl bg-destructive/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-3 font-semibold text-destructive">
                  <AlarmClock className="h-6 w-6" /> Dental emergency? We see you today.
                </span>
                <a href={CLINIC.phoneHref} className="rounded-xl bg-destructive px-4 py-2.5 text-center text-sm font-bold text-white">
                  Call emergency line
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal dir="left">
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-soft">
              <iframe
                title="Lumina Dental location"
                src={mapSrc}
                className="h-[460px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
