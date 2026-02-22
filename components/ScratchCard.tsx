"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
    themeColor: string;
}

export default function ScratchCard({ themeColor }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [isScratching, setIsScratching] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        // Wait for actual size to be computed
        const rect = canvas.parentElement?.getBoundingClientRect();
        if (rect) {
            canvas.width = rect.width;
            canvas.height = rect.height;
        }

        // Fill with gradient or solid "silver"
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, "#e2e2e2");
        gradient.addColorStop(0.5, "#ffffff");
        gradient.addColorStop(1, "#c4c4c4");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add some noise/texture to look like a scratch card
        for (let i = 0; i < 2000; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.05)";
            ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
        }

        // Add text on the 'silver' layer
        ctx.font = "bold 16px Inter, sans-serif";
        ctx.fillStyle = "#888";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("SCRATCH HERE", canvas.width / 2, canvas.height / 2);

        ctx.globalCompositeOperation = "destination-out";
    }, []);

    const handleScratch = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        if (isRevealed) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        let clientX, clientY;

        if ("touches" in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = (e as React.MouseEvent).clientX;
            clientY = (e as React.MouseEvent).clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();

        checkRevealed(ctx, canvas.width, canvas.height);
    };

    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        setIsScratching(true);
        handleScratch(e);
    };

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (isScratching) handleScratch(e);
    };

    const handleMouseUp = () => {
        setIsScratching(false);
    };

    const checkRevealed = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;
        let transparentCount = 0;

        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) transparentCount++;
        }

        const totalPixels = width * height;
        const percentRevealed = (transparentCount / totalPixels) * 100;

        if (percentRevealed > 45 && !isRevealed) {
            setIsRevealed(true);
            // Optional: fade out the rest of the canvas smoothly
            canvasRef.current!.style.transition = "opacity 0.6s ease";
            canvasRef.current!.style.opacity = "0";
        }
    };

    return (
        <div className="relative w-full h-[80px] rounded-xl overflow-hidden mt-2 select-none" style={{ border: "1px dashed rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)" }}>
            {/* The Secret Code behind the scratch layer */}
            <div className="absolute inset-0 flex items-center justify-center flex-col z-0">
                <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-1">Promo Code</span>
                <span
                    className="text-2xl font-black tracking-wider"
                    style={{
                        background: `linear-gradient(90deg, ${themeColor} 0%, #ffffff 100%)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}
                >
                    TRUCK10
                </span>
            </div>

            {/* The Scratchable Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-10 cursor-crosshair touch-none"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchMove={handleMouseMove}
                onTouchEnd={handleMouseUp}
            />

            <AnimatePresence>
                {isRevealed && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute top-2 right-2 flex items-center justify-center bg-green-500/20 text-green-400 p-1 rounded-full border border-green-500/30"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                            <path d="M20 6L9 17l-5-5" />
                        </svg>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
