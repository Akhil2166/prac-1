import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { getBotReply, welcomeMessage } from '@/lib/chatbot';
import { CLINIC, scrollToId } from '@/lib/utils';

let idc = 0;
const uid = () => ++idc;

export default function ChatBot({ open, setOpen, onBook }) {
  const [messages, setMessages] = useState([
    { id: uid(), from: 'bot', text: welcomeMessage.reply, suggestions: welcomeMessage.suggestions },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const handleAction = (text) => {
    const t = text.toLowerCase();
    if (t.includes('book') || t.includes('appointment')) { onBook(); return true; }
    if (t.includes('estimator') || t.includes('cost') || t.includes('price')) { scrollToId('estimator'); }
    if (t.includes('map') || t.includes('location') || t.includes('direction')) { scrollToId('contact'); }
    if (t.includes('before') || t.includes('after') || t.includes('gallery')) { scrollToId('gallery'); }
    if (t.includes('human') || t.includes('whatsapp')) {
      window.open(`https://wa.me/${CLINIC.whatsapp}`, '_blank');
    }
    if (t.startsWith('call')) { window.location.href = CLINIC.phoneHref; }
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
      const finalReply = opened ? "Perfect — I've opened the booking form for you. Pick a slot that suits you! Anything else?" : reply;
      setMessages((m) => [...m, { id: uid(), from: 'bot', text: finalReply, suggestions }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      {/* Launcher */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        onClick={() => setOpen(true)}
        aria-label="Open AI assistant"
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-grad-brand py-3 pl-3 pr-5 text-white shadow-lux transition-transform hover:scale-105 ${open ? 'pointer-events-none opacity-0' : ''}`}
      >
        <span className="anim-pulse-ring grid h-9 w-9 place-items-center rounded-full bg-white/20">
          <Bot className="h-5 w-5" />
        </span>
        <span className="text-sm font-bold">Ask Lumi</span>
        <span className="absolute -right-1 -top-1 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-gold-500" />
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-4 z-50 flex h-[min(640px,85vh)] w-[min(390px,92vw)] flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-lux sm:right-6"
          >
            {/* header */}
            <div className="relative flex items-center gap-3 bg-grad-hero p-4 text-white">
              <div className="absolute inset-0 bg-grid opacity-20" />
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white/15">
                <Bot className="h-6 w-6" />
              </span>
              <div className="relative flex-1">
                <p className="font-display text-lg font-bold leading-tight">Lumi</p>
                <p className="flex items-center gap-1.5 text-xs text-white/70">
                  <span className="h-2 w-2 rounded-full bg-green-400" /> AI Dental Assistant · Online
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="relative grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-secondary/30 p-4">
              {messages.map((m) => (
                <div key={m.id}>
                  <div className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[82%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                        m.from === 'user'
                          ? 'rounded-br-md bg-grad-brand text-white'
                          : 'rounded-bl-md border border-border bg-card text-foreground'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                  {m.from === 'bot' && m.suggestions && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.suggestions.map((s) => (
                        <button
                          key={s}
                          onClick={() => send(s)}
                          className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-primary/60" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* input */}
            <form
              onSubmit={(e) => { e.preventDefault(); send(); }}
              className="flex items-center gap-2 border-t border-border bg-card p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about treatments, prices…"
                className="flex-1 rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm focus:border-primary focus:outline-none"
              />
              <button type="submit" aria-label="Send" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-grad-brand text-white transition hover:scale-105">
                <Send className="h-5 w-5" />
              </button>
            </form>
            <p className="flex items-center justify-center gap-1 bg-card pb-2 text-[10px] text-muted-foreground">
              <Sparkles className="h-3 w-3" /> Powered by Lumina AI
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
