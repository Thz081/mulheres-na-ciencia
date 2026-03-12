// ============================================================
// LINHA DO TEMPO: Timeline horizontal interativa
// Acima: conquistas científicas (dourado)
// Abaixo: discriminação e preconceito (vermelho)
// ============================================================

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);

interface TimelineEvent {
  year: number;
  type: 'achievement' | 'barrier';
  title: string;
  description: string;
  scientist?: string;
  color?: string;
}

const events: TimelineEvent[] = [
  { year: 1815, type: 'achievement', title: 'Ada Lovelace nasce', description: 'Nasce a futura primeira programadora da história', scientist: 'Ada Lovelace', color: '#F59E0B' },
  { year: 1843, type: 'achievement', title: 'Primeiro Algoritmo', description: 'Ada Lovelace escreve o primeiro algoritmo de computador para a Máquina Analítica de Babbage', scientist: 'Ada Lovelace', color: '#F59E0B' },
  { year: 1843, type: 'barrier', title: 'Publicado anonimamente', description: 'O trabalho de Ada é publicado apenas com as iniciais "A.A.L." para esconder que era mulher', scientist: 'Ada Lovelace' },
  { year: 1867, type: 'achievement', title: 'Marie Curie nasce', description: 'Nasce em Varsóvia, Polônia, a futura maior cientista da história', scientist: 'Marie Curie', color: '#00BFFF' },
  { year: 1867, type: 'barrier', title: 'Proibida de estudar', description: 'Mulheres não podiam frequentar universidades na Polônia. Marie teve que ir para Paris', scientist: 'Marie Curie' },
  { year: 1898, type: 'achievement', title: 'Polônio e Rádio descobertos', description: 'Marie e Pierre Curie descobrem dois novos elementos. Marie cunha o termo "radioatividade"', scientist: 'Marie Curie', color: '#00BFFF' },
  { year: 1903, type: 'achievement', title: '1º Nobel de Marie', description: 'Marie Curie ganha o Nobel de Física — primeira mulher a receber o prêmio', scientist: 'Marie Curie', color: '#00BFFF' },
  { year: 1903, type: 'barrier', title: 'Nobel quase negado', description: 'A Academia Sueca queria dar o Nobel apenas ao Pierre. Ele recusou e insistiu que Marie fosse incluída', scientist: 'Marie Curie' },
  { year: 1911, type: 'achievement', title: '2º Nobel de Marie', description: 'Marie Curie ganha o Nobel de Química — única pessoa na história a ganhar em duas ciências diferentes', scientist: 'Marie Curie', color: '#F59E0B' },
  { year: 1911, type: 'barrier', title: 'Escândalo pessoal', description: 'O comitê do Nobel tenta impedir Marie de ir à cerimônia por causa de um escândalo pessoal', scientist: 'Marie Curie' },
  { year: 1915, type: 'barrier', title: 'Emmy Noether bloqueada', description: 'A faculdade bloqueia Emmy Noether de ser professora em Göttingen por ser mulher. Hilbert protesta furioso', scientist: 'Emmy Noether' },
  { year: 1918, type: 'achievement', title: 'Teorema de Noether', description: 'Emmy Noether prova o teorema mais fundamental da física teórica moderna', scientist: 'Emmy Noether', color: '#EC4899' },
  { year: 1920, type: 'barrier', title: 'Noether sem salário', description: 'Emmy Noether ensina por anos sob o nome de outro professor, sem salário e sem título', scientist: 'Emmy Noether' },
  { year: 1938, type: 'barrier', title: 'Meitner foge da Alemanha', description: 'Lise Meitner é forçada a fugir da Alemanha nazista por ser judia, abandonando décadas de pesquisa', scientist: 'Lise Meitner' },
  { year: 1939, type: 'achievement', title: 'Fissão Nuclear explicada', description: 'Lise Meitner e Otto Frisch explicam teoricamente a fissão nuclear — base da energia atômica', scientist: 'Lise Meitner', color: '#F97316' },
  { year: 1944, type: 'barrier', title: 'Nobel negado a Meitner', description: 'Otto Hahn recebe o Nobel de Química pela fissão nuclear. Meitner, que fez a teoria, é ignorada', scientist: 'Lise Meitner' },
  { year: 1952, type: 'achievement', title: 'Photo 51', description: 'Rosalind Franklin produz a imagem de raios-X mais nítida do DNA — prova definitiva da hélice dupla', scientist: 'Rosalind Franklin', color: '#A855F7' },
  { year: 1953, type: 'barrier', title: 'Trabalho roubado', description: 'Watson e Crick usam a Photo 51 de Franklin sem seu conhecimento para publicar o modelo do DNA', scientist: 'Rosalind Franklin' },
  { year: 1962, type: 'barrier', title: 'Nobel do DNA sem Franklin', description: 'Watson, Crick e Wilkins recebem o Nobel de Medicina pelo DNA. Franklin havia morrido em 1958 e foi ignorada', scientist: 'Rosalind Franklin' },
  { year: 1969, type: 'achievement', title: 'Apollo 11 — Lua!', description: 'Katherine Johnson calcula a trajetória que leva humanos à Lua pela primeira vez', scientist: 'Katherine Johnson', color: '#FBBF24' },
  { year: 1992, type: 'achievement', title: 'Primeira mulher negra no espaço', description: 'Mae Jemison entra no ônibus espacial Endeavour e se torna a primeira mulher negra no espaço', scientist: 'Mae Jemison', color: '#67E8F9' },
  { year: 2015, type: 'achievement', title: 'Nobel de Medicina — Tu Youyou', description: 'Tu Youyou ganha o Nobel de Medicina pela artemisina — primeira chinesa a receber o prêmio', scientist: 'Tu Youyou', color: '#FCA5A5' },
  { year: 2024, type: 'achievement', title: 'Hoje: A luta continua', description: 'Mulheres representam apenas 30% dos pesquisadores científicos no mundo. A história ainda está sendo escrita.', color: '#00BFFF' },
];

