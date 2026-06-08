import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ChevronLeft, ChevronRight, Sparkles, Video, MapPin } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const doctors = [
  { name: 'Dr. Sarah Chen', specialty: 'Cosmetic Dentistry', avatar: '👩‍⚕️' },
  { name: 'Dr. James Miller', specialty: 'Orthodontics', avatar: '👨‍⚕️' },
  { name: 'Dr. Priya Patel', specialty: 'Implantology', avatar: '👩‍⚕️' },
];

const timeSlots = [
  { time: '9:00 AM', available: true, ai: true },
  { time: '9:30 AM', available: true, ai: false },
  { time: '10:00 AM', available: false, ai: false },
  { time: '10:30 AM', available: true, ai: false },
  { time: '11:00 AM', available: true, ai: true },
  { time: '11:30 AM', available: true, ai: false },
  { time: '2:00 PM', available: true, ai: false },
  { time: '2:30 PM', available: true, ai: true },
  { time: '3:00 PM', available: false, ai: false },
  { time: '3:30 PM', available: true, ai: false },
  { time: '4:00 PM', available: true, ai: false },
  { time: '4:30 PM', available: true, ai: false },
];

const treatments = ['General Checkup', 'Invisalign Consultation', 'Veneers', 'Whitening', 'Implants', 'Emergency'];

export default function BookingCalendar() {
  const [ref, isVisible] = useScrollAnimation();
  const [selectedDoctor, setSelectedDoctor] = useState(0);
  const [selectedDate, setSelectedDate] = useState(15);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [consultType, setConsultType] = useState('in-person');

  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const today = 14;

  return (
    <section id="booking" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Easy Scheduling
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Book Your <span className="gradient-text">Appointment</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time availability with AI-recommended optimal slots based on your treatment needs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6 md:p-10 shadow-2xl max-w-5xl mx-auto"
        >
          {/* Consultation Type */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => setConsultType('in-person')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                consultType === 'in-person'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-gray-100 dark:bg-gray-800 text-muted-foreground'
              }`}
            >
              <MapPin className="w-4 h-4" /> In-Person Visit
            </button>
            <button
              onClick={() => setConsultType('virtual')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                consultType === 'virtual'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-gray-100 dark:bg-gray-800 text-muted-foreground'
              }`}
            >
              <Video className="w-4 h-4" /> Virtual Consultation
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left - Doctor & Treatment */}
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-3 block">Select Doctor</label>
                <div className="space-y-2">
                  {doctors.map((doc, i) => (
                    <button
                      key={doc.name}
                      onClick={() => setSelectedDoctor(i)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${
                        selectedDoctor === i
                          ? 'bg-emerald-50 dark:bg-emerald-900/30 border-2 border-emerald-500'
                          : 'bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700'
                      }`}
                    >
                      <span className="text-2xl">{doc.avatar}</span>
                      <div>
                        <div className="text-sm font-semibold">{doc.name}</div>
                        <div className="text-xs text-muted-foreground">{doc.specialty}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground mb-3 block">Treatment Type</label>
                <select
                  value={selectedTreatment}
                  onChange={(e) => setSelectedTreatment(e.target.value)}
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-border text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="">Choose treatment...</option>
                  {treatments.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Center - Calendar */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><ChevronLeft className="w-4 h-4" /></button>
                <span className="font-semibold">June 2026</span>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><ChevronRight className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                  <span key={d} className="text-muted-foreground py-1">{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {/* Offset for starting day */}
                <div /><div />
                {days.map((day) => (
                  <button
                    key={day}
                    onClick={() => day > today && setSelectedDate(day)}
                    disabled={day <= today}
                    className={`aspect-square rounded-lg text-sm font-medium transition-all flex items-center justify-center ${
                      day === selectedDate
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                        : day <= today
                        ? 'text-muted-foreground/40 cursor-not-allowed'
                        : 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-foreground'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Right - Time Slots */}
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-3 block flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Available Times — June {selectedDate}
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`relative p-3 rounded-xl text-sm font-medium transition-all ${
                      selectedTime === slot.time
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : !slot.available
                        ? 'bg-gray-100 dark:bg-gray-800 text-muted-foreground/40 cursor-not-allowed line-through'
                        : 'bg-gray-50 dark:bg-gray-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                    }`}
                  >
                    {slot.time}
                    {slot.ai && slot.available && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center">
                        <Sparkles className="w-2.5 h-2.5 text-white" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
                <span className="w-3 h-3 bg-amber-400 rounded-full inline-flex items-center justify-center"><Sparkles className="w-2 h-2 text-white" /></span>
                AI-Recommended optimal slots
              </p>
            </div>
          </div>

          {/* Book Button */}
          <div className="mt-8 text-center">
            <button
              className={`btn-primary inline-flex items-center gap-2 ${
                !selectedTime ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              disabled={!selectedTime}
            >
              <Calendar className="w-5 h-5" />
              {selectedTime
                ? `Confirm ${consultType === 'virtual' ? 'Virtual' : ''} Appointment — June ${selectedDate} at ${selectedTime}`
                : 'Select a time slot to continue'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
