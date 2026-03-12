import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '@/lib/soundManager';

interface BasePair {
  id: string;
  base: 'A' | 'T' | 'G' | 'C';
  pair: 'T' | 'A' | 'C' | 'G';
  color: string;
}

const basePairs: BasePair[] = [
  { id: 'pair1', base: 'A', pair: 'T', color: 'from-blue-500 to-cyan-400' },
  { id: 'pair2', base: 'T', pair: 'A', color: 'from-purple-500 to-pink-400' },
  { id: 'pair3', base: 'G', pair: 'C', color: 'from-green-500 to-emerald-400' },
  { id: 'pair4', base: 'C', pair: 'G', color: 'from-yellow-500 to-orange-400' },
  { id: 'pair5', base: 'A', pair: 'T', color: 'from-blue-500 to-cyan-400' },
  { id: 'pair6', base: 'G', pair: 'C', color: 'from-green-500 to-emerald-400' },
];

export default function DNAPuzzle() {
  const [matched, setMatched] = useState<string[]>([]);
  const [draggedBase, setDraggedBase] = useState<BasePair | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [shuffledBases, setShuffledBases] = useState<BasePair[]>([]);

  useEffect(() => {
    // Shuffle the bases on mount
    const shuffled = [...basePairs].sort(() => Math.random() - 0.5);
    setShuffledBases(shuffled);
  }, []);

  const handleDragStart = (base: BasePair) => {
    setDraggedBase(base);
  };

  const handleDrop = (targetBase: BasePair) => {
    if (draggedBase && draggedBase.pair === targetBase.base && draggedBase.id !== targetBase.id) {
      if (!matched.includes(draggedBase.id) && !matched.includes(targetBase.id)) {
        const newMatched = [...matched, draggedBase.id, targetBase.id];
        setMatched(newMatched);

        if (newMatched.length === basePairs.length) {
          soundManager.playDiscovery();
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
        }
      }
    }
    setDraggedBase(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const progress = (matched.length / basePairs.length) * 100;

  return (
    <div className="w-full space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-purple-400">Hélice Dupla Montada</span>
          <span className="text-purple-300">{matched.length}/{basePairs.length}</span>
        </div>
        <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-purple-500/30">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Instructions */}
      <p className="text-sm text-slate-400">Arraste as bases para seus pares complementares. A com T, G com C.</p>

      {/* DNA Strands */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left Strand */}
        <div className="space-y-2">
          <p className="text-xs text-purple-400 font-bold">Fita 1</p>
          <div className="space-y-2">
            {shuffledBases.map((base) => (
              <motion.div
                key={base.id}
                draggable={!matched.includes(base.id)}
                onDragStart={() => handleDragStart(base)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(base)}
                className={`p-3 rounded-lg text-center font-bold cursor-move transition-all ${
                  matched.includes(base.id)
                    ? `bg-gradient-to-r ${base.color} text-white shadow-lg`
                    : draggedBase?.id === base.id
                    ? 'bg-yellow-500/20 border-2 border-yellow-400'
                    : 'bg-slate-900/50 border-2 border-purple-500/30 hover:border-purple-400'
                }`}
                animate={matched.includes(base.id) ? { scale: 1.05 } : { scale: 1 }}
              >
                {base.base}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Strand */}
        <div className="space-y-2">
          <p className="text-xs text-pink-400 font-bold">Fita 2</p>
          <div className="space-y-2">
            {shuffledBases.map((base) => (
              <motion.div
                key={`pair-${base.id}`}
                draggable={!matched.includes(base.id)}
                onDragStart={() => handleDragStart(base)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(base)}
                className={`p-3 rounded-lg text-center font-bold cursor-move transition-all ${
                  matched.includes(base.id)
                    ? `bg-gradient-to-r ${base.color} text-white shadow-lg`
                    : draggedBase?.pair === base.base && draggedBase.id !== base.id
                    ? 'bg-green-500/20 border-2 border-green-400'
                    : 'bg-slate-900/50 border-2 border-pink-500/30 hover:border-pink-400'
                }`}
                animate={matched.includes(base.id) ? { scale: 1.05 } : { scale: 1 }}
              >
                {base.pair}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="p-4 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400 text-center"
        >
          <div className="text-2xl mb-2">🧬</div>
          <p className="text-purple-300 font-bold">Hélice Dupla Completa!</p>
          <p className="text-purple-400 text-sm">Rosalind Franklin estaria impressionada.</p>
        </motion.div>
      )}

      {/* Reset Button */}
      {matched.length > 0 && (
        <button
          onClick={() => {
            setMatched([]);
            setShowSuccess(false);
            const shuffled = [...basePairs].sort(() => Math.random() - 0.5);
            setShuffledBases(shuffled);
          }}
          className="w-full px-4 py-2 border border-purple-500 text-purple-400 rounded hover:bg-purple-500/10 transition-colors text-sm"
        >
          Reiniciar Puzzle
        </button>
      )}
    </div>
  );
}
