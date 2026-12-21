import { useReducedMotion } from "@/useReducedMotion";
// ============================================================
// CIENTISTA INDIVIDUAL: Página imersiva com 7 seções
// Comportamento especial para Marie Curie (modo laboratório noturno)
// ============================================================

import { useState, useEffect, useRef } from 'react';
import { useRoute, useLocation } from 'wouter';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Award, Lock, Unlock, ChevronRight, Atom, Dna, Calculator } from 'lucide-react';
import { getScientistBySlug, scientists } from '@/data/scientists';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import NightLaboratory from '@/components/marie-curie/NightLaboratory';
import GlowingFrascos from '@/components/marie-curie/GlowingFrascos';
import NobelBadge from '@/components/marie-curie/NobelBadge';

// ---- HERO SECTION ----
function ScientistHero({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  const reduced = useReducedMotion();
  if (!scientist) return null;
  const isMarie = scientist.slug === 'marie-curie';

  return (
    <section className="relative h-screen flex items-end overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${scientist.imageUrl})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, ${scientist.glowColor}20 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.95) 100%)`,
        }}
      />

      {/* Partículas temáticas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 1 + 'px',
              height: Math.random() * 4 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              backgroundColor: scientist.glowColor,
            }}
            animate={{
              y: [0, -Math.random() * 300 - 100],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: reduced ? 0 : Infinity,
              delay: Math.random() * 6,
            }}
          />
        ))}
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-16 w-full">
        {/* Back button */}
        <a href="/cientistas">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors text-sm"
          >
            <ArrowLeft size={14} />
            <span className="font-mono">Todas as Cientistas</span>
          </motion.div>
        </a>

        {/* Awards badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {scientist.awards.slice(0, 3).map((award, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.3, type: 'spring' }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 badge-shine"
              style={{
                backgroundColor: `${scientist.glowColor}15`,
                border: `1px solid ${scientist.glowColor}40`,
              }}
            >
              <Award size={10} style={{ color: scientist.glowColor }} />
              <span className="text-xs font-mono" style={{ color: scientist.glowColor }}>
                {award.name} {award.year}
              </span>
            </motion.div>
          ))}
          {isMarie && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 badge-shine"
              style={{ backgroundColor: '#F59E0B20', border: '1px solid #F59E0B60' }}
            >
              <span className="text-xs font-mono text-[#F59E0B]">👑 2× Nobel — Única na História</span>
            </motion.div>
          )}
        </div>

        {/* Nome */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-white mb-3"
          style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
        >
          {scientist.name}
        </motion.h1>

        {/* Meta */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 mb-4"
        >
          <span className="font-mono text-sm" style={{ color: scientist.glowColor }}>
            {scientist.birthYear} — {scientist.deathYear || 'presente'}
          </span>
          <span className="text-white/30">·</span>
          <span className="text-white/60 text-sm">{scientist.nationality}</span>
          <span className="text-white/30">·</span>
          <span className="text-white/60 text-sm">{scientist.field}</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-white/70 text-lg max-w-2xl italic leading-relaxed"
        >
          "{scientist.tagline}"
        </motion.p>
      </div>
    </section>
  );
}

// ---- BIO SECTION ----
function BioSection({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  if (!scientist) return null;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-xs tracking-widest uppercase mb-4 block" style={{ color: scientist.glowColor }}>
              Quem Foi Ela
            </span>
            <h2 className="font-display font-bold text-white text-3xl mb-8">
              A História por Trás da Descoberta
            </h2>

            <div className="flex flex-col gap-6">
              {scientist.bio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.15 + 0.2 }}
                  className="text-white/70 leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Timeline pessoal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-mono text-xs tracking-widest uppercase mb-4 block text-white/40">
              Marcos da Vida
            </span>
            <div className="relative">
              {/* Linha vertical */}
              <div
                className="absolute left-4 top-0 bottom-0 w-px"
                style={{ background: `linear-gradient(to bottom, ${scientist.glowColor}, transparent)` }}
              />

              <div className="flex flex-col gap-6 pl-12">
                {[
                  { year: scientist.birthYear, event: `Nascimento em ${scientist.nationality.split('-')[0]}` },
                  ...scientist.awards.map((a) => ({ year: a.year, event: a.name })),
                  ...(scientist.deathYear ? [{ year: scientist.deathYear, event: 'Legado eterno' }] : []),
                ].sort((a, b) => a.year - b.year).slice(0, 6).map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.1 + 0.4 }}
                    className="relative"
                  >
                    <div
                      className="absolute -left-8 top-1 w-3 h-3 rounded-full border-2"
                      style={{
                        backgroundColor: scientist.glowColor + '30',
                        borderColor: scientist.glowColor,
                        boxShadow: `0 0 8px ${scientist.glowColor}`,
                      }}
                    />
                    <span className="font-mono text-xs mb-1 block" style={{ color: scientist.glowColor }}>
                      {item.year}
                    </span>
                    <p className="text-white/60 text-sm">{item.event}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---- DISCOVERY SECTION ----
function DiscoverySection({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  if (!scientist) return null;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const isMarie = scientist.slug === 'marie-curie';
  const isRosalind = scientist.slug === 'rosalind-franklin';
  const isKatherine = scientist.slug === 'katherine-johnson';

  return (
    <section ref={ref} className="py-24 bg-[#0A0A1A] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs tracking-widest uppercase mb-4 block" style={{ color: scientist.glowColor }}>
            A Grande Descoberta
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
            {scientist.mainDiscovery.split('.')[0]}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visualização animada */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            {isMarie && <AtomVisualization color={scientist.glowColor} />}
            {isRosalind && <DNAVisualization color={scientist.glowColor} />}
            {isKatherine && <OrbitVisualization color={scientist.glowColor} />}
            {!isMarie && !isRosalind && !isKatherine && (
              <GenericVisualization scientist={scientist} />
            )}
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/70 leading-relaxed text-lg mb-6">
              {scientist.mainDiscovery}
            </p>

            {/* Experimentos */}
            <div className="flex flex-col gap-3">
              {scientist.experiments.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.4 }}
                  className="cosmos-card rounded-xl p-4 flex items-center gap-3"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${scientist.glowColor}20` }}
                  >
                    {exp.type === 'game' ? <Calculator size={14} style={{ color: scientist.glowColor }} /> :
                     exp.type === 'interactive' ? <Atom size={14} style={{ color: scientist.glowColor }} /> :
                     <Dna size={14} style={{ color: scientist.glowColor }} />}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{exp.title}</p>
                    <p className="text-white/40 text-xs">{exp.description}</p>
                  </div>
                  <a href="/laboratorio" className="ml-auto">
                    <ChevronRight size={14} className="text-white/30 hover:text-white transition-colors" />
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---- GENDER BARRIERS SECTION ----
function GenderBarriersSection({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  if (!scientist) return null;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-black to-black" />

      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <span className="font-mono text-[#EF4444] text-xs tracking-widest uppercase mb-4 block">
            Gênero & Ciência
          </span>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl">
            As Barreiras que Ela Quebrou
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Barreiras */}
          <div className="flex flex-col gap-4">
            {scientist.genderBarriers.map((barrier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-xl"
                style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.15)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#EF4444] mt-2 flex-shrink-0" />
                <p className="text-white/70 text-sm leading-relaxed">{barrier}</p>
              </motion.div>
            ))}
          </div>

          {/* Quote de discriminação */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <div className="relative p-8 rounded-2xl" style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              <div className="text-6xl text-[#EF4444]/20 font-display font-bold leading-none mb-4">"</div>
              <p className="text-white/80 text-lg italic leading-relaxed mb-4">
                {scientist.quote}
              </p>
              <p className="text-[#EF4444]/60 text-sm font-mono">— {scientist.name}</p>
            </div>

            {/* Comparação */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl" style={{ background: 'rgba(0,191,255,0.05)', border: '1px solid rgba(0,191,255,0.15)' }}>
                <p className="text-[#00BFFF] text-xs font-mono mb-2 uppercase tracking-wider">O que ela fez</p>
                <p className="text-white/70 text-sm">{scientist.mainDiscovery.split('.')[0]}</p>
              </div>
              <div className="p-4 rounded-xl" style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)' }}>
                <p className="text-[#EF4444] text-xs font-mono mb-2 uppercase tracking-wider">Como foi tratada</p>
                <p className="text-white/70 text-sm">{scientist.genderBarriers[0]}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---- LEGACY SECTION ----
function LegacySection({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  if (!scientist) return null;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const isMarie = scientist.slug === 'marie-curie';

  return (
    <section ref={ref} className="py-24 bg-[#0A0A1A]">
      <div className="max-w-6xl mx-auto px-4">
        {isMarie && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="text-center mb-12 p-8 rounded-2xl badge-shine"
            style={{ background: 'rgba(245,158,11,0.05)', border: '2px solid rgba(245,158,11,0.3)' }}
          >
            <div className="text-4xl mb-3">👑</div>
            <h3 className="font-display font-bold text-[#F59E0B] text-2xl mb-2">A GOAT da Ciência</h3>
            <p className="text-white/60 max-w-2xl mx-auto">
              Dois Nobels em ciências diferentes. Pioneira em radioatividade. Salvou vidas na WWI. Nenhuma outra pessoa fez isso. Marie Curie não é apenas a maior cientista mulher — ela é uma das maiores cientistas da história, ponto.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Prêmios */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
          >
            <h3 className="font-display font-bold text-white text-xl mb-6">Prêmios e Reconhecimentos</h3>
            <div className="flex flex-col gap-4">
              {scientist.awards.map((award, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className="cosmos-card rounded-xl p-4"
                >
                  <div className="flex items-start gap-3">
                    <Award size={16} style={{ color: scientist.glowColor }} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold text-sm">{award.name}</p>
                      <p className="font-mono text-xs mt-0.5 mb-1" style={{ color: scientist.glowColor }}>{award.year}</p>
                      {award.description && <p className="text-white/40 text-xs">{award.description}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Legado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-display font-bold text-white text-xl mb-6">O Mundo Hoje Graças a Ela</h3>
            <div
              className="p-6 rounded-2xl h-full"
              style={{ background: `${scientist.glowColor}08`, border: `1px solid ${scientist.glowColor}20` }}
            >
              <p className="text-white/70 leading-relaxed">{scientist.legacy}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---- SECRET SECTION ----
function SecretSection({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  const reduced = useReducedMotion();
  if (!scientist) return null;
  const [unlocked, setUnlocked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-24 bg-black">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.div
                key="locked"
                exit={{ opacity: 0, scale: 0.9 }}
                className="cosmos-card rounded-2xl p-12 cursor-pointer group"
                onClick={() => setUnlocked(true)}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 2, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
                  className="text-5xl mb-4"
                >
                  🔒
                </motion.div>
                <h3 className="font-display font-bold text-white text-xl mb-2">Segredo Bloqueado</h3>
                <p className="text-white/40 text-sm">Clique para desbloquear o segredo de {scientist.name}</p>
                <div className="mt-4 flex items-center justify-center gap-2 text-white/30 text-xs font-mono">
                  <Lock size={12} />
                  Curiosidade secreta disponível
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="unlocked"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl p-12"
                style={{
                  background: `${scientist.glowColor}08`,
                  border: `1px solid ${scientist.glowColor}30`,
                }}
              >
                <motion.div
                  initial={{ rotate: -10 }}
                  animate={{ rotate: 0 }}
                  className="text-5xl mb-4"
                >
                  🔓
                </motion.div>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Unlock size={14} style={{ color: scientist.glowColor }} />
                  <span className="font-mono text-xs uppercase tracking-widest" style={{ color: scientist.glowColor }}>
                    Segredo Desbloqueado
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-4">Curiosidade</h3>
                <p className="text-white/70 leading-relaxed mb-6">{scientist.funFact}</p>
                <div className="border-t border-white/10 pt-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-white/30 mb-3">Fato Secreto</p>
                  <p className="text-white/60 leading-relaxed italic">{scientist.secretFact}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ---- VISUALIZAÇÕES ANIMADAS ----
function AtomVisualization({ color }: { color: string }) {
  const reduced = useReducedMotion();
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Núcleo */}
      <div
        className="absolute w-12 h-12 rounded-full animate-radioactive z-10"
        style={{ backgroundColor: color, boxShadow: `0 0 30px ${color}` }}
      />
      {/* Órbitas */}
      {[60, 90, 120].map((r, i) => (
        <div
          key={i}
          className="absolute rounded-full border"
          style={{
            width: r * 2 + 'px',
            height: r * 2 + 'px',
            borderColor: color + '40',
            transform: `rotate(${i * 60}deg)`,
          }}
        >
          <motion.div
            className="absolute w-4 h-4 rounded-full"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 10px ${color}`,
              top: '-8px',
              left: '50%',
              marginLeft: '-8px',
            }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3 + i, repeat: reduced ? 0 : Infinity, ease: 'linear' }}
          />
        </div>
      ))}
    </div>
  );
}

