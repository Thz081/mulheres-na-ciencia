// ============================================================
// STARFIELD: Canvas Three.js com 5000 estrelas e parallax
// BUG FIX: Renomeado attribute 'color' para 'starColor' para
// evitar conflito com vertexColors built-in do Three.js
// ============================================================

import { useReducedMotion } from "@/useReducedMotion";
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface StarFieldProps {
  className?: string;
  starCount?: number;
  interactive?: boolean;
}

export default function StarField({ className = '', starCount = 5000, interactive = true }: StarFieldProps) {
  const reduced = useReducedMotion();
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || reduced) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 2000);
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ---- ESTRELAS ----
    const starsGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3); // renomeado de 'colors' para clareza
    const sizes = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = Math.random() * 800 + 100;

      positions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const colorChoice = Math.random();
      if (colorChoice < 0.6) {
        // Branco
        starColors[i * 3] = 1; starColors[i * 3 + 1] = 1; starColors[i * 3 + 2] = 1;
      } else if (colorChoice < 0.85) {
        // Azul claro
        starColors[i * 3] = 0.6; starColors[i * 3 + 1] = 0.8; starColors[i * 3 + 2] = 1;
      } else {
        // Dourado
        starColors[i * 3] = 1; starColors[i * 3 + 1] = 0.9; starColors[i * 3 + 2] = 0.5;
      }

      sizes[i] = Math.random() * 3 + 0.5;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    // CORREÇÃO: usar 'starColor' em vez de 'color' para evitar conflito com Three.js built-in
    starsGeometry.setAttribute('starColor', new THREE.BufferAttribute(starColors, 3));
    starsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const starsMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        attribute float size;
        attribute vec3 starColor;
        varying vec3 vColor;
        void main() {
          vColor = starColor;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float alpha = 1.0 - smoothstep(0.2, 0.5, d);
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      // CORREÇÃO: removido vertexColors: true — conflitava com o attribute 'color' manual
      depthWrite: false,
    });

    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // ---- NEBULOSA 1 (azul) ----
    const nebulaGeo1 = new THREE.SphereGeometry(120, 32, 32);
    const nebulaMat1 = new THREE.MeshBasicMaterial({
      color: 0x001a3a,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
    });
    const nebula1 = new THREE.Mesh(nebulaGeo1, nebulaMat1);
    nebula1.position.set(-200, 100, -300);
    scene.add(nebula1);

    // ---- NEBULOSA 2 (roxo) ----
    const nebulaGeo2 = new THREE.SphereGeometry(100, 32, 32);
    const nebulaMat2 = new THREE.MeshBasicMaterial({
      color: 0x1a0030,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const nebula2 = new THREE.Mesh(nebulaGeo2, nebulaMat2);
    nebula2.position.set(200, -80, -200);
    scene.add(nebula2);

    // ---- MOUSE PARALLAX ----
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    const handleResize = () => {
      if (!mount || reduced) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // ---- ANIMAÇÃO ----
    let time = 0;
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      time += 0.0005;

      stars.rotation.y = time * 0.1;
      stars.rotation.x = time * 0.05;

      if (interactive) {
        camera.position.x += (mouseRef.current.x * 15 - camera.position.x) * 0.02;
        camera.position.y += (-mouseRef.current.y * 10 - camera.position.y) * 0.02;
      }

      nebula1.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
      nebula2.scale.setScalar(1 + Math.sin(time * 1.5 + 1) * 0.05);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      starsGeometry.dispose();
      starsMaterial.dispose();
      nebulaGeo1.dispose();
      nebulaMat1.dispose();
      nebulaGeo2.dispose();
      nebulaMat2.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [starCount, interactive, reduced]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 ${className}`}
      style={{ background: '#000000' }}
    />
  );
}
