// ============================================================
// FOOTER: Com partículas e links do cosmos
// ============================================================

import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 py-16 overflow-hidden">
      {/* Partículas de fundo */}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-[#00BFFF] animate-star-pulse" />
              <span className="font-display font-bold text-white">Mulheres na Ciência</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Uma jornada pelo universo das mulheres que mudaram tudo — antes de GPS, antes de DNA, antes de tudo.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">
              Explorar
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: '/universo', label: 'Mapa do Universo' },
                { href: '/cientistas', label: 'Todas as Cientistas' },
                { href: '/laboratorio', label: 'Laboratório' },
                { href: '/linha-do-tempo', label: 'Linha do Tempo' },
                { href: "/genero-e-ciencia", label: "Gênero e Ciência" },
                { href: '/quiz', label: 'Quiz' },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="text-white/70 hover:text-white text-sm transition-colors cursor-pointer">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Cientistas destaque */}
          <div>
            <h4 className="font-display font-semibold text-white/60 text-xs uppercase tracking-widest mb-4">
              Destaques
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: '/cientistas/marie-curie', label: 'Marie Curie', color: '#00BFFF' },
                { href: '/cientistas/rosalind-franklin', label: 'Rosalind Franklin', color: '#A855F7' },
                { href: '/cientistas/ada-lovelace', label: 'Ada Lovelace', color: '#F59E0B' },
                { href: '/cientistas/katherine-johnson', label: 'Katherine Johnson', color: '#FBBF24' },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className="flex items-center gap-2 group cursor-pointer">
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: link.color, boxShadow: `0 0 6px ${link.color}` }}
                    />
                    <span className="text-white/70 group-hover:text-white text-sm transition-colors">
                      {link.label}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-xs font-mono">
            © 2024 Mulheres na Ciência — Feito com{' '}
            <Heart size={10} className="inline text-red-500" />{' '}
            para a ciência e para a história
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Thz081/mulheres-na-ciencia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3 text-sky-200 underline hover:text-white"
            >
              <Github size={16} aria-hidden /> Código no GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
