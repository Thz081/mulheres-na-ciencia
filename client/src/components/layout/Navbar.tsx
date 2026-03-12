// ============================================================
// NAVBAR: Transparente com backdrop-blur, logo átomo animado
// Design: Cosmos Noir — vidro sobre o universo
// ============================================================

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/universo', label: 'Universo' },
  { href: '/cientistas', label: 'Cientistas' },
  { href: '/laboratorio', label: 'Laboratório' },
  { href: '/linha-do-tempo', label: 'Linha do Tempo' },
  { href: '/genero-e-ciencia', label: 'Gênero & Ciência' },
  { href: '/quiz', label: 'Quiz' },
];

// Componente do átomo animado SVG
function AtomLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Núcleo */}
      <circle cx="16" cy="16" r="3" fill="#00BFFF" className="animate-star-pulse" />
      
      {/* Órbita 1 */}
      <ellipse cx="16" cy="16" rx="14" ry="5" stroke="#00BFFF" strokeWidth="0.8" strokeOpacity="0.6" fill="none" />
      
      {/* Órbita 2 - rotacionada 60° */}
      <ellipse cx="16" cy="16" rx="14" ry="5" stroke="#00BFFF" strokeWidth="0.8" strokeOpacity="0.6" fill="none"
        style={{ transform: 'rotate(60deg)', transformOrigin: '16px 16px' }} />
      
      {/* Órbita 3 - rotacionada 120° */}
      <ellipse cx="16" cy="16" rx="14" ry="5" stroke="#00BFFF" strokeWidth="0.8" strokeOpacity="0.6" fill="none"
        style={{ transform: 'rotate(120deg)', transformOrigin: '16px 16px' }} />
      
      {/* Elétrons */}
      <circle cx="30" cy="16" r="1.5" fill="#00BFFF" opacity="0.9" />
      <circle cx="9" cy="7" r="1.5" fill="#00BFFF" opacity="0.9" />
      <circle cx="9" cy="25" r="1.5" fill="#00BFFF" opacity="0.9" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'navbar-glass' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <motion.div
                className="flex items-center gap-3 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative">
                  <AtomLogo />
                  <div className="absolute inset-0 blur-sm opacity-50">
                    <AtomLogo />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-display font-bold text-sm tracking-tight leading-none">
                    mulheres
                  </span>
                  <span className="text-[#00BFFF] font-display font-light text-xs tracking-widest uppercase leading-none mt-0.5">
                    na ciência
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} active={location === link.href} />
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white p-2 hover:text-[#00BFFF] transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 w-72 z-40 bg-black/95 backdrop-blur-xl border-l border-white/10 flex flex-col pt-20 px-6"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
              >
                <Link href={link.href}>
                  <div className={`py-4 border-b border-white/5 font-display font-medium text-lg transition-colors ${
                    location === link.href ? 'text-[#00BFFF]' : 'text-white/70 hover:text-white'
                  }`}>
                    {link.label}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link href={href}>
      <motion.div
        className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors group ${
          active ? 'text-[#00BFFF]' : 'text-white/60 hover:text-white'
        }`}
        whileHover={{ scale: 1.02 }}
      >
        {label}
        {/* Hover particle */}
        <motion.span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#00BFFF]"
          initial={{ opacity: 0, scale: 0 }}
          whileHover={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        />
        {/* Active indicator */}
        {active && (
          <motion.div
            layoutId="nav-active"
            className="absolute bottom-0 left-0 right-0 h-px bg-[#00BFFF]"
          />
        )}
      </motion.div>
    </Link>
  );
}
