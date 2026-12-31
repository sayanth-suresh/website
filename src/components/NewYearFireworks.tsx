"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

const COLORS = [
  "#00b4d8",
  "#7ee3ce",
  "#ffd166",
  "#ff6b6b",
  "#ffffff",
  "#38bdf8",
  "#f472b6",
];

export default function NewYearFireworks() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  const isAdmin =
    pathname?.startsWith("/admin") || pathname?.startsWith("/evion-portal");

  useEffect(() => {
    if (isAdmin || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(t);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];

    const spawnRocket = () => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      rockets.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: height + 10,
        targetY: height * (0.14 + Math.random() * 0.34),
        vy: -(8.5 + Math.random() * 4.5),
        color,
      });
    };

    const burst = (x: number, y: number, baseColor: string) => {
      const count = 46 + Math.floor(Math.random() * 28);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.8 + Math.random() * 5.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.014,
          color: Math.random() > 0.25 ? baseColor : "#ffffff",
          size: 1.8 + Math.random() * 2.2,
        });
      }
    };

    // Launch initial salvo
    spawnRocket();
    setTimeout(spawnRocket, 220);
    setTimeout(spawnRocket, 480);

    const launchInterval = setInterval(() => {
      spawnRocket();
    }, 520);

    const stopLaunchingTimer = setTimeout(() => {
      clearInterval(launchInterval);
      setFadingOut(true);
    }, 3600);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 4800);

    let rafId = 0;
    const render = () => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          burst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065; // gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(launchInterval);
      clearTimeout(stopLaunchingTimer);
      clearTimeout(hideTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [isAdmin]);

  if (isAdmin || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[99990] pointer-events-none transition-opacity duration-1000 ${
        fadingOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-22 sm:top-24 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-[#06283d]/90 border border-[#7ee3ce]/45 text-white shadow-[0_12px_32px_rgba(6,40,61,0.35)] backdrop-blur-md flex items-center gap-2 whitespace-nowrap">
        <span className="text-sm sm:text-base">🎆</span>
        <span className="font-display font-black text-xs sm:text-sm uppercase tracking-[0.16em] text-[#7ee3ce]">
          Happy New Year 2027
        </span>
      </div>
    </div>
  );
}
