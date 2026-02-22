"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
    gradient: string;
    themeColor: string;
}

export default function ToastCart({ gradient, themeColor }: Props) {
    const [visible, setVisible] = useState(false);
    const [count, setCount] = useState(0);

    // Exposed via custom event so page.tsx can trigger it
    useEffect(() => {
        const handler = () => {
            setCount((c) => c + 1);
            setVisible(true);
            const t = setTimeout(() => setVisible(false), 2800);
            return () => clearTimeout(t);
        };
        window.addEventListener("food-truck:add-cart", handler);
        return () => window.removeEventListener("food-truck:add-cart", handler);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key={count}
                    initial={{ opacity: 0, y: 60, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="fixed bottom-24 right-6 z-[80] flex items-center gap-3 px-5 py-3.5 rounded-2xl"
                    style={{
                        background: "rgba(10,10,10,0.85)",
                        backdropFilter: "blur(20px)",
                        border: `1px solid ${themeColor}30`,
                        boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${themeColor}20`,
                    }}
                >
                    <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-lg"
                        style={{ background: gradient }}
                    >
                        🛒
                    </div>
                    <div>
                        <p className="text-white text-sm font-semibold">Added to cart!</p>
                        <p className="text-white/40 text-[11px]">{count} item{count !== 1 ? "s" : ""} in your order</p>
                    </div>
                    <div className="ml-2 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 2l6 6M8 2l-6 6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
