import {
  Sparkles, Smile, Stethoscope, ShieldCheck, Activity, Crown,
  Baby, Syringe, ScanFace, HeartPulse,
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services', mega: true },
  { label: 'Smiles', id: 'gallery' },
  { label: 'Doctors', id: 'doctors' },
  { label: 'Pricing', id: 'estimator' },
  { label: 'Reviews', id: 'testimonials' },
  { label: 'Contact', id: 'contact' },
];

export const services = [
  {
    icon: Smile,
    title: 'Cosmetic Dentistry',
    desc: 'Veneers, bonding & smile makeovers crafted for natural, camera-ready results.',
    price: 'from $480',
    tag: 'Most loved',
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    desc: 'Advanced laser whitening that brightens up to 8 shades in a single visit.',
    price: 'from $199',
    tag: '60 min',
  },
  {
    icon: Crown,
    title: 'Dental Implants',
    desc: 'Permanent, titanium-rooted replacements that look and feel like your own.',
    price: 'from $1,450',
    tag: 'Lifetime',
  },
  {
    icon: ScanFace,
    title: 'Invisible Aligners',
    desc: '3D-scanned clear aligners that straighten discreetly — no metal, no fuss.',
    price: 'from $2,200',
    tag: 'Clear',
  },
  {
    icon: ShieldCheck,
    title: 'Preventive Care',
    desc: 'Deep cleanings, sealants & check-ups that keep problems away for good.',
    price: 'from $89',
    tag: 'Essential',
  },
  {
    icon: HeartPulse,
    title: 'Root Canal Therapy',
    desc: 'Gentle, microscope-guided endodontics — pain relief without the dread.',
    price: 'from $650',
    tag: 'Painless',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    desc: 'A playful, fear-free experience that builds healthy habits for little ones.',
    price: 'from $75',
    tag: 'Kids',
  },
  {
    icon: Syringe,
    title: 'Emergency Care',
    desc: 'Same-day relief for chipped teeth, swelling & sudden pain — we are here.',
    price: '24 / 7',
    tag: 'Urgent',
  },
];

export const megaMenu = [
  {
    heading: 'Cosmetic',
    items: ['Porcelain Veneers', 'Teeth Whitening', 'Smile Makeover', 'Composite Bonding'],
  },
  {
    heading: 'Restorative',
    items: ['Dental Implants', 'Crowns & Bridges', 'Dentures', 'Root Canal'],
  },
  {
    heading: 'Orthodontics',
    items: ['Invisible Aligners', 'Ceramic Braces', 'Retainers', 'Bite Correction'],
  },
  {
    heading: 'Wellness',
    items: ['Preventive Cleaning', 'Pediatric Care', 'Gum Therapy', 'Emergency Visit'],
  },
];

export const stats = [
  { value: 18, suffix: '+', label: 'Years of Excellence' },
  { value: 24, suffix: 'k', label: 'Smiles Transformed' },
  { value: 32, suffix: '', label: 'Specialist Awards' },
  { value: 99, suffix: '%', label: 'Patient Satisfaction' },
];

export const process = [
  {
    step: '01',
    title: 'Book in 60 Seconds',
    desc: 'Pick a time online or chat with Lumi, our AI assistant. Instant confirmation, zero phone tag.',
    icon: Activity,
  },
  {
    step: '02',
    title: '3D Digital Diagnosis',
    desc: 'Intraoral scanning and AI imaging map your mouth in stunning detail — no guesswork.',
    icon: ScanFace,
  },
  {
    step: '03',
    title: 'Personalised Plan',
    desc: 'A transparent treatment roadmap with upfront pricing and flexible payment options.',
    icon: Stethoscope,
  },
  {
    step: '04',
    title: 'Your New Smile',
    desc: 'Comfort-first treatment in our spa-like suites, followed by lifelong aftercare.',
    icon: Smile,
  },
];

export const doctors = [
  {
    name: 'Dr. Elena Voss',
    role: 'Founder · Cosmetic & Implantology',
    bio: 'Pioneer of the “digital smile design” method with 14k+ veneer cases.',
    img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=640&q=80',
    tags: ['Veneers', 'Implants'],
  },
  {
    name: 'Dr. Marcus Reed',
    role: 'Lead Orthodontist',
    bio: 'Invisible aligner specialist and Invisalign Diamond+ provider.',
    img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=640&q=80',
    tags: ['Aligners', 'Braces'],
  },
  {
    name: 'Dr. Aisha Khan',
    role: 'Endodontist',
    bio: 'Microscope-guided root canals with a 98.7% single-visit success rate.',
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=640&q=80',
    tags: ['Endodontics', 'Pain-free'],
  },
  {
    name: 'Dr. Leo Bianchi',
    role: 'Pediatric Dentist',
    bio: 'Turns nervous first visits into high-fives and cavity-free report cards.',
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=640&q=80',
    tags: ['Kids', 'Preventive'],
  },
];

export const testimonials = [
  {
    name: 'Sophia Martinez',
    role: 'Veneers patient',
    quote: 'I finally smile in photos without thinking twice. The team treated me like family and the results are unreal.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'James Carter',
    role: 'Implant patient',
    quote: 'Painless, fast, and the surgeon explained every step. Best healthcare experience I have ever had — period.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Priya Nair',
    role: 'Invisalign patient',
    quote: 'The 3D preview showed my future smile before we even started. 11 months later it looks exactly like that.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'David Okafor',
    role: 'Whitening patient',
    quote: 'Eight shades brighter in one lunch break. The clinic feels more like a luxury spa than a dental office.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
];

export const marquee = [
  'Award-Winning Care', 'Digital Smile Design', 'Pain-Free Promise',
  'Same-Day Crowns', '0% Finance Available', 'Spa-Like Suites',
  'AI-Guided Diagnosis', '5-Star Rated',
];

export const faqs = [
  {
    q: 'Do you accept dental insurance?',
    a: 'Yes — we work with all major PPO providers and file claims on your behalf. For uninsured patients we offer a membership plan and 0% financing over 6–24 months.',
  },
  {
    q: 'Is treatment really pain-free?',
    a: 'We combine micro-anaesthesia, sedation options and gentle techniques so the vast majority of patients report little to no discomfort. Anxious? Ask about our calm-care sedation.',
  },
  {
    q: 'How fast can I get an appointment?',
    a: 'New patients are typically seen within 48 hours, and we reserve daily slots for dental emergencies. Booking online or via our AI assistant takes under a minute.',
  },
  {
    q: 'What happens at my first visit?',
    a: 'A comprehensive exam, 3D intraoral scan, digital X-rays and a one-on-one consultation. You leave with a clear, written treatment plan and transparent pricing.',
  },
  {
    q: 'Do you treat children?',
    a: 'Absolutely. Our pediatric team creates a playful, fear-free environment and focuses on building lifelong healthy habits from the very first tooth.',
  },
];

export const certifications = [
  'American Dental Association',
  'Invisalign Diamond+ Provider',
  'ISO 9001 Sterilisation',
  'Google 4.9 ★ (2,400 reviews)',
];

export const beforeAfter = [
  {
    label: 'Porcelain Veneers',
    before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
  },
];
