// ============================================================
// WARP TRANSITION: Raios de velocidade da luz cobrindo a tela
// Usado no botão "Embarcar" da homepage
// ============================================================

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface WarpTransitionProps {
  active: boolean;
  onComplete?: () => void;
}

export default function WarpTransition({ active, onComplete }: WarpTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const duration = 1500; // 1.5 segundos

    // Gerar raios de warp
    const rays = Array.from({ length: 200 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 4;
      const length = Math.random() * 300 + 100;
      const width = Math.random() * 2 + 0.5;
      const brightness = Math.random() * 0.8 + 0.2;
      return { angle, speed, length, width, brightness, progress: 0 };
    });

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Limpar canvas com fade para preto
      ctx.fillStyle = `rgba(0, 0, 0, ${progress < 0.5 ? 0.1 : 0.3})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Desenhar raios
      rays.forEach((ray) => {
        ray.progress = Math.min(ray.progress + 0.02 + progress * 0.05, 1);

        const startDist = ray.progress * 200 * progress;
        const endDist = startDist + ray.length * progress;

        const x1 = cx + Math.cos(ray.angle) * startDist;
        const y1 = cy + Math.sin(ray.angle) * startDist;
        const x2 = cx + Math.cos(ray.angle) * endDist;
        const y2 = cy + Math.sin(ray.angle) * endDist;

        const opacity = ray.brightness * (1 - progress * 0.5);

        const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
        gradient.addColorStop(0.3, `rgba(200, 230, 255, ${opacity * 0.8})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, ${opacity})`);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = ray.width;
        ctx.stroke();
      });

      // Flash branco no final
      if (progress > 0.7) {
        const flashOpacity = (progress - 0.7) / 0.3;
        ctx.fillStyle = `rgba(255, 255, 255, ${flashOpacity * 0.9})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      startTimeRef.current = 0;
    };
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ background: 'black' }}
      />
    </motion.div>
  );
}
