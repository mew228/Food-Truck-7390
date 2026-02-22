"use client";

import { motion } from "framer-motion";

interface Props {
    items: string[];
    speed?: number; // Duration in seconds for one full translation
}

export default function Marquee({ items, speed = 40 }: Props) {
    // Duplicate items to ensure smooth infinite scrolling
    const repeatedItems = [...items, ...items, ...items, ...items];

    return (
        <div className="w-full overflow-hidden flex whitespace-nowrap bg-black/20 border-y border-white/5 py-3">
            <motion.div
                className="flex items-center gap-12"
                initial={{ x: 0 }}
                animate={{ x: "-50%" }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: speed,
                }}
            >
                {repeatedItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-12">
                        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-semibold">
                            {item}
                        </span>
                        <span className="text-white/20 text-[10px]">•</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
