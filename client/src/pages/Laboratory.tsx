// ============================================================
// LABORATÓRIO: 3 mini-experimentos interativos
// 1. Contador Geiger (Marie Curie) — clique para detectar partículas
// 2. Montagem do DNA (Rosalind Franklin) — arrastar bases
// 3. Calculadora de Órbita (Katherine Johnson) — física orbital
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, Dna, Calculator, ChevronRight, RotateCcw, Check, X } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CurieLab from '@/components/laboratory/CurieLab';
import DNAPuzzle from '@/components/laboratory/DNAPuzzle';
import OrbitCalculator from '@/components/laboratory/OrbitCalculator';

// ---- EXPERIMENTO 1: CONTADOR GEIGER ----
function GeigerCounter() {
  const [count, setCount] = useState(0);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; type: string }[]>([]);
  const [isActive, setIsActive] = useState(false);
  const [beeps, setBeeps] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const THRESHOLD = 20;
  const discovered = count >= THRESHOLD;

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (!isActive) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const types = ['α', 'β', 'γ'];
    const type = types[Math.floor(Math.random() * types.length)];

    setParticles((prev) => [...prev.slice(-20), { id: nextId.current++, x, y, type }]);
    setCount((c) => c + 1);
    setBeeps((b) => [...b.slice(-5), Date.now()]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== nextId.current - 1));
    }, 1000);
  }, [isActive]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-bold text-white text-xl">Contador Geiger</h3>
          <p className="text-white/40 text-sm">Detecte partículas radioativas como Marie Curie</p>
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
        onClick={handleClick}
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
            <p className="text-white/30 text-sm font-mono">Clique em "Iniciar" para começar</p>
          </div>
        )}

        {isActive && (
          <>
            {/* Grid de detecção */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'linear-gradient(rgba(0,191,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,0.3) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Instrução */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/40 text-xs font-mono">
              Clique para detectar partículas
            </div>

            {/* Partículas */}
            <AnimatePresence>
              {particles.map((p) => (
                <motion.div
                  key={p.id}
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

            {/* Beep visual */}
            <AnimatePresence>
              {beeps.slice(-1).map((b) => (
                <motion.div
                  key={b}
                  initial={{ scale: 0, opacity: 0.8 }}
                  animate={{ scale: 4, opacity: 0 }}
                  exit={{}}
                  transition={{ duration: 0.5 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#00BFFF] pointer-events-none"
                />
              ))}
            </AnimatePresence>
          </>
        )}

        {/* Contador */}
        {isActive && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${count > 0 ? 'bg-[#00BFFF] animate-star-pulse' : 'bg-white/20'}`} />
              <span className="font-mono text-[#00BFFF] text-sm">{count} partículas detectadas</span>
            </div>
            <div className="w-32 bg-white/10 rounded-full h-1.5">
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
            <p className="text-[#00BFFF] font-display font-bold mb-1">Rádio Detectado!</p>
            <p className="text-white/60 text-sm">
              Você detectou {count} partículas — assim Marie Curie descobriu a radioatividade em 1898.
              Ela fez isso processando 1 tonelada de pechblenda por 4 anos.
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
  const [answers, setAnswers] = useState<(string | null)[]>(Array(8).fill(null));
  const [completed, setCompleted] = useState(false);
  const [errors, setErrors] = useState<boolean[]>(Array(8).fill(false));

  const handleSelect = (index: number, base: string) => {
    const correct = DNA_PAIRS[sequence[index]];
    const newAnswers = [...answers];
    const newErrors = [...errors];
    newAnswers[index] = base;
    newErrors[index] = base !== correct;
    setAnswers(newAnswers);
    setErrors(newErrors);

    if (newAnswers.every((a, i) => a === DNA_PAIRS[sequence[i]])) {
      setCompleted(true);
    }
  };

  const reset = () => {
    setAnswers(Array(8).fill(null));
    setErrors(Array(8).fill(false));
    setCompleted(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-bold text-white text-xl">Montagem do DNA</h3>
          <p className="text-white/40 text-sm">Complete a hélice dupla como Rosalind Franklin</p>
        </div>
        <button onClick={reset} className="cosmos-btn text-xs px-4 py-2 inline-flex items-center gap-2">
          <RotateCcw size={12} /> Reiniciar
        </button>
      </div>

      <div className="rounded-2xl p-6" style={{ background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.2)' }}>
        {/* Regra de pareamento */}
        <div className="flex justify-center gap-4 mb-6">
          {Object.entries(DNA_PAIRS).map(([base, pair]) => (
            <div key={base} className="text-center">
              <span className="font-mono font-bold" style={{ color: DNA_COLORS[base] }}>{base}</span>
              <span className="text-white/30 mx-1">→</span>
              <span className="font-mono font-bold" style={{ color: DNA_COLORS[pair] }}>{pair}</span>
            </div>
          ))}
        </div>

        {/* Sequência */}
        <div className="flex flex-col gap-3">
          {sequence.map((base, i) => (
            <div key={i} className="flex items-center gap-4">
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
              <div className="flex gap-2 flex-shrink-0">
                {['A', 'T', 'G', 'C'].map((option) => (
                  <button
                    key={option}
                    onClick={() => handleSelect(i, option)}
                    disabled={completed}
                    className="w-9 h-9 rounded-lg font-mono font-bold text-sm transition-all"
                    style={{
                      backgroundColor: answers[i] === option
                        ? errors[i] ? 'rgba(239,68,68,0.3)' : `${DNA_COLORS[option]}30`
                        : 'rgba(255,255,255,0.05)',
                      color: answers[i] === option
                        ? errors[i] ? '#EF4444' : DNA_COLORS[option]
                        : 'rgba(255,255,255,0.4)',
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
              Você montou o DNA! Rosalind Franklin descobriu essa estrutura em 1952 com a Photo 51 —
              a imagem de raios-X mais importante da história da biologia.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---- EXPERIMENTO 3: CALCULADORA DE ÓRBITA (OLD) ----
function OldOrbitCalculator() {
  const [altitude, setAltitude] = useState(400); // km
  const [mass, setMass] = useState(100000); // kg
  const [calculated, setCalculated] = useState(false);
  const [result, setResult] = useState({ velocity: 0, period: 0, energy: 0 });

  const G = 6.674e-11;
  const M_EARTH = 5.972e24;
  const R_EARTH = 6371000;

  const calculate = () => {
    const r = R_EARTH + altitude * 1000;
    const velocity = Math.sqrt(G * M_EARTH / r);
    const period = (2 * Math.PI * r) / velocity;
    const energy = -G * M_EARTH * mass / (2 * r);

    setResult({
      velocity: Math.round(velocity),
      period: Math.round(period / 60),
      energy: Math.round(energy / 1e9),
    });
    setCalculated(true);
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-display font-bold text-white text-xl">Calculadora de Órbita</h3>
        <p className="text-white/40 text-sm">Calcule trajetórias como Katherine Johnson</p>
      </div>

      <div className="rounded-2xl p-6" style={{ background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.2)' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {/* Altitude */}
          <div>
            <label className="text-white/60 text-sm font-mono mb-2 block">
              Altitude: <span className="text-[#FBBF24]">{altitude} km</span>
            </label>
            <input
              type="range"
              min={200}
              max={36000}
              value={altitude}
              onChange={(e) => { setAltitude(Number(e.target.value)); setCalculated(false); }}
              className="w-full accent-yellow-400"
            />
            <div className="flex justify-between text-white/20 text-xs mt-1">
              <span>200 km (ISS)</span>
              <span>36000 km (GEO)</span>
            </div>
          </div>

          {/* Massa */}
          <div>
            <label className="text-white/60 text-sm font-mono mb-2 block">
              Massa: <span className="text-[#FBBF24]">{(mass / 1000).toFixed(0)} toneladas</span>
            </label>
            <input
              type="range"
              min={1000}
              max={500000}
              step={1000}
              value={mass}
              onChange={(e) => { setMass(Number(e.target.value)); setCalculated(false); }}
              className="w-full accent-yellow-400"
            />
            <div className="flex justify-between text-white/20 text-xs mt-1">
              <span>1 ton</span>
              <span>500 ton</span>
            </div>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { label: 'ISS', alt: 408, mass: 420000 },
            { label: 'Apollo 11', alt: 185, mass: 45000 },
            { label: 'GPS', alt: 20200, mass: 2000 },
            { label: 'Geoestacionária', alt: 35786, mass: 5000 },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => { setAltitude(preset.alt); setMass(preset.mass); setCalculated(false); }}
              className="px-3 py-1 rounded-full text-xs font-mono transition-all"
              style={{
                backgroundColor: 'rgba(251,191,36,0.1)',
                color: '#FBBF24',
                border: '1px solid rgba(251,191,36,0.2)',
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <button
          onClick={calculate}
          className="w-full cosmos-btn inline-flex items-center justify-center gap-2 text-sm"
        >
          <Calculator size={14} />
          CALCULAR TRAJETÓRIA
        </button>
      </div>

      <AnimatePresence>
        {calculated && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-6"
            style={{ background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.3)' }}
          >
            <p className="text-[#FBBF24] font-mono text-xs uppercase tracking-widest mb-4">Resultados</p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Velocidade Orbital', value: `${result.velocity.toLocaleString()} m/s`, sub: `${(result.velocity * 3.6).toFixed(0)} km/h` },
                { label: 'Período Orbital', value: `${result.period} min`, sub: `${(result.period / 60).toFixed(1)} horas` },
                { label: 'Energia Total', value: `${result.energy} GJ`, sub: 'energia mecânica' },
              ].map((r) => (
                <div key={r.label} className="text-center">
                  <div className="font-display font-bold text-[#FBBF24] text-lg">{r.value}</div>
                  <div className="text-white/40 text-xs mt-0.5">{r.label}</div>
                  <div className="text-white/20 text-xs">{r.sub}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-white/50 text-xs text-center">
                Katherine Johnson calculou trajetórias como essa manualmente — sem computadores — para o programa Apollo.
                John Glenn se recusou a voar sem que ela verificasse os cálculos do computador.
              </p>
            </div>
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
              <p className="text-white/40 text-xs mt-0.5">{exp.subtitle}</p>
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
            className="cosmos-card rounded-2xl p-6"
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
