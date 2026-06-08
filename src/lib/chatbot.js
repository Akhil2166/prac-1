import { CLINIC } from './utils';

// Lightweight rule-based dental assistant ("Lumi").
// Matches user intent via keyword scoring and returns a reply + quick suggestions.

const intents = [
  {
    keys: ['price', 'cost', 'how much', 'expensive', 'fee', 'charge', 'afford', 'finance', 'payment', 'insurance'],
    reply:
      "Great question! Here's a quick guide:\n• Whitening — from $199\n• Veneers — from $480/tooth\n• Implants — from $1,450\n• Invisible aligners — from $2,200\n\nWe offer 0% financing over 3–24 months and accept all major PPO insurance. Try our cost estimator for a personalised quote!",
    suggestions: ['Open cost estimator', 'Do you take insurance?', 'Book a consult'],
  },
  {
    keys: ['book', 'appointment', 'schedule', 'reserve', 'slot', 'availability', 'available', 'visit'],
    reply:
      "I'd love to get you booked in! 📅 New patients are usually seen within 48 hours. Tap “Book appointment” and pick a time, or share your preferred day and I'll guide you. May I get your name and the treatment you're interested in?",
    suggestions: ['Book appointment', 'Whitening', 'Implants', 'Just a check-up'],
    lead: true,
  },
  {
    keys: ['whiten', 'white', 'bright', 'stain', 'yellow'],
    reply:
      "Our laser whitening brightens up to 8 shades in a single 60-minute visit — from $199. It's safe, enamel-friendly and results last 12–18 months with care. Want me to pencil you in?",
    suggestions: ['Book whitening', 'Is it safe?', 'See before & afters'],
  },
  {
    keys: ['implant', 'missing tooth', 'missing teeth', 'denture', 'replace'],
    reply:
      'Dental implants are the gold standard for missing teeth — permanent, natural-looking titanium roots from $1,450. Most cases are completed comfortably under local anaesthetic. Shall I book your free implant assessment?',
    suggestions: ['Book implant consult', 'Does it hurt?', 'Cost & finance'],
  },
  {
    keys: ['align', 'invisalign', 'straight', 'braces', 'crooked', 'gap'],
    reply:
      'Our invisible aligners straighten discreetly with no metal — from $2,200, typically 6–14 months. We even show a 3D preview of your final smile before you start! Want to see if you’re a candidate?',
    suggestions: ['Book aligner scan', 'How long does it take?', 'Cost estimator'],
  },
  {
    keys: ['pain', 'hurt', 'afraid', 'scared', 'anxious', 'nervous', 'fear', 'sedation'],
    reply:
      "You're in safe hands 💙 We're a pain-free clinic — micro-anaesthesia, gentle techniques and sedation options mean most patients feel little to nothing. Let our calm-care team look after you.",
    suggestions: ['Tell me about sedation', 'Book a gentle visit'],
  },
  {
    keys: ['emergency', 'urgent', 'broke', 'broken', 'swelling', 'bleeding', 'knocked', 'severe', 'asap'],
    reply:
      `That sounds urgent — we reserve same-day emergency slots every day. Please call our emergency line right away at ${CLINIC.phone}, or tap WhatsApp and we'll respond immediately.`,
    suggestions: [`Call ${CLINIC.phone}`, 'Book emergency'],
  },
  {
    keys: ['hour', 'open', 'time', 'closing', 'when', 'weekend'],
    reply: `We're open ${CLINIC.hours}. We also keep emergency slots free daily. When works best for you?`,
    suggestions: ['Book appointment', 'Where are you located?'],
  },
  {
    keys: ['where', 'location', 'address', 'direction', 'parking', 'find'],
    reply: `You'll find us at ${CLINIC.address}. There's free patient parking and we're fully wheelchair accessible. Want directions on the map?`,
    suggestions: ['Open map', 'Book a visit'],
  },
  {
    keys: ['kid', 'child', 'children', 'baby', 'pediatric', 'son', 'daughter'],
    reply:
      'Our pediatric team makes visits playful and fear-free 🦷 — from $75 for a child check-up. We focus on building lifelong healthy habits. Shall I book a friendly first visit?',
    suggestions: ['Book kids visit', 'What age to start?'],
  },
  {
    keys: ['clean', 'checkup', 'check-up', 'hygiene', 'scale', 'preventive', 'routine'],
    reply:
      'A preventive clean & check-up starts at $89 and takes about 45 minutes — the best investment for your smile. New patients get a complimentary 3D scan too. Book one?',
    suggestions: ['Book check-up', 'Cost estimator'],
  },
  {
    keys: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'greetings'],
    reply: "Hi there! 👋 I'm Lumi, your dental assistant at Lumina Dental. I can help with treatments, pricing, or booking an appointment. What brings you in today?",
    suggestions: ['Book appointment', 'Treatment prices', 'I have tooth pain'],
  },
  {
    keys: ['thank', 'thanks', 'cheers', 'great', 'awesome', 'perfect'],
    reply: "You're so welcome! 😊 Is there anything else I can help you with — perhaps booking your visit?",
    suggestions: ['Book appointment', 'No, that is all'],
  },
];

const fallback = {
  reply:
    "I'm here to help with anything about your smile — treatments, pricing, our doctors, or booking a visit. You can also reach our team on WhatsApp or call us directly. What would you like to do?",
  suggestions: ['Book appointment', 'Treatment prices', 'Talk to a human'],
};

export function getBotReply(text) {
  const msg = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keys.reduce((s, k) => (msg.includes(k) ? s + k.length : s), 0);
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }
  const chosen = best || fallback;
  return {
    reply: chosen.reply,
    suggestions: chosen.suggestions || fallback.suggestions,
    lead: !!chosen.lead,
  };
}

export const welcomeMessage = {
  reply: "Hi! I'm Lumi 🦷 your AI dental assistant. How can I help you smile today?",
  suggestions: ['Book appointment', 'Treatment prices', 'I have tooth pain', 'Whitening info'],
};