function TimelineCard({ event, side }: { event: TimelineEvent; side: 'top' | 'bottom' }) {
  const [hovered, setHovered] = useState(false);
  const isAchievement = event.type === 'achievement';
  const color = isAchievement ? (event.color || '#00BFFF') : '#EF4444';

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.05 }}
      className={`absolute ${side === 'top' ? 'bottom-8' : 'top-8'} left-1/2 -translate-x-1/2 w-48 cursor-pointer`}
    >
      <div
        className="rounded-xl p-3 text-center"
        style={{
          background: `${color}10`,
          border: `1px solid ${color}${hovered ? '60' : '25'}`,
          boxShadow: hovered ? `0 0 20px ${color}20` : 'none',
        }}
      >
        <div className="font-mono text-xs mb-1" style={{ color }}>
          {event.year}
        </div>
        <p className="text-white font-semibold text-xs leading-tight mb-1">{event.title}</p>
        {hovered && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="text-white/50 text-xs leading-relaxed mt-2"
          >
            {event.description}
          </motion.p>
        )}
        {event.scientist && (
          <div className="mt-1">
            <span className="text-white/30 text-xs">{event.scientist}</span>
          </div>
        )}
      </div>
      {/* Conector para linha */}
      <div
        className="absolute left-1/2 -translate-x-1/2 w-px h-8"
        style={{
          background: `linear-gradient(${side === 'top' ? 'to bottom' : 'to top'}, ${color}60, transparent)`,
          [side === 'top' ? 'bottom' : 'top']: '-32px',
        }}
      />
    </motion.div>
  );
}

export default function Timeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  const achievements = events.filter((e) => e.type === 'achievement');
  const barriers = events.filter((e) => e.type === 'barrier');

  useEffect(() => {
    // Animate background color as user scrolls
    if (timelineContainerRef.current) {
      gsap.to(timelineContainerRef.current, {
        scrollTrigger: {
          trigger: timelineContainerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
          markers: false,
        },
        backgroundColor: '#0A0A1A',
        duration: 1,
      });
    }
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -400 : 400, behavior: 'smooth' });
    }
  };

  return (
    <div ref={timelineContainerRef} className="min-h-screen bg-black transition-colors duration-500">
      <Navbar />

      {/* Header */}
      <div ref={headerRef} className="pt-32 pb-16 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="font-mono text-[#00BFFF] text-xs tracking-widest uppercase mb-4 block">
            200 Anos de História
          </span>
          <h1 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Linha do Tempo
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Conquistas douradas acima. Barreiras vermelhas abaixo. A história real da ciência.
          </p>
        </motion.div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-8 mb-8 px-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#F59E0B]" style={{ boxShadow: '0 0 8px #F59E0B' }} />
          <span className="text-white/50 text-sm">Conquistas Científicas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#EF4444]" style={{ boxShadow: '0 0 8px #EF4444' }} />
          <span className="text-white/50 text-sm">Discriminação e Barreiras</span>
        </div>
      </div>

      {/* Timeline horizontal */}
      <div className="relative px-4 mb-8">
        {/* Navigation buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={16} className="text-white/60" />
        </button>
        <button
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ArrowRight size={16} className="text-white/60" />
        </button>

        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="relative" style={{ width: `${events.length * 200 + 200}px`, height: '400px' }}>
            {/* Linha central */}
            <div
              className="absolute left-0 right-0 h-px"
              style={{
                top: '50%',
                background: 'linear-gradient(90deg, transparent, rgba(0,191,255,0.4) 10%, rgba(0,191,255,0.4) 90%, transparent)',
              }}
            />

            {/* Pontos dos anos */}
            {events.map((event, i) => {
              const isAchievement = event.type === 'achievement';
              const color = isAchievement ? (event.color || '#00BFFF') : '#EF4444';
              const x = (i / (events.length - 1)) * (events.length * 200) + 100;

              return (
                <div key={i} className="absolute" style={{ left: x + 'px', top: '50%', transform: 'translate(-50%, -50%)' }}>
                  {/* Ponto na linha */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: color,
                      boxShadow: `0 0 10px ${color}`,
                    }}
                  />

                  {/* Card acima (conquistas) ou abaixo (barreiras) */}
                  <TimelineCard event={event} side={isAchievement ? 'top' : 'bottom'} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Conquistas */}
          <div>
            <h3 className="font-display font-bold text-[#F59E0B] text-xl mb-6">
              Conquistas Históricas
            </h3>
            <div className="flex flex-col gap-3">
              {achievements.slice(0, 6).map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)' }}
                >
                  <span className="font-mono text-[#F59E0B] text-xs flex-shrink-0 mt-0.5">{event.year}</span>
                  <div>
                    <p className="text-white font-semibold text-sm">{event.title}</p>
                    <p className="text-white/50 text-xs mt-0.5">{event.scientist}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Barreiras */}
          <div>
            <h3 className="font-display font-bold text-[#EF4444] text-xl mb-6">
              Barreiras Enfrentadas
            </h3>
            <div className="flex flex-col gap-3">
              {barriers.slice(0, 6).map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)' }}
                >
                  <span className="font-mono text-[#EF4444] text-xs flex-shrink-0 mt-0.5">{event.year}</span>
                  <div>
                    <p className="text-white font-semibold text-sm">{event.title}</p>
                    <p className="text-white/50 text-xs mt-0.5">{event.scientist}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
