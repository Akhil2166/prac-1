import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const quickReplies = [
  'What are your hours?',
  'How much is Invisalign?',
  'Do you accept my insurance?',
  'How do I book?',
];

const botResponses = {
  'What are your hours?': 'We\'re open Monday–Friday 8AM–6PM and Saturday 9AM–3PM. Sunday we\'re closed, but you can always book online 24/7! Would you like to schedule an appointment?',
  'How much is Invisalign?': 'Our Invisalign Complete treatment starts at $4,999, which includes AI smile simulation, unlimited refinements, retainers, and a whitening kit. We also offer 0% APR financing for up to 24 months!',
  'Do you accept my insurance?': 'We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, MetLife, and more. We also offer in-house membership plans starting at $29/month for those without insurance.',
  'How do I book?': 'You can book online right here on our website — just click "Book Now" in the navigation, or I can help you schedule. We have same-day availability for most consultation types!',
};

export default function ChatWidget({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I\'m Luna, your Lumina Dental AI assistant. How can I help you today? 😊' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text) => {
    const userMsg = text || input;
    if (!userMsg.trim()) return;

    setMessages((prev) => [...prev, { from: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      const response = botResponses[userMsg] || 
        'Thanks for your question! For personalized answers, I\'d recommend booking a free consultation with our team. Would you like me to help you schedule?';
      setMessages((prev) => [...prev, { from: 'bot', text: response }]);
    }, 1000);
  };

  return (
    <>
      {/* Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-primary shadow-2xl shadow-emerald-500/30 flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Open chat"
          >
            <MessageCircle className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[70vh] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="gradient-primary p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Luna AI Assistant</div>
                  <div className="text-emerald-100 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" /> Online 24/7
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white" aria-label="Close chat">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.from === 'user' ? 'justify-end' : ''}`}
                >
                  {msg.from === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-emerald-600" />
                    </div>
                  )}
                  <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'user'
                      ? 'bg-emerald-500 text-white rounded-br-md'
                      : 'bg-gray-100 dark:bg-gray-800 rounded-bl-md'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.from === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-3 py-1.5 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-border shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask Luna anything..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={() => sendMessage()}
                  className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
