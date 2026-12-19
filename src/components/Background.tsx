import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useMotionPreference";

/**
 * Deliberately small WebGL footprint: two point clouds, additive blending,
 * capped DPR and a paused loop when the tab is hidden. Pure decoration.
 */
export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    const group = new THREE.Group();
    scene.add(group);

    const count = window.innerWidth < 768 ? 320 : 900;

    const buildCloud = (amount: number, color: number, size: number, spread: number, opacity: number) => {
      const positions = new Float32Array(amount * 3);
      for (let i = 0; i < amount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * spread;
        positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.62;
        positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color,
        size,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      const points = new THREE.Points(geometry, material);
      group.add(points);
      return { geometry, material };
    };

    const disposables = [
      buildCloud(count, 0xffffff, 0.026, 22, 0.5),
      buildCloud(Math.floor(count / 2.4), 0xe11d2e, 0.055, 17, 0.62),
      buildCloud(Math.floor(count / 6), 0xff4757, 0.095, 13, 0.4),
    ];

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let frame = 0;
    let running = true;
    const clock = new THREE.Clock();

    const render = () => {
      if (!running) return;
      const elapsed = clock.getElapsedTime();

      group.rotation.y = elapsed * 0.026 + pointer.x * 0.12;
      group.rotation.x = pointer.y * 0.06;
      camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.035;
      camera.position.y += (-pointer.y * 0.45 - camera.position.y) * 0.035;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };

    render();

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        render();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      disposables.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-70" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 72% 12%, rgba(225,29,46,0.055), transparent 62%), radial-gradient(ellipse 60% 45% at 12% 78%, rgba(225,29,46,0.04), transparent 65%)",
        }}
      />
    </div>
  );
}
