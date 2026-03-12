import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '@/lib/soundManager';

export default function OrbitCalculator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(0);
  const [velocity, setVelocity] = useState(50);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const earthRadius = 20;
    const orbitRadius = 80;

    // Draw orbit path
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Draw Earth
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(centerX, centerY, earthRadius, 0, Math.PI * 2);
    ctx.fill();

    // Draw glow around Earth
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(centerX, centerY, earthRadius + 5, 0, Math.PI * 2);
    ctx.stroke();

    // Calculate satellite position
    const rad = (angle * Math.PI) / 180;
    const satX = centerX + orbitRadius * Math.cos(rad);
    const satY = centerY + orbitRadius * Math.sin(rad);

    // Draw satellite trajectory
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(satX, satY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw satellite
    ctx.fillStyle = '#a855f7';
    ctx.beginPath();
    ctx.arc(satX, satY, 8, 0, Math.PI * 2);
    ctx.fill();

    // Draw satellite glow
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(satX, satY, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Draw velocity vector
    const vectorLength = (velocity / 100) * 40;
    const vx = Math.cos(rad + Math.PI / 2) * vectorLength;
    const vy = Math.sin(rad + Math.PI / 2) * vectorLength;

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(satX, satY);
    ctx.lineTo(satX + vx, satY + vy);
    ctx.stroke();

    // Draw arrow head
    const arrowSize = 6;
    const arrowAngle = Math.atan2(vy, vx);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(satX + vx, satY + vy);
    ctx.lineTo(satX + vx - arrowSize * Math.cos(arrowAngle - Math.PI / 6), satY + vy - arrowSize * Math.sin(arrowAngle - Math.PI / 6));
    ctx.lineTo(satX + vx - arrowSize * Math.cos(arrowAngle + Math.PI / 6), satY + vy - arrowSize * Math.sin(arrowAngle + Math.PI / 6));
    ctx.fill();

    // Draw info text
    ctx.fillStyle = '#e0e7ff';
    ctx.font = '12px monospace';
    ctx.fillText(`Ângulo: ${angle.toFixed(0)}°`, 10, 20);
    ctx.fillText(`Velocidade: ${velocity.toFixed(0)} km/s`, 10, 35);

    // Check for stable orbit (velocity around 50-70)
    if (velocity >= 45 && velocity <= 75 && angle > 350) {
      soundManager.playDiscovery();
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  }, [angle, velocity]);

  return (
    <div className="w-full space-y-6">
      {/* Canvas */}
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={400}
          height={300}
          className="border-2 border-purple-500/30 rounded-lg bg-slate-950"
        />
      </div>

      {/* Controls */}
      <div className="space-y-4">
        {/* Angle Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm text-amber-400 font-bold">Ângulo Orbital</label>
            <span className="text-amber-300 text-sm">{angle.toFixed(0)}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <p className="text-xs text-slate-400 mt-1">Arraste para rotacionar o satélite</p>
        </div>

        {/* Velocity Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm text-purple-400 font-bold">Velocidade</label>
            <span className="text-purple-300 text-sm">{velocity.toFixed(0)} km/s</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={velocity}
            onChange={(e) => setVelocity(Number(e.target.value))}
            className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <p className="text-xs text-slate-400 mt-1">Velocidade ideal: 45-75 km/s</p>
        </div>
      </div>

      {/* Info Box */}
      <div className="p-3 rounded-lg bg-slate-900/50 border border-purple-500/30">
        <p className="text-xs text-slate-300">
          <span className="text-purple-400 font-bold">Dica:</span> Katherine Johnson calculava trajetórias assim para o Apollo 11. Encontre a velocidade certa para uma órbita estável!
        </p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="p-4 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400 text-center"
        >
          <div className="text-2xl mb-2">🛰️</div>
          <p className="text-amber-300 font-bold">Órbita Estável Alcançada!</p>
          <p className="text-amber-400 text-sm">Katherine Johnson aprovaria seus cálculos.</p>
        </motion.div>
      )}

      {/* Reset Button */}
      <button
        onClick={() => {
          setAngle(0);
          setVelocity(50);
          setShowSuccess(false);
        }}
        className="w-full px-4 py-2 border border-purple-500 text-purple-400 rounded hover:bg-purple-500/10 transition-colors text-sm"
      >
        Reiniciar Cálculo
      </button>
    </div>
  );
}
