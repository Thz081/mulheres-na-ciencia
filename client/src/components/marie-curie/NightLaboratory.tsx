import { motion } from 'framer-motion';

interface Frasco {
  id: number;
  x: number;
  y: number;
  delay: number;
  size: number;
}

const frascos: Frasco[] = [
  { id: 1, x: 20, y: 30, delay: 0.2, size: 60 },
  { id: 2, x: 50, y: 20, delay: 0.4, size: 80 },
  { id: 3, x: 80, y: 35, delay: 0.6, size: 70 },
  { id: 4, x: 35, y: 70, delay: 0.8, size: 65 },
  { id: 5, x: 65, y: 75, delay: 1.0, size: 75 },
];

export default function NightLaboratory() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 2.5 }}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
    >
      {/* Título */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 text-center"
      >
        <p className="text-cyan-400 text-sm font-mono tracking-widest mb-2">Entrando no laboratório de</p>
        <h1 className="text-4xl font-bold text-white mb-2">Marie Curie</h1>
        <p className="text-cyan-300 text-xs font-mono">Paris, 1898 · Laboratório Noturno</p>
      </motion.div>

      {/* Frascos brilhando */}
      {frascos.map((frasco) => (
        <motion.div
          key={frasco.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: frasco.delay, duration: 0.6 }}
          className="absolute"
          style={{
            left: `${frasco.x}%`,
            top: `${frasco.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          {/* Frasco */}
          <motion.div
            animate={{
              boxShadow: [
                `0 0 ${frasco.size}px rgba(0, 191, 255, 0.3)`,
                `0 0 ${frasco.size * 1.5}px rgba(0, 191, 255, 0.6)`,
                `0 0 ${frasco.size}px rgba(0, 191, 255, 0.3)`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-16 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-lg relative"
            style={{
              background: 'linear-gradient(135deg, rgba(0,191,255,0.4) 0%, rgba(0,100,200,0.6) 100%)',
              border: '2px solid rgba(0,191,255,0.8)',
            }}
          >
            {/* Brilho interno */}
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-1 bg-cyan-300 rounded-sm opacity-50"
            />
          </motion.div>

          {/* Aura */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-lg"
            style={{
              background: 'radial-gradient(circle, rgba(0,191,255,0.5) 0%, transparent 70%)',
              filter: 'blur(8px)',
            }}
          />
        </motion.div>
      ))}

      {/* Partículas flutuando */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
          }}
          animate={{
            y: [0, -100, -200],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 1,
          }}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          style={{
            filter: 'blur(1px)',
          }}
        />
      ))}

      {/* Instrução */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-1/4 text-cyan-400 text-sm font-mono text-center"
      >
        Aguarde... o laboratório está se iluminando...
      </motion.p>
    </motion.div>
  );
}
