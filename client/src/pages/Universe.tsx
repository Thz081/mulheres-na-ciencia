import { useReducedMotion } from "@/useReducedMotion";
// ============================================================
// UNIVERSO: Mapa estelar 3D interativo com Three.js
// Cada cientista = uma estrela com tamanho e cor temáticos
// Hover: card flutuante | Click: navegar para a cientista
// ============================================================

import { useEffect, useRef, useState, useCallback } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { scientists, fieldColors } from '@/data/scientists';
import { ArrowLeft, Info } from 'lucide-react';

interface HoveredStar {
  scientist: typeof scientists[0];
  screenX: number;
  screenY: number;
}

export default function Universe() {
  const reduced = useReducedMotion();
  if (!reduced) return <InteractiveUniverse />;
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <a className="text-sky-300 underline" href="/">Voltar ao início</a>
      <h1 className="my-6 text-3xl font-bold">Mapa do Universo</h1>
      <p>Explore as cientistas sem animações.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scientists.map(person => (
          <li key={person.slug}>
            <a className="block rounded-xl border border-sky-300/40 p-4 hover:bg-sky-950"
              href={`/cientistas/${person.slug}`}>
              <strong>{person.name}</strong>
              <span className="block text-sky-200">{person.field}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

function InteractiveUniverse() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredStar, setHoveredStar] = useState<HoveredStar | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showLegend, setShowLegend] = useState(false);
  const [, navigate] = useLocation();
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);
  const starsRef = useRef<THREE.Mesh[]>([]);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const isDraggingRef = useRef(false);
  const previousMouseRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const currentRotationRef = useRef({ x: 0, y: 0 });
  const hoveredMeshRef = useRef<THREE.Mesh | null>(null);

  const handleStarClick = useCallback((scientist: typeof scientists[0]) => {
    navigate(`/cientistas/${scientist.slug}`);
  }, [navigate]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ---- SETUP ----
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 2000);
    camera.position.z = 80;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ---- BACKGROUND STARS ----
    const bgStarsGeo = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      bgPositions[i * 3] = (Math.random() - 0.5) * 1000;
      bgPositions[i * 3 + 1] = (Math.random() - 0.5) * 1000;
      bgPositions[i * 3 + 2] = (Math.random() - 0.5) * 1000;
    }
    bgStarsGeo.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    const bgStarsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.3, transparent: true, opacity: 0.5 });
    scene.add(new THREE.Points(bgStarsGeo, bgStarsMat));

    // ---- SCIENTIST STARS ----
    const starMeshes: THREE.Mesh[] = [];

    // Distribuir estrelas em esfera
    const positions3D = scientists.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / scientists.length);
      const theta = Math.sqrt(scientists.length * Math.PI) * phi;
      const radius = 30 + Math.random() * 20;
      return {
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
      };
    });

    scientists.forEach((scientist, i) => {
      const pos = positions3D[i];
      const size = (scientist.starSize / 5) * 2 + 0.8;

      // Geometria da estrela
      const geo = new THREE.SphereGeometry(size, 16, 16);
      const color = new THREE.Color(scientist.glowColor);

      const mat = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos.x, pos.y, pos.z);
      mesh.userData = { scientist, index: i };
      scene.add(mesh);
      starMeshes.push(mesh);

      // Halo glow
      const haloGeo = new THREE.SphereGeometry(size * 2.5, 16, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(mesh.position);
      scene.add(halo);

      // Conexões entre estrelas próximas (linhas)
      if (i > 0 && Math.random() > 0.6) {
        const prevPos = positions3D[Math.floor(Math.random() * i)];
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(pos.x, pos.y, pos.z),
          new THREE.Vector3(prevPos.x, prevPos.y, prevPos.z),
        ]);
        const lineMat = new THREE.LineBasicMaterial({ color: 0x334455, transparent: true, opacity: 0.3 });
        scene.add(new THREE.Line(lineGeo, lineMat));
      }
    });

    starsRef.current = starMeshes;
    setIsLoading(false);

    // ---- RAYCASTER ----
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDraggingRef.current) {
        const deltaX = e.clientX - previousMouseRef.current.x;
        const deltaY = e.clientY - previousMouseRef.current.y;
        targetRotationRef.current.y += deltaX * 0.005;
        targetRotationRef.current.x += deltaY * 0.005;
        previousMouseRef.current = { x: e.clientX, y: e.clientY };
        return;
      }

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(starMeshes);

      if (intersects.length > 0) {
        const mesh = intersects[0].object as THREE.Mesh;
        const scientist = mesh.userData.scientist;

        if (hoveredMeshRef.current !== mesh) {
          // Reset previous
          if (hoveredMeshRef.current) {
            const prevMat = hoveredMeshRef.current.material as THREE.MeshBasicMaterial;
            prevMat.color.set(hoveredMeshRef.current.userData.scientist.glowColor);
          }
          hoveredMeshRef.current = mesh;
          const mat = mesh.material as THREE.MeshBasicMaterial;
          mat.color.set(0xffffff);
          mount.style.cursor = 'pointer';
        }

        setHoveredStar({
          scientist,
          screenX: e.clientX,
          screenY: e.clientY,
        });
      } else {
        if (hoveredMeshRef.current) {
          const mat = hoveredMeshRef.current.material as THREE.MeshBasicMaterial;
          mat.color.set(hoveredMeshRef.current.userData.scientist.glowColor);
          hoveredMeshRef.current = null;
          mount.style.cursor = 'grab';
        }
        setHoveredStar(null);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMouseRef.current = { x: e.clientX, y: e.clientY };
      mount.style.cursor = 'grabbing';
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      mount.style.cursor = 'grab';
    };

    const handleClick = (e: MouseEvent) => {
      if (Math.abs(e.clientX - previousMouseRef.current.x) > 5) return;
      const rect = mount.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(starMeshes);
      if (intersects.length > 0) {
        const scientist = intersects[0].object.userData.scientist;
        handleStarClick(scientist);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      camera.position.z = Math.max(20, Math.min(150, camera.position.z + e.deltaY * 0.05));
    };

    // ---- TOUCH EVENTS FOR MOBILE ----
    let touchStartDistance = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        touchStartDistance = Math.sqrt(dx * dx + dy * dy);
      } else if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        mount.style.cursor = 'grabbing';
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const currentDistance = Math.sqrt(dx * dx + dy * dy);
        const delta = currentDistance - touchStartDistance;
        camera.position.z = Math.max(20, Math.min(150, camera.position.z - delta * 0.1));
        touchStartDistance = currentDistance;
      } else if (e.touches.length === 1 && isDraggingRef.current) {
        const deltaX = e.touches[0].clientX - previousMouseRef.current.x;
        const deltaY = e.touches[0].clientY - previousMouseRef.current.y;
        targetRotationRef.current.y += deltaX * 0.005;
        targetRotationRef.current.x += deltaY * 0.005;
        previousMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
      mount.style.cursor = 'grab';
      touchStartDistance = 0;
    };

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    mount.addEventListener('mousemove', handleMouseMove);
    mount.addEventListener('mousedown', handleMouseDown);
    mount.addEventListener('mouseup', handleMouseUp);
    mount.addEventListener('click', handleClick);
    mount.addEventListener('wheel', handleWheel);
    mount.addEventListener('touchstart', handleTouchStart, { passive: true });
    mount.addEventListener('touchmove', handleTouchMove, { passive: true });
    mount.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('resize', handleResize);
    mount.style.cursor = 'grab';

    // ---- ANIMAÇÃO ----
    let time = 0;
    const groupRef = new THREE.Group();
    starMeshes.forEach((m) => {
      scene.remove(m);
      groupRef.add(m);
    });
    scene.add(groupRef);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      time += 0.005;

      // Smooth rotation
      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.05;
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.05;

      if (!isDraggingRef.current) {
        targetRotationRef.current.y += 0.001;
      }

      groupRef.rotation.x = currentRotationRef.current.x;
      groupRef.rotation.y = currentRotationRef.current.y;

      // Pulso das estrelas
      starMeshes.forEach((mesh, i) => {
        const scale = 1 + Math.sin(time * 2 + i * 0.5) * 0.1;
        mesh.scale.setScalar(scale);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      mount.removeEventListener('mousemove', handleMouseMove);
      mount.removeEventListener('mousedown', handleMouseDown);
      mount.removeEventListener('mouseup', handleMouseUp);
      mount.removeEventListener('click', handleClick);
      mount.removeEventListener('wheel', handleWheel);
      mount.removeEventListener('touchstart', handleTouchStart);
      mount.removeEventListener('touchmove', handleTouchMove);
      mount.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [handleStarClick]);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Loading */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-black flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-12 h-12 border-2 border-[#00BFFF]/30 border-t-[#00BFFF] rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white/40 font-mono text-sm">Carregando universo...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Three.js Canvas */}
      <div ref={mountRef} className="w-full h-full" />

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between pointer-events-auto">
          <a href="/">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
            >
              <ArrowLeft size={16} />
              <span className="font-mono">Voltar</span>
            </motion.button>
          </a>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-display font-bold text-white text-xl">Mapa do Universo</h1>
            <p className="text-white/40 text-xs font-mono mt-1">
              {scientists.length} estrelas · Arraste para explorar · Clique para descobrir
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setShowLegend(!showLegend)}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm pointer-events-auto"
          >
            <Info size={16} />
            <span className="font-mono">Legenda</span>
          </motion.button>
        </div>

        {/* Legenda */}
        <AnimatePresence>
          {showLegend && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-20 right-6 cosmos-card rounded-xl p-4 pointer-events-auto"
            >
              <h3 className="font-display font-semibold text-white text-sm mb-3">Áreas do Conhecimento</h3>
              <div className="flex flex-col gap-2">
                {Object.entries(fieldColors).map(([field, color]) => (
                  <div key={field} className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
                    />
                    <span className="text-white/60 text-xs">{field}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-white/10">
                <p className="text-white/30 text-xs">Tamanho = impacto científico</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/20 text-xs font-mono text-center"
        >
          Scroll para zoom · Arraste para rotacionar
        </motion.div>
      </div>

      {/* Hover Card */}
      <AnimatePresence>
        {hoveredStar && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute z-20 pointer-events-none"
            style={{
              left: Math.min(hoveredStar.screenX + 20, window.innerWidth - 220),
              top: Math.min(hoveredStar.screenY - 80, window.innerHeight - 160),
            }}
          >
            <div
              className="cosmos-card rounded-xl p-4 w-48 border"
              style={{ borderColor: `${hoveredStar.scientist.glowColor}40` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-3 h-3 rounded-full animate-star-pulse"
                  style={{
                    backgroundColor: hoveredStar.scientist.glowColor,
                    boxShadow: `0 0 8px ${hoveredStar.scientist.glowColor}`,
                  }}
                />
                <span className="font-display font-bold text-white text-sm">
                  {hoveredStar.scientist.name}
                </span>
              </div>
              <p className="text-white/50 text-xs mb-2">{hoveredStar.scientist.fieldCategory}</p>
              <p className="text-white/70 text-xs leading-relaxed italic">
                "{hoveredStar.scientist.tagline.substring(0, 80)}..."
              </p>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: hoveredStar.scientist.starSize }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: hoveredStar.scientist.glowColor }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
