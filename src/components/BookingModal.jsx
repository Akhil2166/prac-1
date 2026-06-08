import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarHeart, CheckCircle2, User, Phone, Mail, Stethoscope, Video } from 'lucide-react';
import { services } from '@/data/content';

export default function BookingModal({ open, onClose }) {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', mode: 'In-clinic' });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
  };

  const close = () => {
    onClose();
    setTimeout(() => { setDone(false); setForm({ name: '', phone: '', email: '', service: '', date: '', mode: 'In-clinic' }); }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={close} />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-lux"
          >
            <div className="relative bg-grad-hero p-6 text-white">
              <div className="absolute inset-0 bg-grid opacity-20" />
              <button onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
              <p className="relative section-tag border-white/20 bg-white/10 text-white">Free Consultation</p>
              <h3 className="relative mt-3 font-display text-2xl font-bold">Book your visit</h3>
              <p className="relative text-sm text-white/70">Confirmed within 1 business hour — no payment needed now.</p>
            </div>

            {done ? (
              <div className="p-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                </motion.div>
                <h4 className="mt-4 font-display text-xl font-bold">You're all set{form.name ? `, ${form.name.split(' ')[0]}` : ''}! 🎉</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  We've received your request{form.date ? ` for ${form.date}` : ''}. Our team will call you shortly to confirm. Check your inbox for details.
                </p>
                <button onClick={close} className="btn-shimmer mt-6 rounded-xl bg-grad-brand px-6 py-3 text-sm font-bold text-white">Done</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3.5 p-6">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <Field icon={User} placeholder="Full name" value={form.name} onChange={set('name')} required />
                  <Field icon={Phone} placeholder="Phone" type="tel" value={form.phone} onChange={set('phone')} required />
                </div>
                <Field icon={Mail} placeholder="Email" type="email" value={form.email} onChange={set('email')} required />
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="relative">
                    <Stethoscope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <select value={form.service} onChange={set('service')} required className="w-full appearance-none rounded-xl border border-border bg-secondary/40 py-3 pl-10 pr-3 text-sm focus:border-primary focus:outline-none">
                      <option value="">Treatment…</option>
                      {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                    </select>
                  </div>
                  <Field icon={CalendarHeart} type="date" value={form.date} onChange={set('date')} required />
                </div>

                <div className="flex gap-2">
                  {[{ k: 'In-clinic', icon: Stethoscope }, { k: 'Virtual', icon: Video }].map((m) => (
                    <button
                      type="button"
                      key={m.k}
                      onClick={() => setForm((f) => ({ ...f, mode: m.k }))}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition ${form.mode === m.k ? 'border-primary bg-primary/5 text-primary' : 'border-border text-muted-foreground'}`}
                    >
                      <m.icon className="h-4 w-4" /> {m.k}
                    </button>
                  ))}
                </div>

                <button type="submit" className="btn-shimmer mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-grad-brand py-3.5 text-sm font-bold text-white transition hover:scale-[1.01]">
                  <CalendarHeart className="h-5 w-5" /> Confirm Appointment
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        {...props}
        className="w-full rounded-xl border border-border bg-secondary/40 py-3 pl-10 pr-3 text-sm focus:border-primary focus:outline-none"
      />
    </div>
  );
}
