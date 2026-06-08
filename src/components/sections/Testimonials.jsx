import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Play, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const testimonials = [
  {
    name: 'Emily Richardson',
    role: 'Marketing Director',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'Lumina completely transformed my confidence. The Invisalign journey was seamless, and the team made every visit feel like a spa day. My smile has never looked better!',
    treatment: 'Invisalign + Whitening',
    hasVideo: true,
  },
  {
    name: 'David Park',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'I was terrified of dentists for 20 years. Dr. Chen and the team changed everything. The sedation options and gentle approach made me actually look forward to appointments.',
    treatment: 'Full Smile Makeover',
    hasVideo: true,
  },
  {
    name: 'Sophia Martinez',
    role: 'Architect',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'The veneers are absolutely flawless — they look completely natural. People constantly ask me what my secret is. The 3D design preview was spot-on accurate.',
    treatment: '10 Porcelain Veneers',
    hasVideo: false,
  },
  {
    name: 'Marcus Johnson',
    role: 'Chef & Restaurant Owner',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'After losing a tooth in an accident, Dr. Patel gave me an implant that I forget isn\'t my real tooth. The guided surgery was quick and painless. Truly life-changing.',
    treatment: 'Single Implant + Crown',
    hasVideo: true,
  },
  {
    name: 'Aisha Kwame',
    role: 'Financial Analyst',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=faces',
    rating: 5,
    text: 'The whole experience screams luxury without being pretentious. From the booking app to the follow-up care, everything is thoughtful and modern. 11/10 would recommend.',
    treatment: 'Whitening + Bonding',
    hasVideo: false,
  },
];

export default function Testimonials() {
  const [ref, isVisible] = useScrollAnimation();
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" ref={ref} className="section-padding bg-gradient-to-b from-background to-emerald-50/30 dark:to-emerald-950/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Patient Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Real Smiles, Real <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hear from our patients about their transformative experiences at Lumina Dental Studio.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <Quote className="absolute top-6 left-6 w-12 h-12 text-emerald-100 dark:text-emerald-900/50" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="relative z-10"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-lg md:text-xl leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonials[current].avatar}
                      alt={testimonials[current].name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-emerald-200"
                    />
                    <div>
                      <div className="font-bold">{testimonials[current].name}</div>
                      <div className="text-sm text-muted-foreground">{testimonials[current].role}</div>
                      <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{testimonials[current].treatment}</div>
                    </div>
                  </div>

                  {testimonials[current].hasVideo && (
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-sm font-medium hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors">
                      <Play className="w-4 h-4" /> Watch Video
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={prev} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === current ? 'w-6 bg-emerald-500' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  />
                ))}
              </div>
              <button onClick={next} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Mini Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.slice(2).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-gray-800/50 border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-2">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-2">
                <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <div className="text-xs font-semibold">{t.name}</div>
                  <div className="text-[10px] text-muted-foreground">{t.treatment}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
