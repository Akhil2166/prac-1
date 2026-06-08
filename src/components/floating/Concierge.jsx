import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { getBotReply, welcomeMessage } from '@/lib/chatbot';
import { CLINIC, scrollToId } from '@/lib/utils';

let idc = 0;
const uid = () => ++idc;

export default function Concierge({ open, setOpen, onBook }) {
  const [messages, setMessages] = useState([
    { id: uid(), from: 'bot', text: welcomeMessage.reply, suggestions: welcomeMessage.suggestions },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing, open]);

  const handleAction = (text) => {
    const t = text.toLowerCase();
    if (t.includes('book') || t.includes('appointment') || t.includes('consult') || t.includes('emergency today')) { onBook(); return true; }
    if (t.includes('estimator') || t.includes('insurance')) scrollToId('estimator');
    if (t.includes('analyz') || t.includes('analyser') || t.includes('analyzer')) scrollToId('analyzer');
    if (t.includes('map') || t.includes('location') || t.includes('direction')) scrollToId('contact');
    if (t.includes('transformation') || t.includes('before') || t.includes('after')) scrollToId('showcase');
    if (t.includes('human') || t.includes('whatsapp')) window.open(`https://wa.me/${CLINIC.whatsapp}`, '_blank');
    if (t.startsWith('call')) window.location.href = CLINIC.phoneHref;
    return false;
  };

  const send = (raw) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setMessages((m) => [...m, { id: uid(), from: 'user', text }]);
    setInput('');
    const opened = handleAction(text);
    setTyping(true);
    setTimeout(() => {
      const { reply, suggestions } = getBotReply(text);
      const finalReply = opened ? "I've opened the booking form for you — choose any slot that suits you. Anything else?" : reply;
      setMessages((m) => [...m, { id: uid(), from: 'bot', text: finalReply, suggestions }]);
      setTyping(false);
    }, 620);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-24 right-4 z-50 flex h-[min(620px,80vh)] w-[min(390px,92vw)] flex-col overflow-hidden rounded-3xl glass-strong shadow-2xl sm:right-6"
        >
          <div className="relative flex items-center gap-3 border-b border-white/10 p-4">
            <div className="absolute inset-0 mesh-bg opacity-60" />
            <span className="relative grid h-11 w-11 place-items-center rounded-full bg-royal-500/20 text-royal-200"><Bot className="h-6 w-6" /></span>
            <div className="relative flex-1">
              <p className="font-display text-lg font-semibold text-white">Stream</p>
              <p className="flex items-center gap-1.5 text-xs text-white/60"><span className="h-2 w-2 rounded-full bg-emerald-400" /> AI Concierge · Online</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close" className="relative grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"><X className="h-5 w-5" /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div key={m.id}>
                <div className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[82%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'rounded-br-md bg-royal-600 text-white' : 'rounded-bl-md bg-white/8 text-white/90'}`}>
                    {m.text}
                  </div>
                </div>
                {m.from === 'bot' && m.suggestions && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.suggestions.map((s) => (
                      <button key={s} onClick={() => send(s)} className="rounded-full border border-royal-400/30 bg-royal-500/10 px-3 py-1.5 text-xs font-medium text-royal-200 transition hover:bg-royal-500 hover:text-white">{s}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white/8 px-4 py-3">
                  {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-royal-300" style={{ animationDelay: `${d * 0.15}s` }} />)}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about treatments, prices…" className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-royal-500/50 focus:outline-none" />
            <button type="submit" aria-label="Send" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-600 text-white transition hover:scale-105"><Send className="h-5 w-5" /></button>
          </form>
          <p className="flex items-center justify-center gap-1 pb-2 text-[10px] text-white/35"><Sparkles className="h-3 w-3" /> Powered by DentaStream AI</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