function DNAVisualization({ color }: { color: string }) {
  return (
    <div className="relative w-64 h-64 flex items-center justify-center overflow-hidden">
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663427829672/MJJG3bn6kPnd4WvC8Ncr2w/dna-helix-F898wcjfETFR7TfDa93dug.webp"
        alt="DNA Helix"
        className="w-full h-full object-cover rounded-2xl"
        style={{ filter: `hue-rotate(${color === '#A855F7' ? '0deg' : '180deg'})` }}
      />
      <div
        className="absolute inset-0 rounded-2xl"
        style={{ background: `radial-gradient(circle, transparent 40%, ${color}20 100%)` }}
      />
    </div>
  );
}

function OrbitVisualization({ color }: { color: string }) {
  const reduced = useReducedMotion();
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      {/* Terra */}
      <div
        className="absolute w-16 h-16 rounded-full"
        style={{ backgroundColor: '#1a4a8a', boxShadow: '0 0 20px #1a4a8a' }}
      />
      {/* Órbita */}
      <div
        className="absolute w-56 h-56 rounded-full border"
        style={{ borderColor: color + '30' }}
      />
      {/* Foguete */}
      <motion.div
        className="absolute"
        style={{ width: '56px', height: '56px' }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 8, repeat: reduced ? 0 : Infinity, ease: 'linear' }}
      >
        <div
          className="absolute w-4 h-4 rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
            top: '0px',
            left: '50%',
            marginLeft: '-8px',
          }}
        />
      </motion.div>
      {/* Trajetória */}
      <motion.div
        className="absolute w-56 h-56 rounded-full border-2 border-dashed"
        style={{ borderColor: color + '40' }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: reduced ? 0 : Infinity, ease: 'linear' }}
      />
    </div>
  );
}

