"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MobileSwipeHint() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const isMobile = window.innerWidth < 768;
        if (!isMobile) return;

        // Show after a short delay
        const showTimer = setTimeout(() => setVisible(true), 3000);
        // Auto-dismiss
        const hideTimer = setTimeout(() => setVisible(false), 6000);

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4 }}
                    className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none md:hidden"
                >
                    <div
                        className="flex items-center gap-3 px-5 py-2.5 rounded-full"
                        style={{
                            background: "rgba(0,0,0,0.6)",
                            backdropFilter: "blur(16px)",
                            border: "1px solid rgba(255,255,255,0.1)",
                        }}
                    >
                        <motion.span
                            className="text-white/50 text-lg"
                            animate={{ x: [-4, 4, -4] }}
                            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                        >
                            ←
                        </motion.span>
                        <span className="text-white/40 text-[11px] font-medium tracking-wider uppercase">
                            Swipe to switch
                        </span>
                        <motion.span
                            className="text-white/50 text-lg"
                            animate={{ x: [4, -4, 4] }}
                            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                        >
                            →
                        </motion.span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
