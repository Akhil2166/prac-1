import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, ZoomIn, ZoomOut, Info } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const models = [
  {
    id: 'implant',
    name: 'Dental Implant',
    description: 'Titanium post fused to jawbone, topped with a custom porcelain crown for permanent tooth replacement.',
    parts: ['Porcelain Crown', 'Abutment', 'Titanium Implant', 'Jawbone Integration'],
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 'aligner',
    name: 'Clear Aligner',
    description: 'Custom-molded SmartTrack material applying gentle, controlled force to shift teeth into ideal alignment.',
    parts: ['SmartTrack Material', 'Pressure Points', 'Attachment Anchors', 'Trim Line'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'crown',
    name: 'Porcelain Crown',
    description: 'CAD/CAM milled zirconia or e.max crown for ultimate strength and natural translucency.',
    parts: ['Outer Glaze', 'Translucent Layer', 'Core Structure', 'Preparation Margin'],
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'veneer',
    name: 'Porcelain Veneer',
    description: 'Ultra-thin (0.3mm) porcelain shell bonded to the front surface for a flawless smile.',
    parts: ['Porcelain Shell', 'Bonding Layer', 'Tooth Preparation', 'Color Matching'],
    color: 'from-emerald-500 to-teal-500',
  },
];

export default function TreatmentVisualizer() {
  const [ref, isVisible] = useScrollAnimation();
  const [activeModel, setActiveModel] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);

  const model = models[activeModel];

  return (
    <section id="visualizer" ref={ref} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
            Interactive 3D
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
            Treatment <span className="gradient-text">Visualizer</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our treatments in interactive 3D. Rotate, zoom, and understand every component.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {/* 3D Viewer */}
          <div className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
            {/* Simulated 3D Model */}
            <motion.div
              animate={{ rotate: rotation }}
              transition={{ type: 'spring', stiffness: 50 }}
              style={{ scale: zoom }}
              className="relative w-64 h-64 flex items-center justify-center"
            >
              <div className={`w-48 h-48 rounded-3xl bg-gradient-to-br ${model.color} opacity-20 absolute blur-2xl`} />
              <div className={`w-40 h-40 rounded-2xl bg-gradient-to-br ${model.color} shadow-2xl flex items-center justify-center`}>
                <svg viewBox="0 0 80 80" className="w-24 h-24 text-white">
                  {activeModel === 0 && (
                    <g fill="currentColor">
                      <rect x="35" y="5" width="10" height="20" rx="3" opacity="0.9" />
                      <rect x="33" y="22" width="14" height="8" rx="2" opacity="0.7" />
                      <rect x="30" y="30" width="20" height="40" rx="4" opacity="0.5" />
                      <ellipse cx="40" cy="72" rx="18" ry="6" opacity="0.3" />
                    </g>
                  )}
                  {activeModel === 1 && (
                    <g fill="currentColor">
                      <path d="M20 40 C20 20 60 20 60 40 C60 60 20 60 20 40 Z" opacity="0.3" />
                      <path d="M22 40 C22 22 58 22 58 40 C58 58 22 58 22 40 Z" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
                      <circle cx="30" cy="35" r="3" opacity="0.6" />
                      <circle cx="40" cy="32" r="3" opacity="0.6" />
                      <circle cx="50" cy="35" r="3" opacity="0.6" />
                    </g>
                  )}
                  {activeModel === 2 && (
                    <g fill="currentColor">
                      <path d="M25 20 L55 20 L50 70 L30 70 Z" rx="5" opacity="0.7" />
                      <ellipse cx="40" cy="18" rx="16" ry="8" opacity="0.9" />
                      <path d="M28 70 L52 70 L50 75 L30 75 Z" opacity="0.4" />
                    </g>
                  )}
                  {activeModel === 3 && (
                    <g fill="currentColor">
                      <path d="M20 30 C20 15 60 15 60 30 L58 65 C58 70 22 70 22 65 Z" opacity="0.4" />
                      <path d="M22 30 C22 17 58 17 58 30 L56 60 C56 64 24 64 24 60 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
                      <path d="M25 28 C25 20 55 20 55 28" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.9" />
                    </g>
                  )}
                </svg>
              </div>
            </motion.div>

            {/* Controls */}
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={() => setRotation(rotation - 45)}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Rotate left"
              >
                <RotateCw className="w-5 h-5 transform -scale-x-100" />
              </button>
              <button
                onClick={() => setRotation(rotation + 45)}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Rotate right"
              >
                <RotateCw className="w-5 h-5" />
              </button>
              <button
                onClick={() => setZoom(Math.min(zoom + 0.2, 1.6))}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
              <button
                onClick={() => setZoom(Math.max(zoom - 0.2, 0.6))}
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            {/* Model Selector */}
            <div className="grid grid-cols-2 gap-3">
              {models.map((m, i) => (
                <button
                  key={m.id}
                  onClick={() => { setActiveModel(i); setRotation(0); setZoom(1); }}
                  className={`p-4 rounded-xl text-left transition-all ${
                    activeModel === i
                      ? 'bg-emerald-50 dark:bg-emerald-900/30 border-2 border-emerald-500 shadow-lg'
                      : 'bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700'
                  }`}
                >
                  <div className="text-sm font-bold">{m.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Click to explore</div>
                </button>
              ))}
            </div>

            {/* Description */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">{model.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{model.description}</p>
                </div>
              </div>
            </div>

            {/* Components */}
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3">Components</h4>
              <div className="space-y-2">
                {model.parts.map((part, i) => (
                  <motion.div
                    key={part}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                  >
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${model.color}`} />
                    <span className="text-sm font-medium">{part}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
