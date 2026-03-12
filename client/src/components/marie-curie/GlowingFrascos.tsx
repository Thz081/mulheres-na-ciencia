import { motion } from 'framer-motion';

interface FrascoPosition {
  id: number;
  x: string;
  y: string;
  delay: number;
  size: number;
}

const frascoPositions: FrascoPosition[] = [
  { id: 1, x: '10%', y: '20%', delay: 0, size: 40 },
  { id: 2, x: '85%', y: '15%', delay: 0.2, size: 50 },
  { id: 3, x: '15%', y: '70%', delay: 0.4, size: 45 },
  { id: 4, x: '80%', y: '75%', delay: 0.6, size: 55 },
];

export default function GlowingFrascos() {
  return (
    <>
      {frascoPositions.map((frasco) => (
        <motion.div
          key={frasco.id}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: frasco.delay, duration: 0.6 }}
          className="fixed pointer-events-none"
          style={{
            left: frasco.x,
            top: frasco.y,
            zIndex: 10,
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
            className="w-8 h-12 rounded-lg relative"
            style={{
              background: 'linear-gradient(135deg, rgba(0,191,255,0.3) 0%, rgba(0,100,200,0.5) 100%)',
              border: '1.5px solid rgba(0,191,255,0.6)',
            }}
          >
            {/* Brilho interno */}
            <motion.div
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-1 bg-cyan-300 rounded-sm opacity-40"
            />
          </motion.div>

          {/* Aura */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -inset-2 rounded-lg"
            style={{
              background: 'radial-gradient(circle, rgba(0,191,255,0.4) 0%, transparent 70%)',
              filter: 'blur(6px)',
            }}
          />
        </motion.div>
      ))}
    </>
  );
}
