"use client";

import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    alpha: number;
    radius: number;
    color: string;
}

interface Props {
    color: string;
    secondaryColor: string;
}

// Exposed via ref so parent can trigger a burst at a given position
export function triggerBurst(x: number, y: number) {
    window.dispatchEvent(
        new CustomEvent("food-truck:particle-burst", { detail: { x, y } })
    );
}

export default function ParticleBurst({ color, secondaryColor }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const rafRef = useRef<number | null>(null);

    const colors = [color, secondaryColor, "#FFFFFF", "#FFF3E0"];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const addBurst = (e: Event) => {
            const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail;
            const count = 36;
            for (let i = 0; i < count; i++) {
                const angle = (i / count) * Math.PI * 2;
                const speed = 2.5 + Math.random() * 5;
                const radius = 3 + Math.random() * 5;
                particlesRef.current.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - Math.random() * 3,
                    alpha: 1,
                    radius,
                    color: colors[Math.floor(Math.random() * colors.length)],
                });
            }

            if (rafRef.current === null) animate();
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const alive = particlesRef.current.filter((p) => p.alpha > 0.01);

            for (const p of alive) {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.18; // gravity
                p.vx *= 0.97; // drag
                p.alpha *= 0.93;

                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.shadowBlur = 8;
                ctx.shadowColor = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * p.alpha, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            particlesRef.current = alive;

            if (alive.length > 0) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                rafRef.current = null;
            }
        };

        window.addEventListener("food-truck:particle-burst", addBurst);
        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("food-truck:particle-burst", addBurst);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [color, secondaryColor]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[75] pointer-events-none"
            style={{ mixBlendMode: "screen" }}
        />
    );
}
