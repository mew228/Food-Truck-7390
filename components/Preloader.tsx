"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
    onDone: () => void;
}

export default function Preloader({ onDone }: Props) {
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(true);
    const rafRef = useRef<number | null>(null);
    const progressRef = useRef(0);

    useEffect(() => {
        const start = performance.now();
        const duration = 2000;

        const tick = (now: number) => {
            const elapsed = now - start;
            const p = Math.min(100, Math.round((elapsed / duration) * 100));
            progressRef.current = p;
            setProgress(p);

            if (p < 100) {
                rafRef.current = requestAnimationFrame(tick);
            } else {
                setTimeout(() => {
                    setVisible(false);
                    setTimeout(onDone, 600);
                }, 400);
            }
        };

        rafRef.current = requestAnimationFrame(tick);
        return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }, [onDone]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed inset-0 z-[999] flex flex-col items-center justify-center overflow-hidden"
                    style={{ background: "#070707" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                    {/* Glow blob — smaller on mobile */}
                    <motion.div
                        className="absolute w-[280px] h-[280px] md:w-[500px] md:h-[500px] rounded-full blur-3xl opacity-20 pointer-events-none"
                        style={{ background: "radial-gradient(circle, #FF7043 0%, transparent 70%)" }}
                        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
                        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                    />

                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-2.5 md:gap-3 mb-10 md:mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <motion.svg
                            width="28" height="28" viewBox="0 0 24 24" fill="none"
                            className="md:w-9 md:h-9"
                            animate={{ scaleY: [1, 1.1, 1], scaleX: [1, 0.95, 1] }}
                            transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                        >
                            <defs>
                                <linearGradient id="pl-flame" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#FF7043" />
                                    <stop offset="100%" stopColor="#FF3D00" />
                                </linearGradient>
                            </defs>
                            <path d="M12 2C12 2 7 7 7 13C7 16.31 9.69 19 13 19C16.31 19 19 16.31 19 13C19 10 17 8 17 8C17 8 16 11 14 11C14 11 15 8 12 2Z" fill="url(#pl-flame)" />
                            <path d="M12 13C12 13 10 14.5 10 16C10 17.1 10.9 18 12 18C13.1 18 14 17.1 14 16C14 14.5 12 13 12 13Z" fill="#FFCCBC" />
                        </motion.svg>

                        <span
                            className="text-3xl md:text-4xl font-black tracking-tight"
                            style={{
                                background: "linear-gradient(90deg, #FF7043 0%, #FF8A65 50%, #E64A19 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Food Truck
                        </span>
                    </motion.div>

                    {/* Progress bar */}
                    <motion.div
                        className="w-48 md:w-60 h-[2px] bg-white/10 rounded-full overflow-hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <motion.div
                            className="h-full rounded-full"
                            style={{
                                background: "linear-gradient(90deg, #FF7043, #FF3D00)",
                                boxShadow: "0 0 10px #FF7043",
                                width: `${progress}%`,
                                transition: "width 0.05s linear",
                            }}
                        />
                    </motion.div>

                    {/* Counter */}
                    <motion.p
                        className="mt-4 text-white/25 text-xs tracking-[0.35em] font-mono"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        {progress}%
                    </motion.p>

                    {/* Tagline */}
                    <motion.p
                        className="absolute bottom-10 md:bottom-14 text-white/15 text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-semibold pb-safe"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        Street Food Reinvented
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
