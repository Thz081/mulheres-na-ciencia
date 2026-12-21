// ============================================================
// LABORATÓRIO: 3 mini-experimentos interativos
// 1. Contador Geiger (Marie Curie) — clique para detectar partículas
// 2. Montagem do DNA (Rosalind Franklin) — arrastar bases
// 3. Calculadora de Órbita (Katherine Johnson) — física orbital
// ============================================================

import { useState, useRef, useCallback } from 'react';
import { useReducedMotion } from '@/useReducedMotion';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, Dna, Calculator, ChevronRight, RotateCcw, Check, X } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import OrbitCalculator from '@/components/laboratory/OrbitCalculator';

// ---- EXPERIMENTO 1: CONTADOR GEIGER ----
function GeigerCounter() {
  const [count, setCount] = useState(0);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; type: string }[]>([]);
  const [isActive, setIsActive] = useState(false);
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const THRESHOLD = 20;
  const discovered = count >= THRESHOLD;

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (!isActive) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.detail === 0 ? rect.width / 2 : e.clientX - rect.left;
    const y = e.detail === 0 ? rect.height / 2 : e.clientY - rect.top;
    const types = ['α', 'β', 'γ'];
    const type = types[Math.floor(Math.random() * types.length)];

    setCount(c => c + 1);
    if (reduced) return;
    const id = nextId.current++;
    setParticles(prev => [...prev.slice(-19), { id, x, y, type }]);
  }, [isActive, reduced]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-white text-xl">Contador Geiger</h3>
          <p className="text-white/70 text-sm">Simulação visual de contagem de partículas</p>
        </div>
        <button
          onClick={() => { setIsActive(!isActive); setCount(0); setParticles([]); }}
          className="cosmos-btn text-xs px-4 py-2 inline-flex items-center gap-2"
        >
          {isActive ? <><X size={12} /> Parar</> : <><Atom size={12} /> Iniciar</>}
        </button>
      </div>

      {/* Canvas de detecção */}
      <div
        ref={containerRef}
        className="relative rounded-2xl overflow-hidden"
        style={{
          height: '280px',
          background: isActive
            ? 'radial-gradient(circle at center, rgba(0,191,255,0.05) 0%, rgba(0,0,0,0.9) 100%)'
            : 'rgba(0,0,0,0.5)',
          border: `1px solid ${isActive ? 'rgba(0,191,255,0.3)' : 'rgba(255,255,255,0.1)'}`,
          cursor: isActive ? 'crosshair' : 'default',
          transition: 'all 0.3s ease',
        }}
      >
        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-white/70 text-sm font-mono">Clique em "Iniciar" para começar</p>
          </div>
        )}

        {isActive && (
          <>
            <button type="button" className="absolute inset-0 z-10 cursor-crosshair focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sky-300"
              aria-label="Registrar detecção" onClick={handleClick} />
            {/* Grid de detecção */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'linear-gradient(rgba(0,191,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,0.3) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Instrução */}
            <div className="absolute top-4 left-4 right-4 text-center text-white/70 text-xs font-mono">
              Toque ou pressione Enter para contar
            </div>

            {/* Partículas */}
            <AnimatePresence>
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  aria-hidden="true"
                  onAnimationComplete={() => setParticles(prev => prev.filter(item => item.id !== p.id))}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: [0, 3, 0], opacity: [1, 0.8, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute pointer-events-none"
                  style={{ left: p.x - 20, top: p.y - 20 }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: 'radial-gradient(circle, rgba(0,191,255,0.8) 0%, transparent 70%)',
                      boxShadow: '0 0 20px #00BFFF',
                    }}
                  >
                    <span className="text-[#00BFFF] text-xs font-mono font-bold">{p.type}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

          </>
        )}

        {/* Contador */}
        {isActive && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${count > 0 ? 'bg-[#00BFFF] animate-star-pulse' : 'bg-white/20'}`} />
              <output className="font-mono text-[#00BFFF] text-sm">{count} {count === 1 ? 'partícula detectada' : 'partículas detectadas'}</output>
            </div>
            <div className="w-16 sm:w-32 bg-white/10 rounded-full h-1.5">
              <motion.div
                className="h-full rounded-full bg-[#00BFFF]"
                animate={{ width: `${Math.min((count / THRESHOLD) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Descoberta */}
      <AnimatePresence>
        {discovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="p-4 rounded-xl text-center"
            style={{ background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.3)' }}
          >
            <div className="text-2xl mb-2">⚗️</div>
            <p className="text-[#00BFFF] font-display font-bold mb-1">Meta de 20 detecções alcançada!</p>
            <p className="text-white/60 text-sm">
              Cada interação representa uma detecção simulada. Marie e Pierre Curie estudaram a radiação descoberta por Henri Becquerel.
              <a className="block underline mt-2" href="/cientistas/marie-curie">Conheça a trajetória de Marie Curie</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---- EXPERIMENTO 2: MONTAGEM DO DNA ----
const DNA_PAIRS: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const DNA_COLORS: Record<string, string> = {
  A: '#EF4444', T: '#3B82F6', G: '#10B981', C: '#F59E0B',
};

function DNAAssembly() {
  const sequence = ['A', 'T', 'G', 'C', 'A', 'G', 'T', 'C'];
  const [answers, setAnswers] = useState<(string | null)[]>(Array(sequence.length).fill(null));
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [errors, setErrors] = useState<boolean[]>(Array(sequence.length).fill(false));

  const handleSelect = (index: number, base: string) => {
    const correct = DNA_PAIRS[sequence[index]];
    const newAnswers = [...answers];
    const newErrors = [...errors];
    newAnswers[index] = base;
    newErrors[index] = base !== correct;
    setFeedback(`Linha ${index + 1}. ${newErrors[index] ? 'Tente de novo.' : 'Correto!'}`);
    setAnswers(newAnswers);
    setErrors(newErrors);

    if (newAnswers.every((a, i) => a === DNA_PAIRS[sequence[i]])) {
      setCompleted(true);
    }
  };

  const reset = () => {
    setAnswers(Array(sequence.length).fill(null));
    setErrors(Array(sequence.length).fill(false));
    setFeedback("");
    setCompleted(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-white text-xl">Montagem do DNA</h3>
          <p className="text-white/70 text-sm">Complete a hélice dupla como Rosalind Franklin</p>
        </div>
        <button onClick={reset} className="cosmos-btn text-xs px-4 py-2 inline-flex items-center gap-2">
          <RotateCcw size={12} /> Reiniciar
        </button>
      </div>

      <div className="rounded-2xl p-2 sm:p-6" style={{ background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.2)' }}>
        {/* Regra de pareamento */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {Object.entries(DNA_PAIRS).map(([base, pair]) => (
            <div key={base} className="text-center">
              <span className="font-mono font-bold" style={{ color: DNA_COLORS[base] }}>{base}</span>
              <span className="text-white/70 mx-1">→</span>
              <span className="font-mono font-bold" style={{ color: DNA_COLORS[pair] }}>{pair}</span>
            </div>
          ))}
        </div>

        <p role="status" className="mb-3 text-sm text-white">
          {completed ? 'Atividade concluída!' : feedback}
        </p>
        {/* Sequência */}
        <div className="flex flex-col gap-3">
          {sequence.map((base, i) => (
            <div key={i} role="group" aria-label={`Linha ${i + 1}, ${base}`} className="flex flex-wrap items-center gap-1 sm:gap-4">
              {/* Base original */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-lg flex-shrink-0"
                style={{ backgroundColor: `${DNA_COLORS[base]}20`, color: DNA_COLORS[base], border: `1px solid ${DNA_COLORS[base]}40` }}
              >
                {base}
              </div>

              {/* Linha de conexão */}
              <div className="flex-1 h-px bg-white/10 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                </div>
              </div>

              {/* Opções */}
              <div className="flex gap-1 flex-shrink-0">
                {['A', 'T', 'G', 'C'].map((option) => (
                  <button
                    key={option}
                    aria-pressed={answers[i] === option}
                    onClick={() => handleSelect(i, option)}
                    disabled={completed}
                    className="w-10 h-11 rounded-lg font-mono font-bold text-sm transition-all"
                    style={{
                      backgroundColor: answers[i] === option
                        ? errors[i] ? 'rgba(239,68,68,0.3)' : `${DNA_COLORS[option]}30`
                        : 'rgba(255,255,255,0.05)',
                      color: answers[i] === option
                        ? errors[i] ? '#EF4444' : DNA_COLORS[option]
                        : 'rgba(255,255,255,0.75)',
                      border: `1px solid ${answers[i] === option
                        ? errors[i] ? 'rgba(239,68,68,0.5)' : `${DNA_COLORS[option]}50`
                        : 'rgba(255,255,255,0.1)'}`,
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {/* Feedback */}
              <div className="w-6 flex-shrink-0">
                {answers[i] !== null && (
                  errors[i]
                    ? <X size={16} className="text-[#EF4444]" />
                    : <Check size={16} className="text-[#4ADE80]" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-xl text-center"
            style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.3)' }}
          >
            <div className="text-2xl mb-2">🧬</div>
            <p className="text-[#A855F7] font-display font-bold mb-1">Hélice Dupla Completa!</p>
            <p className="text-white/60 text-sm">
              <a className="underline" href="/cientistas/rosalind-franklin">Conheça a pesquisa de Rosalind Franklin</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---- MAIN LABORATORY ----
const EXPERIMENTS = [
  {
    id: 'geiger',
    title: 'Contador Geiger',
    subtitle: 'Marie Curie · Radioatividade',
    icon: <Atom size={20} />,
    color: '#00BFFF',
    component: GeigerCounter,
  },
  {
    id: 'dna',
    title: 'Montagem do DNA',
    subtitle: 'Rosalind Franklin · Biologia Molecular',
    icon: <Dna size={20} />,
    color: '#A855F7',
    component: DNAAssembly,
  },
  {
    id: 'orbit',
    title: 'Calculadora de Órbita',
    subtitle: 'Katherine Johnson · Astrofísica',
    icon: <Calculator size={20} />,
    color: '#FBBF24',
    component: () => <OrbitCalculator />,
  },
];

export default function Laboratory() {
  const [activeExp, setActiveExp] = useState('geiger');
  const ActiveComponent = EXPERIMENTS.find((e) => e.id === activeExp)?.component || GeigerCounter;
  const activeData = EXPERIMENTS.find((e) => e.id === activeExp)!;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Header */}
      <div className="pt-32 pb-12 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="font-mono text-[#00BFFF] text-xs tracking-widest uppercase mb-4 block">
            Ciência na Prática
          </span>
          <h1 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Laboratório
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Experimentos interativos inspirados nas descobertas das maiores cientistas da história.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-16">
        {/* Experiment selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {EXPERIMENTS.map((exp) => (
            <button
              key={exp.id}
              onClick={() => setActiveExp(exp.id)}
              aria-pressed={activeExp === exp.id}
              className="p-4 rounded-xl text-left transition-all"
              style={{
                background: activeExp === exp.id ? `${exp.color}10` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${activeExp === exp.id ? exp.color + '40' : 'rgba(255,255,255,0.08)'}`,
                boxShadow: activeExp === exp.id ? `0 0 20px ${exp.color}15` : 'none',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${exp.color}20`, color: exp.color }}
                >
                  {exp.icon}
                </div>
                <ChevronRight
                  size={14}
                  className="ml-auto transition-transform"
                  style={{
                    color: exp.color,
                    transform: activeExp === exp.id ? 'rotate(90deg)' : 'none',
                  }}
                />
              </div>
              <p className="font-display font-bold text-white text-sm">{exp.title}</p>
              <p className="text-white/70 text-xs mt-0.5">{exp.subtitle}</p>
            </button>
          ))}
        </div>

        {/* Active experiment */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeExp}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="cosmos-card rounded-2xl p-3 sm:p-6"
            style={{ borderColor: `${activeData.color}20` }}
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}
