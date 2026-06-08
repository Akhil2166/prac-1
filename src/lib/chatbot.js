import { CLINIC } from './utils';

// Rule-based dental concierge ("Stream"). Keyword-scored intent matching.
const intents = [
  {
    keys: ['price', 'cost', 'how much', 'fee', 'afford', 'finance', 'payment', 'insurance'],
    reply:
      'Here is a quick guide:\n• Whitening — from $290\n• Veneers — from $620/tooth\n• Implants — from $1,900\n• Aligners — from $3,200\n• Full smile makeover — from $8,500\n\nWe offer 0% financing over 3–24 months and verify insurance for you. Want a personalised estimate?',
    suggestions: ['Open cost estimator', 'Verify my insurance', 'Book a consult'],
  },
  {
    keys: ['book', 'appointment', 'schedule', 'reserve', 'slot', 'availability', 'visit'],
    reply:
      'I would love to arrange that. New patients are typically seen within 48 hours, and we keep same-day emergency slots open daily. Shall I open the booking form?',
    suggestions: ['Book appointment', 'Virtual consultation', 'Emergency today'],
    lead: true,
  },
  {
    keys: ['analyz', 'analyser', 'analyzer', 'smile analysis', 'upload', 'photo', 'selfie'],
    reply:
      'Our AI Smile Analyzer gives you an instant, private read on alignment, brightness and symmetry — just upload a selfie. Want me to take you there?',
    suggestions: ['Open Smile Analyzer', 'Book a consult'],
  },
  {
    keys: ['veneer', 'cosmetic', 'makeover', 'hollywood'],
    reply: 'Porcelain veneers from $620/tooth — hand-layered for a natural, camera-ready finish, usually in two visits. You can preview your new smile before we begin. Interested?',
    suggestions: ['Book veneer consult', 'See transformations', 'Cost estimator'],
  },
  {
    keys: ['implant', 'missing tooth', 'missing teeth', 'denture'],
    reply: 'Implants from $1,900 — permanent, natural-looking and often placed in a single comfortable visit (full-arch in a day). Shall I book your free implant assessment?',
    suggestions: ['Book implant consult', 'Does it hurt?'],
  },
  {
    keys: ['align', 'invisalign', 'straight', 'braces', 'crooked', 'gap'],
    reply: 'Invisible aligners from $3,200 — discreet, removable, typically 6–14 months, with a 3D preview of your final smile before you start. Want to check if you are a candidate?',
    suggestions: ['Book aligner scan', 'How long does it take?'],
  },
  {
    keys: ['pain', 'hurt', 'afraid', 'scared', 'anxious', 'nervous', 'sedation'],
    reply: 'You are in gentle hands. We are a pain-free practice with micro-anaesthesia and sedation options, so most patients feel little to nothing. May I book you a calm-care visit?',
    suggestions: ['Tell me about sedation', 'Book a gentle visit'],
  },
  {
    keys: ['emergency', 'urgent', 'broke', 'broken', 'swelling', 'bleeding', 'knocked', 'asap'],
    reply: `That sounds urgent — we reserve same-day emergency slots daily. Please call ${CLINIC.phone} now, or tap WhatsApp and we will respond immediately.`,
    suggestions: [`Call ${CLINIC.phone}`, 'WhatsApp us'],
  },
  {
    keys: ['hour', 'open', 'time', 'closing', 'when', 'weekend'],
    reply: `We are open ${CLINIC.hours}, with emergency slots free daily. When suits you best?`,
    suggestions: ['Book appointment', 'Where are you?'],
  },
  {
    keys: ['where', 'location', 'address', 'direction', 'parking'],
    reply: `You will find us at ${CLINIC.address} — valet parking and fully accessible. Want directions on the map?`,
    suggestions: ['Open map', 'Book a visit'],
  },
  {
    keys: ['hi', 'hello', 'hey', 'morning', 'evening'],
    reply: "Hello, and welcome to DentaStream. I'm Stream, your dental concierge. I can help with treatments, pricing or booking — what brings you in today?",
    suggestions: ['Book appointment', 'Treatment prices', 'AI Smile Analyzer'],
  },
  {
    keys: ['thank', 'thanks', 'great', 'perfect', 'awesome'],
    reply: 'My pleasure. Is there anything else I can arrange for you — perhaps your visit?',
    suggestions: ['Book appointment', 'No, that is all'],
  },
];

const fallback = {
  reply: "I can help with treatments, pricing, our team or booking a visit — and you can always reach a human on WhatsApp or by phone. What would you like to do?",
  suggestions: ['Book appointment', 'Treatment prices', 'Talk to a human'],
};

export function getBotReply(text) {
  const msg = text.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keys.reduce((s, k) => (msg.includes(k) ? s + k.length : s), 0);
    if (score > bestScore) { bestScore = score; best = intent; }
  }
  const chosen = best || fallback;
  return { reply: chosen.reply, suggestions: chosen.suggestions || fallback.suggestions, lead: !!chosen.lead };
}

export const welcomeMessage = {
  reply: "Welcome to DentaStream. I'm Stream, your AI concierge — how can I help you smile today?",
  suggestions: ['Book appointment', 'Treatment prices', 'AI Smile Analyzer', 'I have tooth pain'],
};