function GenericVisualization({ scientist }: { scientist: ReturnType<typeof getScientistBySlug> }) {
  const reduced = useReducedMotion();
  if (!scientist) return null;
  return (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <div
        className="w-32 h-32 rounded-full animate-glow-pulse"
        style={{
          background: `radial-gradient(circle, ${scientist.glowColor}40, ${scientist.glowColor}10)`,
          boxShadow: `0 0 60px ${scientist.glowColor}40`,
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-4xl font-display font-bold" style={{ color: scientist.glowColor }}>
          {scientist.name.split(' ')[0][0]}
        </span>
      </div>
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{ backgroundColor: scientist.glowColor }}
          animate={{
            x: [0, Math.cos(i * 45 * Math.PI / 180) * 80],
            y: [0, Math.sin(i * 45 * Math.PI / 180) * 80],
            opacity: [1, 0],
          }}
          transition={{
            duration: 2,
            repeat: reduced ? 0 : Infinity,
            delay: i * 0.25,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

// ---- MAIN PAGE ----
export default function ScientistDetail() {
  const reduced = useReducedMotion();
  const [match, params] = useRoute('/cientistas/:slug');
  const [isMarieLab, setIsMarieLab] = useState(false);
  const [labDone, setLabDone] = useState(false);

  const scientist = match && params?.slug ? getScientistBySlug(params.slug) : null;
  const isMarie = scientist?.slug === 'marie-curie';

  useEffect(() => {
    if (!isMarie || reduced) {
      setIsMarieLab(false);
      setLabDone(false);
      return;
    }
    if (isMarie) {
      setIsMarieLab(true);
      const timer = setTimeout(() => {
        setIsMarieLab(false);
        setLabDone(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isMarie, reduced]);

  if (!scientist) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/40 font-mono mb-4">Cientista não encontrada</p>
          <a href="/cientistas">
            <button className="cosmos-btn text-xs">Ver todas</button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Marie Curie: Modo Laboratório Noturno */}
      <AnimatePresence>
        {isMarieLab && <NightLaboratory />}
      </AnimatePresence>

      {/* Frascos brilhando na página */}
      {isMarie && labDone && <GlowingFrascos />}

      <Navbar />
      <ScientistHero scientist={scientist} />
      <BioSection scientist={scientist} />
      <DiscoverySection scientist={scientist} />
      <GenderBarriersSection scientist={scientist} />
      <LegacySection scientist={scientist} />
      <aside aria-label="Para saber mais" className="max-w-3xl mx-auto px-6 py-8">
        <h2 className="font-display text-xl text-white mb-3">Para saber mais</h2>
        <a href={scientist.reference.url} className="text-sky-300 underline underline-offset-4">
          {scientist.name} · {scientist.reference.institution}
        </a>
        {scientist.slug === "rosalind-franklin" && (
          <a className="block mt-4 text-sky-300 underline underline-offset-4"
            href="https://www.nasa.gov/image-article/mars-2020-rover-gets-name-perseverance/">
            A escolha do nome Perseverance · NASA
          </a>
        )}
      </aside>
      <SecretSection scientist={scientist} />

      {/* Nobel Badge para Marie Curie */}
      {isMarie && labDone && (
        <div className="fixed top-32 left-1/2 -translate-x-1/2 z-40">
          <NobelBadge />
        </div>
      )}

      {/* Related scientists */}
      <section className="py-16 bg-[#0A0A1A]">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="font-display font-bold text-white text-xl mb-8">Outras Pioneiras</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Show 3 other scientists */}
            {scientists
              .filter((s) => s.slug !== scientist.slug)
              .slice(0, 3)
              .map((s, i) => (
                <a key={i} href={`/cientistas/${s.slug}`}>
                  <div className="cosmos-card rounded-xl p-4 flex items-center gap-3 hover:border-white/20 transition-all">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0 animate-star-pulse"
                      style={{ backgroundColor: s.glowColor, boxShadow: `0 0 8px ${s.glowColor}` }}
                    />
                    <div>
                      <p className="text-white font-semibold text-sm">{s.name}</p>
                      <p className="text-white/40 text-xs">{s.fieldCategory}</p>
                    </div>
                    <ChevronRight size={14} className="text-white/20 ml-auto" />
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
