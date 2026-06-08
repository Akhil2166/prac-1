import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarHeart, CheckCircle2, User, Phone, Mail, Stethoscope, Video } from 'lucide-react';
import { estimatorTreatments } from '@/data/content';

export default function BookingModal({ open, onClose }) {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', mode: 'In-clinic' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => { e.preventDefault(); setDone(true); };
  const close = () => {
    onClose();
    setTimeout(() => { setDone(false); setForm({ name: '', phone: '', email: '', service: '', date: '', mode: 'In-clinic' }); }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink-900/80 backdrop-blur-md" onClick={close} />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl glass-strong"
          >
            <div className="relative overflow-hidden p-6">
              <div className="absolute inset-0 mesh-bg opacity-70" />
              <button onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"><X className="h-5 w-5" /></button>
              <p className="relative eyebrow">Private Consultation</p>
              <h3 className="relative mt-3 font-display text-2xl font-semibold text-white">Begin your transformation</h3>
              <p className="relative text-sm text-white/65">Confirmed within one business hour — no payment now.</p>
            </div>

            {done ? (
              <div className="p-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
                  <CheckCircle2 className="mx-auto h-16 w-16 text-royal-400" />
                </motion.div>
                <h4 className="mt-4 font-display text-xl font-semibold text-white">You're booked{form.name ? `, ${form.name.split(' ')[0]}` : ''}.</h4>
                <p className="mt-2 text-sm text-white/60">We've received your request{form.date ? ` for ${form.date}` : ''}. Our concierge will call to confirm shortly.</p>
                <button onClick={close} className="btn-primary mt-6">Done</button>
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
                    <Stethoscope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                    <select value={form.service} onChange={set('service')} required className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-3 text-sm text-white focus:border-royal-500/50 focus:outline-none">
                      <option value="" className="bg-ink-800">Treatment…</option>
                      {estimatorTreatments.map((s) => <option key={s.name} value={s.name} className="bg-ink-800">{s.name}</option>)}
                    </select>
                  </div>
                  <Field icon={CalendarHeart} type="date" value={form.date} onChange={set('date')} required />
                </div>
                <div className="flex gap-2">
                  {[{ k: 'In-clinic', icon: Stethoscope }, { k: 'Virtual', icon: Video }].map((m) => (
                    <button type="button" key={m.k} onClick={() => setForm((f) => ({ ...f, mode: m.k }))} className={`flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition ${form.mode === m.k ? 'border-royal-500/50 bg-royal-500/10 text-royal-200' : 'border-white/10 text-white/60'}`}>
                      <m.icon className="h-4 w-4" /> {m.k}
                    </button>
                  ))}
                </div>
                <button type="submit" className="btn-primary mt-1 w-full">Confirm Appointment</button>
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
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
      <input {...props} className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-3 text-sm text-white placeholder:text-white/40 focus:border-royal-500/50 focus:outline-none [color-scheme:dark]" />
    </div>
  );
}
