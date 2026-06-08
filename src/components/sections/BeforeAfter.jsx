import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const categories = ['All', 'Veneers', 'Implants', 'Invisalign', 'Whitening'];

const cases = [
  { id: 1, category: 'Veneers', before: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop', after: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop', title: 'Complete Smile Makeover', desc: '10 porcelain veneers' },
  { id: 2, category: 'Invisalign', before: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop', after: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop', title: 'Invisible Alignment', desc: '14-month treatment' },
  { id: 3, category: 'Whitening', before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&h=300&fit=crop', after: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop', title: 'Professional Whitening', desc: '8 shades brighter' },
  { id: 4, category: 'Implants', before: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop', after: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop', title: 'Full Arch Implants', desc: 'All-on-4 solution' },
  { id: 5, category: 'Veneers', before: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop', after: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop', title: 'Natural Veneers', desc: '6 minimal-prep veneers' },
  { id: 6, category: 'Invisalign', before: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop', after: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop', title: 'Teen Invisalign', desc: '10-month treatment' },
];

function CaseCard({ item }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
        <div className={`absolute inset-0 transition-all duration-700 ${flipped ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}>
          <img src={item.before} alt="Before" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute top-3 left-3 text-xs font-bold bg-white/90 dark:bg-gray-900/90 px-2 py-1 rounded-full">Before</span>
        </div>
        <div className={`absolute inset-0 transition-all duration-700 ${flipped ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <img src={item.after} alt="After" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute top-3 left-3 text-xs font-bold bg-emerald-500 text-white px-2 py-1 rounded-full">After</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
          <h4 className="font-bold text-sm">{item.title}</h4>
          <p className="text-xs text-white/80">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfter() {
  const [ref, isVisible] = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All' ? cases : cases.filter((c) => c.category === activeFilter);

  return (
    <section id="gallery" ref={ref} className="section-padding bg-gradient-to-b from-background to-emerald-50/30 dark:to-emerald-950/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Real Results
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Before &amp; <span className="gradient-text">After</span> Gallery
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hover to reveal stunning transformations. Every smile is a work of art.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-gray-100 dark:bg-gray-800 text-muted-foreground hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((item) => (
              <CaseCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
