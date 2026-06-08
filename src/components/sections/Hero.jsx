import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-300/5 rounded-full blur-3xl animate-glow" />
        
        {/* Floating Tooth Icons */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-emerald-200/20 dark:text-emerald-800/20"
            style={{ left: `${15 + i * 18}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-12 md:h-12" fill="currentColor">
              <path d="M12 2C8 2 5 5 5 9c0 3 1.5 5 3 7 1 1.5 2 3 2 5h4c0-2 1-3.5 2-5 1.5-2 3-4 3-7 0-4-3-7-7-7z" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium"
          >
            <Sparkles className="w-4 h-4" />
            Award-Winning Dental Excellence
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-balance">
            Redefining Beautiful Smiles with{' '}
            <span className="gradient-text">Advanced Technology</span>
            {' '}&amp; Compassion
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Experience luxury dentistry where cutting-edge AI diagnostics, 
            3D smile design, and personalized care converge to create your 
            perfect smile.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Book Your Smile Consultation
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#smile-simulator"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Virtual Smile Assessment
            </motion.a>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 pt-4">
            {[
              { value: '15+', label: 'Years Excellence' },
              { value: '12K+', label: 'Happy Smiles' },
              { value: '98%', label: 'Satisfaction' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right - 3D Smile Visual */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-lg mx-auto">
            {/* Glowing Circle */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400/20 via-teal-300/10 to-cyan-400/20 animate-glow" />
            
            {/* Main Image/Visual */}
            <div className="absolute inset-8 rounded-full overflow-hidden shadow-2xl shadow-emerald-500/20 border-4 border-white/50 dark:border-gray-700/50">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=600&fit=crop&crop=faces"
                alt="Beautiful smile"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Cards */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-4 top-1/4 glass-card rounded-xl p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs font-semibold">AI Analysis</div>
                  <div className="text-[10px] text-muted-foreground">Ready in 30s</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-4 bottom-1/4 glass-card rounded-xl p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <div className="text-yellow-500 text-lg">★★★★★</div>
                <div className="text-xs font-semibold">4.98/5</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </div>
      </motion.div>
    </section>
  );
}
