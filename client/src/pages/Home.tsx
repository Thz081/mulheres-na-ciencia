import Footer from "@/components/layout/Footer";
import { useReducedMotion } from "@/useReducedMotion";
// ============================================================
// HOMEPAGE: Experiência épica de viagem espacial
// Seções: Hero → Quote → Marie Curie → Carrossel → Numbers → CTA
// Design: Cosmos Noir — Descoberta Luminosa
// ============================================================

import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown, ArrowRight, Star, Atom, Dna, Calculator } from 'lucide-react';
import { lazy, Suspense } from "react";
import { useVisualEffects } from "@/useVisualEffects";
import WarpTransition from '@/components/effects/WarpTransition';
import { scientists } from '@/data/scientists';
import { soundManager } from '@/lib/soundManager';

const AnimatedStars = lazy(() => import("@/components/home/StarField"));

function StarField(props: React.ComponentProps<typeof AnimatedStars>) {
  const enabled = useVisualEffects();
  if (!enabled) return null;
  return <Suspense fallback={null}><AnimatedStars {...props} /></Suspense>;
}

// ---- HERO SECTION ----
function HeroSection({ onEmbark }: { onEmbark: () => void }) {
  const reduced = useReducedMotion();
  const [titleVisible, setTitleVisible] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [btnVisible, setBtnVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setTitleVisible(true);
      setSubtitleVisible(true);
      setBtnVisible(true);
      return;
    }
    const t1 = setTimeout(() => setTitleVisible(true), 300);
    const t2 = setTimeout(() => setSubtitleVisible(true), 1800);
    const t3 = setTimeout(() => setBtnVisible(true), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [reduced]);

  const handleEmbark = () => {
    if (!reduced) soundManager.playWarp();
    onEmbark();
  };

  const titleWords = "MULHERES".split('');
  const subtitle2Words = "NA CIÊNCIA".split('');

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Three.js Starfield */}
      <StarField className="z-0" starCount={5000} interactive />

      {/* Overlay gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/80" />

      {/* Hero Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        {/* Linha 1 - pequena, dourada */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-4"
        >
          <span className="font-mono text-[#F59E0B] text-sm tracking-[0.4em] uppercase text-glow-gold">
            elas mudaram tudo
          </span>
        </motion.div>

        {/* Linha 2 - enorme, branca, letra por letra */}
        <div className="flex justify-center mb-2 overflow-hidden">
          {titleWords.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={titleVisible ? { opacity: 1, y: 0 } : {}}
              transition={reduced ? { duration: 0 } : { duration: 0.6, delay: i * 0.05 + 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 8rem)' }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Linha 3 - gradiente azul-roxo */}
        <div className="flex justify-center mb-8 overflow-hidden">
          {subtitle2Words.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={titleVisible ? { opacity: 1, y: 0 } : {}}
              transition={reduced ? { duration: 0 } : { duration: 0.6, delay: i * 0.05 + 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold gradient-text-blue leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 8rem)' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </div>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={subtitleVisible ? { opacity: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.2 }}
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Antes de GPS, antes de DNA, antes de tudo —{' '}
          <em className="text-white/80 not-italic">havia uma mulher com uma pergunta.</em>
        </motion.p>

        {/* Botão Embarcar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={btnVisible ? { opacity: 1, scale: 1 } : {}}
          transition={reduced ? { duration: 0 } : { duration: 0.6, type: 'spring' }}
        >
          <button
            onClick={handleEmbark}
            className="cosmos-btn group inline-flex items-center gap-3 text-sm"
          >
            <span>EMBARCAR NESSA JORNADA</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={btnVisible ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs font-mono tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ---- QUOTE SECTION ----
function QuoteSection() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const words = "O universo foi construído por mentes que não tinham permissão de existir.".split(' ');

  return (
    <section ref={ref} className="relative py-32 bg-[#000000] overflow-hidden">
      {/* Partículas lentas */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: reduced ? 0 : Infinity,
              delay: Math.random() * 4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
              animate={inView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- MARIE CURIE SECTION ----
function MarieCurieSection() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="relative py-24 bg-[#0A0A1A] overflow-hidden">
      {/* Micro-partículas azuis (radioatividade) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              backgroundColor: '#00BFFF',
            }}
            animate={{
              y: [0, -Math.random() * 200 - 100],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: reduced ? 0 : Infinity,
              delay: Math.random() * 6,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Foto com glow */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-2xl animate-radioactive" style={{ zIndex: 0 }} />
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-xl"
                style={{ background: 'radial-gradient(circle, #00BFFF 0%, transparent 70%)', zIndex: 0 }}
              />

              {/* Imagem */}
              <div className="relative z-10 rounded-2xl overflow-hidden border border-[#00BFFF]/20">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663427829672/MJJG3bn6kPnd4WvC8Ncr2w/marie-curie-lab-CbJNHfzVWaRAQPmai7cFVF.webp"
                  alt="Laboratório de Marie Curie"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Frascos decorativos */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute radioactive"
                  style={{
                    width: '12px',
                    height: '20px',
                    background: 'linear-gradient(to bottom, rgba(0,191,255,0.8), rgba(0,100,200,0.4))',
                    borderRadius: '2px',
                    bottom: `${20 + i * 15}px`,
                    right: `${-20 + i * 10}px`,
                    zIndex: 20,
                  }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2 + i * 0.5, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
                />
              ))}
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
              className="inline-flex items-center gap-2 bg-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-full px-4 py-2 mb-6 badge-shine"
            >
              <span className="text-[#F59E0B] text-sm font-mono">👑 A GOAT DA CIÊNCIA</span>
            </motion.div>

            <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              Marie Curie
            </h2>

            <p className="text-[#00BFFF] font-mono text-sm mb-6 tracking-wide">
              1867 — 1934 · Polonesa-Francesa · Física e Química
            </p>

            <p className="text-white/70 leading-relaxed mb-4">
              Ela processou <span className="text-white font-semibold">1 tonelada de pechblenda</span> num galpão sem aquecimento, por 4 anos, para isolar 0,1g de Rádio. Ela cunhou o termo "radioatividade". Ganhou o Nobel duas vezes — em ciências diferentes. Ninguém mais fez isso.
            </p>

            <p className="text-white/50 leading-relaxed mb-8 text-sm">
              Seu caderno de laboratório ainda é tão radioativo que fica em caixa de chumbo em Paris. Você precisa assinar um termo de responsabilidade para lê-lo.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Nobels', value: '2×', color: '#F59E0B' },
                { label: 'Anos de pesquisa', value: '30+', color: '#00BFFF' },
                { label: 'Elementos descobertos', value: '2', color: '#A855F7' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display font-bold text-2xl" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-white/40 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <a href="/cientistas/marie-curie">
              <button className="cosmos-btn inline-flex items-center gap-2 text-xs">
                <Atom size={14} />
                ENTRAR NO LABORATÓRIO DELA
                <ArrowRight size={12} />
              </button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ---- SCIENTISTS CAROUSEL ----
function ScientistsCarousel() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const featured = scientists.slice(0, 6);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featured.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [featured.length, reduced]);

  return (
    <section ref={ref} className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[#00BFFF] text-xs tracking-widest uppercase mb-4 block">
            Estrelas do Universo
          </span>
          <h2 className="font-display font-bold text-white text-4xl md:text-5xl">
            As Pioneiras
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {featured.map((scientist, i) => (
            <motion.div
              key={scientist.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setActiveIndex(i)}
              className="cursor-pointer group"
            >
              <a href={`/cientistas/${scientist.slug}`}>
                <div
                  className={`relative rounded-xl overflow-hidden border transition-all duration-500 ${
                    activeIndex === i
                      ? 'border-opacity-80 scale-105'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  style={{
                    borderColor: activeIndex === i ? scientist.glowColor : undefined,
                    boxShadow: activeIndex === i ? `0 0 20px ${scientist.glowColor}40` : undefined,
                  }}
                >
                  <div className="aspect-[3/4] relative">
                    <img
                      src={scientist.imageUrl}
                      alt={scientist.name}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                    />
                    {/* Glow overlay */}
                    {activeIndex === i && (
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{ background: `radial-gradient(circle at bottom, ${scientist.glowColor}, transparent 70%)` }}
                      />
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div
                        className="w-2 h-2 rounded-full mb-1 animate-star-pulse"
                        style={{ backgroundColor: scientist.glowColor, boxShadow: `0 0 8px ${scientist.glowColor}` }}
                      />
                      <p className="text-white font-display font-semibold text-xs leading-tight">
                        {scientist.name}
                      </p>
                      <p className="text-white/50 text-xs mt-0.5">{scientist.fieldCategory}</p>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Ver todas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <a href="/cientistas">
            <button className="cosmos-btn inline-flex items-center gap-3 text-xs">
              VER TODAS AS{' '}
              <span className="font-display font-bold text-lg gradient-text-blue">
                {scientists.length}
              </span>{' '}
              CIENTISTAS
              <ArrowRight size={12} />
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ---- NUMBERS SECTION ----
function NumbersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const stats = [
    {
      value: '15+',
      label: 'Cientistas',
      description: 'Mulheres que mudaram a história da ciência',
      icon: <Star size={24} className="text-[#F59E0B]" />,
      color: '#F59E0B',
    },
    {
      value: '200+',
      label: 'Anos de História',
      description: 'De Ada Lovelace (1815) até hoje',
      icon: <Atom size={24} className="text-[#00BFFF]" />,
      color: '#00BFFF',
    },
    {
      value: '2×',
      label: 'Nobel Prize',
      description: 'Marie Curie — única pessoa na história',
      icon: <Dna size={24} className="text-[#A855F7]" />,
      color: '#A855F7',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#0A0A1A]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center cosmos-card rounded-2xl p-8"
            >
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.3 }}
                className="font-display font-bold mb-2"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: stat.color }}
              >
                {stat.value}
              </motion.div>
              <div className="font-display font-semibold text-white text-xl mb-2">{stat.label}</div>
              <div className="text-white/40 text-sm leading-relaxed">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- CTA SECTION ----
function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <StarField className="z-0 opacity-50" starCount={1000} interactive={false} />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />

      <div className="relative z-20 max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-mono text-[#00BFFF] text-xs tracking-widest uppercase mb-6 block">
            A jornada começa aqui
          </span>
          <h2 className="font-display font-bold text-white mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Pronta para viajar pelo{' '}
            <span className="gradient-text-blue">universo delas?</span>
          </h2>
          <p className="text-white/50 text-lg mb-10 leading-relaxed">
            Cada estrela é uma cientista. Cada clique é uma descoberta. O universo espera.
          </p>
          <a href="/universo">
            <button className="cosmos-btn inline-flex items-center gap-3 text-sm">
              <Calculator size={14} />
              EXPLORAR O UNIVERSO
              <ArrowRight size={14} />
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ---- MAIN HOME ----
export default function Home() {
  const reduced = useReducedMotion();
  const [warpActive, setWarpActive] = useState(false);
  const [, navigate] = useLocation();

  const handleEmbark = () => {
    if (reduced) return navigate("/universo");
    setWarpActive(true);
  };

  const handleWarpComplete = () => {
    setTimeout(() => {
      navigate('/universo');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-black">
      <AnimatePresence>
        {warpActive && (
          <WarpTransition active={warpActive} onComplete={handleWarpComplete} />
        )}
      </AnimatePresence>

      <HeroSection onEmbark={handleEmbark} />
      <QuoteSection />
      <MarieCurieSection />
      <ScientistsCarousel />
      <NumbersSection />
      <CTASection />
      <Footer />
    </div>
  );
}
