import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const CLINIC = {
  name: 'DentaStream',
  tagline: 'Transforming Smiles Into Confidence',
  phone: '+1 (212) 555-0177',
  phoneHref: 'tel:+12125550177',
  whatsapp: '12125550177',
  email: 'concierge@dentastream.com',
  address: '9 Hudson Yards, 41st Floor, New York, NY 10001',
  hours: 'Mon–Sat · 8:00 AM – 8:00 PM',
  mapsQuery: 'Hudson Yards, New York, NY',
};

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
