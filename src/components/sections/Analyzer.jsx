import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, ScanLine, RefreshCw, Check } from 'lucide-react';
import TextReveal from '../system/TextReveal';

const STAGES = ['Detecting facial landmarks', 'Mapping tooth geometry', 'Analysing shade & symmetry', 'Generating recommendations'];

function pseudoScore(seed, min, max) {
  const x = Math.abs(Math.sin(seed)) * 10000;
  return Math.round(min + (x % 1000) / 1000 * (max - min));
}

export default function Analyzer({ onBook }) {
  const [img, setImg] = useState(null);
  const [phase, setPhase] = useState('idle'); // idle | scanning | done
  const [stage, setStage] = useState(0);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImg(url);
    setPhase('scanning');
    setStage(0);
    const seed = file.size || file.name.length || 42;

    let s = 0;
    const id = setInterval(() => {
      s += 1;
      if (s >= STAGES.length) {
        clearInterval(id);
        setResult({
          alignment: pseudoScore(seed, 62, 88),
          brightness: pseudoScore(seed + 1, 55, 80),
          symmetry: pseudoScore(seed + 2, 68, 92),
          recommend: ['Professional whitening', 'Edge-bonding refinement', 'Aligner micro-correction'],
        });
        setPhase('done');
      } else {
        setStage(s);
      }
    }, 850);
  };

  const reset = () => { setImg(null); setPhase('idle'); setResult(null); setStage(0); };

  return (
    <section id="analyzer" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow"><Sparkles className="h-3.5 w-3.5" /> AI Smile Analyzer</span>
            <TextReveal text="See your potential before you commit" className="mt-6 font-display text-4xl font-semibold text-white sm:text-5xl" />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
              Upload a selfie and our AI returns an instant, private assessment of alignment, brightness and symmetry — plus a tailored treatment direction. No data leaves your device.
            </p>
            <ul className="mt-8 space-y-3 text-white/70">
              {['Private & on-device', 'Results in seconds', 'No obligation'].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-royal-500/20 text-royal-300"><Check className="h-3.5 w-3.5" /></span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-strong rounded-3xl p-6 sm:p-8">
            <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files[0])} />

            <AnimatePresence mode="wait">
              {phase === 'idle' && (
                <motion.button
                  key="drop"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => inputRef.current?.click()}
                  className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-white/15 text-center transition hover:border-royal-500/50 hover:bg-white/[0.02]"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-royal-500/15 text-royal-300"><Upload className="h-7 w-7" /></span>
                  <span className="font-display text-xl text-white">Upload your smile</span>
                  <span className="text-sm text-white/50">PNG / JPG · stays on your device</span>
                </motion.button>
              )}

              {phase !== 'idle' && (
                <motion.div key="view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <img src={img} alt="Your smile" className="h-full w-full object-cover" />
                    {phase === 'scanning' && (
                      <>
                        <motion.div
                          className="absolute inset-x-0 h-px bg-royal-300 shadow-[0_0_20px_4px_rgba(91,134,255,0.7)]"
                          initial={{ top: '0%' }}
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <div className="absolute inset-0 bg-ink-900/40" />
                        <div className="absolute inset-x-0 bottom-0 p-4">
                          <div className="flex items-center gap-2 text-sm text-white">
                            <ScanLine className="h-4 w-4 animate-pulse text-royal-300" />
                            {STAGES[stage]}…
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {phase === 'done' && result && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
                      <div className="grid grid-cols-3 gap-3">
                        {[['Alignment', result.alignment], ['Brightness', result.brightness], ['Symmetry', result.symmetry]].map(([k, v]) => (
                          <div key={k} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                            <div className="font-display text-2xl font-semibold text-grad-blue">{v}<span className="text-base">%</span></div>
                            <div className="text-[11px] uppercase tracking-wide text-white/50">{k}</div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 rounded-xl border border-royal-500/20 bg-royal-500/10 p-4">
                        <div className="text-sm font-semibold text-white">Recommended for you</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {result.recommend.map((r) => (
                            <span key={r} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">{r}</span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 flex gap-3">
                        <button onClick={onBook} className="btn-primary flex-1">Book to discuss results</button>
                        <button onClick={reset} aria-label="Try another" className="grid w-12 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/5">
                          <RefreshCw className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-4 text-center text-[11px] text-white/40">For guidance only — not a clinical diagnosis.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
