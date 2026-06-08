import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, Camera, ArrowRight, RotateCcw } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const treatments = ['Invisalign', 'Veneers', 'Whitening', 'Full Makeover'];

export default function SmileSimulator() {
  const [ref, isVisible] = useScrollAnimation();
  const [uploaded, setUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('Veneers');

  const handleUpload = () => {
    setUploaded(true);
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setResult(true);
    }, 2500);
  };

  const handleReset = () => {
    setUploaded(false);
    setAnalyzing(false);
    setResult(false);
  };

  return (
    <section id="smile-simulator" ref={ref} className="section-padding bg-gradient-to-b from-emerald-50/50 to-background dark:from-emerald-950/20 dark:to-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            AI-Powered
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Smile <span className="gradient-text">Simulator</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Upload a selfie and our AI will show you realistic before &amp; after transformations in seconds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl">
            <AnimatePresence mode="wait">
              {!uploaded ? (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center space-y-6"
                >
                  <div
                    onClick={handleUpload}
                    className="border-2 border-dashed border-emerald-300 dark:border-emerald-700 rounded-2xl p-16 cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 transition-all duration-300 group"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Camera className="w-10 h-10 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold">Upload Your Smile Photo</p>
                        <p className="text-sm text-muted-foreground mt-1">Click to upload or drag & drop • JPG, PNG up to 10MB</p>
                      </div>
                      <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm">
                        <Upload className="w-4 h-4" />
                        Choose Photo
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    {treatments.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTreatment(t)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedTreatment === t
                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                            : 'bg-gray-100 dark:bg-gray-800 text-muted-foreground hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : analyzing ? (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-16 space-y-6"
                >
                  <div className="w-24 h-24 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center relative">
                    <Sparkles className="w-12 h-12 text-emerald-600 animate-pulse" />
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">AI Analyzing Your Smile...</p>
                    <p className="text-muted-foreground mt-2">Mapping facial geometry and designing your {selectedTreatment} result</p>
                  </div>
                  <div className="w-64 mx-auto h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2.5 }}
                      className="h-full gradient-primary rounded-full"
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <span className="text-sm font-medium text-muted-foreground">Before</span>
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <img
                          src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=500&h=375&fit=crop"
                          alt="Before smile"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <span className="text-sm font-medium text-emerald-600">After — {selectedTreatment}</span>
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                        <img
                          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=500&h=375&fit=crop"
                          alt="After smile simulation"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          AI Generated
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#booking" className="btn-primary inline-flex items-center justify-center gap-2">
                      Book Consultation <ArrowRight className="w-4 h-4" />
                    </a>
                    <button onClick={handleReset} className="btn-secondary inline-flex items-center justify-center gap-2">
                      <RotateCcw className="w-4 h-4" /> Try Another Photo
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
