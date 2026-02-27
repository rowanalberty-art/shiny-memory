"use client";

import { useEffect, useRef } from 'react';

// simple canvas starfield with occasional shooting stars
export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    interface Star { x: number; y: number; r: number; dx: number; dy: number; alpha: number; }
    const stars: Star[] = [];
    const shootingStars: Star[] = [];

    const createStars = (count: number) => {
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.5 + 0.2,
          dx: 0,
          dy: 0,
          alpha: Math.random()
        });
      }
    };

    const createShooting = () => {
      shootingStars.push({
        x: Math.random() * width,
        y: 0,
        r: Math.random() * 2 + 1,
        dx: Math.random() * 6 - 3,
        dy: Math.random() * 6 + 4,
        alpha: 1
      });
    };

    createStars(250);

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#fff';
      stars.forEach(s => {
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      shootingStars.forEach(s => {
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    function update() {
      stars.forEach(s => {
        s.alpha += (Math.random() - 0.5) * 0.01;
        if (s.alpha < 0.2) s.alpha = 0.2;
        if (s.alpha > 1) s.alpha = 1;
      });
      shootingStars.forEach((s, idx) => {
        s.x += s.dx;
        s.y += s.dy;
        s.alpha -= 0.005;
        if (s.alpha <= 0) {
          shootingStars.splice(idx, 1);
        }
      });
    }

    let frame: number;
    function loop() {
      update();
      draw();
      frame = requestAnimationFrame(loop);
    }
    loop();

    const interval = setInterval(() => {
      if (shootingStars.length < 3) createShooting();
    }, 2000 + Math.random() * 3000);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
