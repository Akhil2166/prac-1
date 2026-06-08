import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const CLINIC = {
  name: 'Lumina Dental',
  tagline: 'The Art & Science of a Perfect Smile',
  phone: '+1 (415) 555-0192',
  phoneHref: 'tel:+14155550192',
  whatsapp: '14155550192',
  email: 'hello@luminadental.com',
  address: '128 Marina Boulevard, Suite 400, San Francisco, CA 94123',
  hours: 'Mon–Sat · 8:00 AM – 7:00 PM',
  mapsQuery: '128 Marina Boulevard, San Francisco, CA',
};

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
