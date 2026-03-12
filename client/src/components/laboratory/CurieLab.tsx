import { useState } from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '@/lib/soundManager';

interface Stage {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

const stages: Stage[] = [
  { id: 'grinding', name: 'Moagem', description: 'Esmague a pechblenda', icon: '⚙️', color: 'from-amber-600 to-amber-800' },
  { id: 'dissolution', name: 'Dissolução', description: 'Dissolva em ácido', icon: '🧪', color: 'from-orange-600 to-orange-800' },
  { id: 'filtration', name: 'Filtração', description: 'Filtre as impurezas', icon: '🔍', color: 'from-yellow-600 to-yellow-800' },
  { id: 'precipitation', name: 'Precipitação', description: 'Precipite o Rádio', icon: '✨', color: 'from-blue-500 to-cyan-400' },
];

export default function CurieLab() {
  const [completedStages, setCompletedStages] = useState<string[]>([]);
  const [draggedStage, setDraggedStage] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDragStart = (stageId: string) => {
    setDraggedStage(stageId);
  };

  const handleDrop = (stageId: string) => {
    if (draggedStage === stageId && !completedStages.includes(stageId)) {
      const newCompleted = [...completedStages, stageId];
      setCompletedStages(newCompleted);
      
      if (newCompleted.length === stages.length) {
        soundManager.playDiscovery();
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
    }
    setDraggedStage(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const progress = (completedStages.length / stages.length) * 100;

  return (
    <div className="w-full space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-cyan-400">Progresso da Extração</span>
          <span className="text-cyan-300">{completedStages.length}/{stages.length}</span>
        </div>
        <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-cyan-500/30">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Stages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stages.map((stage, index) => (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            draggable
            onDragStart={() => handleDragStart(stage.id)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(stage.id)}
            className={`relative p-4 rounded-lg border-2 cursor-move transition-all ${
              completedStages.includes(stage.id)
                ? `border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/50`
                : draggedStage === stage.id
                ? 'border-yellow-400 bg-yellow-500/10'
                : 'border-cyan-500/30 bg-slate-900/50 hover:border-cyan-400'
            }`}
          >
            {/* Completed Check */}
            {completedStages.includes(stage.id) && (
              <motion.div
                className="absolute top-2 right-2 w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <span className="text-white text-sm">✓</span>
              </motion.div>
            )}

            {/* Icon */}
            <div className="text-3xl mb-2">{stage.icon}</div>

            {/* Content */}
            <h3 className="text-cyan-300 font-bold text-sm">{stage.name}</h3>
            <p className="text-slate-400 text-xs">{stage.description}</p>

            {/* Drag Instruction */}
            {!completedStages.includes(stage.id) && (
              <div className="text-xs text-cyan-500/60 mt-2">Arraste para completar</div>
            )}

            {/* Glow Effect */}
            {completedStages.includes(stage.id) && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-cyan-500/20 blur-xl"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="p-4 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400 text-center"
        >
          <div className="text-2xl mb-2">🎉</div>
          <p className="text-cyan-300 font-bold">Rádio Extraído com Sucesso!</p>
          <p className="text-cyan-400 text-sm">Marie Curie teria ficado orgulhosa.</p>
        </motion.div>
      )}

      {/* Reset Button */}
      {completedStages.length > 0 && (
        <button
          onClick={() => {
            setCompletedStages([]);
            setShowSuccess(false);
          }}
          className="w-full px-4 py-2 border border-cyan-500 text-cyan-400 rounded hover:bg-cyan-500/10 transition-colors text-sm"
        >
          Reiniciar Experimento
        </button>
      )}
    </div>
  );
}
