"use client";

import { useEffect, useRef } from "react";

export default function MeshGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let gradient: any;
    let destroyed = false;

    // Dynamic import to avoid SSR WebGL crashes
    import("wave-gradient").then(({ WaveGradient }) => {
      if (destroyed) return;

      try {
        gradient = new WaveGradient(canvas, {
          colors: ["#ef008f", "#6ec3f4", "#7038ff", "#ffba27"],
          seed: 4,
          speed: 0.8,
          amplitude: 320,
          fps: 30,
          density: [0.06, 0.16],
        });
      } catch (err) {
        console.warn("WaveGradient WebGL initialization failed:", err);
      }
    });

    return () => {
      destroyed = true;
      if (gradient) {
        gradient.destroy();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
    />
  );
}
