// ============================================================
// CIENTISTAS: Grid com filtros, busca e cards animados
// Cards caem do espaço sequencialmente (stagger)
// Hover: rotação 3D + info extra
// ============================================================

import { useState, useMemo, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, Filter, ArrowRight, Star } from 'lucide-react';
import { scientists, fieldColors } from '@/data/scientists';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fields = ['Todos', 'Física', 'Química', 'Matemática', 'Computação', 'Biologia', 'Astronomia', 'Medicina'];
const centuries = ['Todos', 'Século XIX', 'Século XX', 'Século XXI'];

function ScientistCard({ scientist, index }: { scientist: typeof scientists[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -60, rotateX: -30 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ perspective: '1000px' }}
    >
      <a href={`/cientistas/${scientist.slug}`}>
        <motion.div
          animate={{
            rotateY: hovered ? 5 : 0,
            rotateX: hovered ? -5 : 0,
            scale: hovered ? 1.03 : 1,
          }}
          transition={{ duration: 0.3 }}
          className="relative rounded-2xl overflow-hidden cursor-pointer"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${hovered ? scientist.glowColor + '40' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: hovered ? `0 20px 60px ${scientist.glowColor}20` : 'none',
          }}
        >
          {/* Imagem */}
          <div className="relative h-64 overflow-hidden">
            <motion.img
              src={scientist.imageUrl}
              alt={scientist.name}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.08 : 1 }}
              transition={{ duration: 0.5 }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"
            />
            {/* Glow overlay on hover */}
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: hovered ? 0.15 : 0 }}
              style={{ background: `radial-gradient(circle at bottom, ${scientist.glowColor}, transparent 70%)` }}
            />

            {/* Star size indicator */}
            <div className="absolute top-3 right-3 flex gap-1">
              {Array.from({ length: scientist.starSize }).map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: scientist.glowColor, boxShadow: `0 0 4px ${scientist.glowColor}` }}
                />
              ))}
            </div>

            {/* Field badge */}
            <div className="absolute top-3 left-3">
              <span
                className="text-xs font-mono px-2 py-1 rounded-full"
                style={{
                  backgroundColor: `${fieldColors[scientist.fieldCategory]}20`,
                  color: fieldColors[scientist.fieldCategory],
                  border: `1px solid ${fieldColors[scientist.fieldCategory]}40`,
                }}
              >
                {scientist.fieldCategory}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-2 h-2 rounded-full animate-star-pulse"
                style={{ backgroundColor: scientist.glowColor, boxShadow: `0 0 6px ${scientist.glowColor}` }}
              />
              <h3 className="font-display font-bold text-white text-lg">{scientist.name}</h3>
            </div>
            <p className="text-white/40 text-xs font-mono mb-2">
              {scientist.birthYear} — {scientist.deathYear || 'presente'} · {scientist.nationality}
            </p>
            <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-3">
              {scientist.tagline}
            </p>

            {/* Hover extra info */}
            <motion.div
              animate={{ height: hovered ? 'auto' : 0, opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-white/40 text-xs leading-relaxed mb-3 border-t border-white/5 pt-3">
                {scientist.mainDiscovery}
              </p>
            </motion.div>

            <div className="flex items-center justify-between">
              <span className="text-white/30 text-xs font-mono">
                {scientist.awards.length} prêmio{scientist.awards.length !== 1 ? 's' : ''}
              </span>
              <motion.div
                animate={{ x: hovered ? 4 : 0 }}
                className="flex items-center gap-1 text-xs font-mono"
                style={{ color: scientist.glowColor }}
              >
                Explorar <ArrowRight size={10} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </a>
    </motion.div>
  );
}

export default function Scientists() {
  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState('Todos');
  const [selectedCentury, setSelectedCentury] = useState('Todos');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return scientists.filter((s) => {
      const matchSearch = !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.fieldCategory.toLowerCase().includes(search.toLowerCase()) ||
        s.nationality.toLowerCase().includes(search.toLowerCase());

      const matchField = selectedField === 'Todos' || s.fieldCategory === selectedField;

      const matchCentury = selectedCentury === 'Todos' ||
        (selectedCentury === 'Século XIX' && s.birthYear < 1900) ||
        (selectedCentury === 'Século XX' && s.birthYear >= 1900 && s.birthYear < 2000) ||
        (selectedCentury === 'Século XXI' && s.birthYear >= 2000);

      return matchSearch && matchField && matchCentury;
    });
  }, [search, selectedField, selectedCentury]);

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Header */}
      <div className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A1A] to-black" />
        {/* Partículas */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 1 + 'px',
                height: Math.random() * 2 + 1 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                opacity: Math.random() * 0.3 + 0.05,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-[#00BFFF] text-xs tracking-widest uppercase mb-4 block">
              O Universo Completo
            </span>
            <h1 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              As Cientistas
            </h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              {scientists.length} estrelas no universo da ciência. Cada uma com uma história que mudou o mundo.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-black/90 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                placeholder="Buscar cientista..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#00BFFF]/50 transition-colors"
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
            >
              <Filter size={14} />
              Filtros
            </button>

            {/* Results count */}
            <span className="text-white/30 text-xs font-mono ml-auto">
              {filtered.length} de {scientists.length}
            </span>
          </div>

          {/* Filter options */}
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-4 flex flex-wrap gap-3"
            >
              <div className="flex flex-wrap gap-2">
                {fields.map((field) => (
                  <button
                    key={field}
                    onClick={() => setSelectedField(field)}
                    className="px-3 py-1 rounded-full text-xs font-mono transition-all"
                    style={{
                      backgroundColor: selectedField === field ? (fieldColors[field] || '#00BFFF') + '20' : 'rgba(255,255,255,0.05)',
                      color: selectedField === field ? (fieldColors[field] || '#00BFFF') : 'rgba(255,255,255,0.4)',
                      border: `1px solid ${selectedField === field ? (fieldColors[field] || '#00BFFF') + '40' : 'rgba(255,255,255,0.1)'}`,
                    }}
                  >
                    {field}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {centuries.map((century) => (
                  <button
                    key={century}
                    onClick={() => setSelectedCentury(century)}
                    className="px-3 py-1 rounded-full text-xs font-mono transition-all"
                    style={{
                      backgroundColor: selectedCentury === century ? 'rgba(0,191,255,0.15)' : 'rgba(255,255,255,0.05)',
                      color: selectedCentury === century ? '#00BFFF' : 'rgba(255,255,255,0.4)',
                      border: `1px solid ${selectedCentury === century ? 'rgba(0,191,255,0.3)' : 'rgba(255,255,255,0.1)'}`,
                    }}
                  >
                    {century}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Star size={40} className="text-white/20 mx-auto mb-4" />
            <p className="text-white/40 font-mono">Nenhuma cientista encontrada</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((scientist, i) => (
              <ScientistCard key={scientist.id} scientist={scientist} index={i} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
