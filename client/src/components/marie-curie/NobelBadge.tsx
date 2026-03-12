import { motion } from 'framer-motion';

export default function NobelBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
      style={{
        background: 'linear-gradient(135deg, rgba(251,191,36,0.2) 0%, rgba(217,119,6,0.2) 100%)',
        border: '1.5px solid rgba(251,191,36,0.5)',
      }}
    >
      {/* Pulsing glow */}
      <motion.div
        animate={{
          boxShadow: [
            '0 0 10px rgba(251,191,36,0.3)',
            '0 0 20px rgba(251,191,36,0.6)',
            '0 0 10px rgba(251,191,36,0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Icon */}
      <motion.span
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-xl"
      >
        👑
      </motion.span>

      {/* Text */}
      <div className="relative">
        <p className="text-sm font-bold text-amber-300">2× Nobel Prize</p>
        <p className="text-xs text-amber-200">Primeira Vez na História</p>
      </div>
    </motion.div>
  );
}
