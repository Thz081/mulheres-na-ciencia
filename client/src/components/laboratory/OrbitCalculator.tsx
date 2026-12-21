import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '@/lib/soundManager';

export default function OrbitCalculator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(0);
  const [altitude, setAltitude] = useState(800);
  // Modelo circular com raio em km e parâmetro gravitacional em km³/s².
  const radius = 6371 + altitude;
  const velocity = Math.sqrt(398600 / radius);
  const period = (2 * Math.PI * radius) / velocity / 60;
  const showSuccess = altitude === 400 && angle === 90;

  useEffect(() => {
    if (showSuccess) soundManager.playDiscovery();
  }, [showSuccess]);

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
    const orbitRadius = 75 + altitude / 50;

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
    const vectorLength = velocity * 5;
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
    ctx.fillText(`Velocidade: ${velocity.toFixed(2)} km/s`, 10, 35);

  }, [angle, velocity, altitude]);

  return (
    <div className="w-full space-y-6">
      {/* Canvas */}
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={400}
          height={300}
          aria-hidden="true" className="max-w-full h-auto border-2 border-purple-500/30 rounded-lg bg-slate-950"
        />
      </div>

      <p className="text-sm text-slate-200">
        Ajuste a altitude para 400 km e posicione o satélite em 90°. Observe a seta tangente à órbita.
      </p>
      <div className="space-y-4">
        <div>
          <label htmlFor="orbit-angle">Ângulo orbital · {angle}°</label>
          <input id="orbit-angle" type="range" min="0" max="360" step="5"
            value={angle} aria-valuetext={`${angle} graus`}
            onChange={e => setAngle(Number(e.target.value))}
            className="block h-11 w-full accent-amber-500" />
        </div>
        <div>
          <label htmlFor="orbit-altitude">Altitude · {altitude} km</label>
          <input id="orbit-altitude" type="range" min="200" max="2000" step="50"
            value={altitude} aria-valuetext={`${altitude} quilômetros`}
            onChange={e => setAltitude(Number(e.target.value))}
            className="block h-11 w-full accent-purple-500" />
        </div>
      </div>
      <output className="block text-slate-100">
        Velocidade orbital de {velocity.toFixed(2).replace('.', ',')} km/s ·
        Período de {period.toFixed(1).replace('.', ',')} min
      </output>
      <p className="text-sm text-slate-300">
        Modelo de órbita circular em torno da Terra, sem resistência do ar.
        A velocidade diminui com a altitude. O desenho não está em escala.
      </p>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="p-4 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400 text-center"
        >
          <div aria-hidden="true" className="text-2xl mb-2">🛰️</div>
          <p role="status" className="text-amber-300 font-bold">Desafio concluído!</p>
          <p className="text-amber-400 text-sm">O ângulo muda a posição, mas a velocidade se mantém para a mesma altitude.</p>
        </motion.div>
      )}

      {/* Reset Button */}
      <button
        onClick={() => {
          setAngle(0);
          setAltitude(800);
        }}
        className="w-full px-4 py-2 border border-purple-500 text-purple-400 rounded hover:bg-purple-500/10 transition-colors text-sm"
      >
        Reiniciar Cálculo
      </button>
    </div>
  );
}
