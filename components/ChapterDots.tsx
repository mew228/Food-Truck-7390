"use client";

import { useRef } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

const CHAPTERS = ["Our Story", "The Craft", "The Flavor", "The Promise"];

export default function ChapterDots({ product }: Props) {
    const [active, setActive] = useState(-1);
    const [hovered, setHovered] = useState<number | null>(null);

    const { scrollYProgress } = useScroll();

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        const norm = v / 0.58;
        if (norm < 0.02) setActive(-1);
        else if (norm < 0.25) setActive(0);
        else if (norm < 0.5) setActive(1);
        else if (norm < 0.75) setActive(2);
        else setActive(3);
    });

    const scrollToChapter = (i: number) => {
        const totalPx = document.documentElement.scrollHeight - window.innerHeight;
        const chapterStart = [0.02, 0.15, 0.35, 0.52][i];
        window.scrollTo({ top: totalPx * chapterStart * 0.58, behavior: "smooth" });
    };

    return (
        // Hidden on mobile — dots are too small to tap and take up screen real estate
        <div
            className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-4 items-end hidden md:flex"
            aria-label="Page chapters"
        >
            {CHAPTERS.map((label, i) => {
                const isActive = active === i;
                return (
                    <div
                        key={label}
                        className="flex items-center gap-2.5 cursor-pointer group"
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => scrollToChapter(i)}
                    >
                        {/* Label */}
                        <AnimatePresence>
                            {hovered === i && (
                                <motion.span
                                    initial={{ opacity: 0, x: 8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 8 }}
                                    transition={{ duration: 0.18 }}
                                    className="text-[10px] font-bold uppercase tracking-[0.25em] whitespace-nowrap"
                                    style={{ color: product.themeColor }}
                                >
                                    {label}
                                </motion.span>
                            )}
                        </AnimatePresence>

                        {/* Dot */}
                        <motion.div
                            className="rounded-full border transition-all duration-300"
                            animate={{
                                width: isActive ? 28 : 8,
                                height: isActive ? 8 : 8,
                                borderColor: isActive ? product.themeColor : "rgba(255,255,255,0.2)",
                                backgroundColor: isActive ? product.themeColor : "rgba(255,255,255,0)",
                                boxShadow: isActive ? `0 0 12px ${product.themeColor}80` : "none",
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        />
                    </div>
                );
            })}
        </div>
    );
}
