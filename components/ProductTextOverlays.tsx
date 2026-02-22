"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

export default function ProductTextOverlays({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Section 1: 0.0 – 0.2
    const opacity1 = useTransform(scrollYProgress, [0.0, 0.06, 0.16, 0.22], [0, 1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0.0, 0.06, 0.16, 0.22], [70, 0, 0, -70]);

    // Section 2: 0.22 – 0.45
    const opacity2 = useTransform(scrollYProgress, [0.22, 0.28, 0.4, 0.46], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.22, 0.28, 0.4, 0.46], [70, 0, 0, -70]);

    // Section 3: 0.46 – 0.7
    const opacity3 = useTransform(scrollYProgress, [0.46, 0.52, 0.66, 0.72], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.46, 0.52, 0.66, 0.72], [70, 0, 0, -70]);

    // Section 4: 0.72 – 0.95
    const opacity4 = useTransform(scrollYProgress, [0.72, 0.78, 0.9, 0.96], [0, 1, 1, 0]);
    const y4 = useTransform(scrollYProgress, [0.72, 0.78, 0.9, 0.96], [70, 0, 0, -70]);

    // Scroll cue opacity
    const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);

    const sections = [
        { section: product.section1, opacity: opacity1, y: y1 },
        { section: product.section2, opacity: opacity2, y: y2 },
        { section: product.section3, opacity: opacity3, y: y3 },
        { section: product.section4, opacity: opacity4, y: y4 },
    ];

    const scrollHeight = isMobile ? "h-[350vh]" : "h-[500vh]";

    return (
        <div ref={containerRef} className={`absolute inset-0 ${scrollHeight} pointer-events-none`}>
            <div className="sticky top-0 h-screen flex items-center justify-center relative">
                {sections.map((item, index) => (
                    <motion.div
                        key={index}
                        className="absolute inset-0 flex flex-col items-center justify-center px-5 md:px-6 text-overlay"
                        style={{ opacity: item.opacity, y: item.y }}
                    >
                        {/* Section number badge */}
                        <motion.span
                            className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] md:tracking-[0.35em] mb-4 md:mb-5 px-3 md:px-4 py-1 md:py-1.5 rounded-full"
                            style={{
                                background: `${product.themeColor}20`,
                                color: product.themeColor,
                                border: `1px solid ${product.themeColor}30`,
                            }}
                        >
                            {["Our Story", "The Craft", "The Flavor", "The Promise"][index]}
                        </motion.span>

                        <h2
                            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-center leading-tight text-white"
                            style={{
                                textShadow: `0 4px 40px rgba(0,0,0,0.5), 0 0 80px ${product.themeColor}30`,
                                filter: "drop-shadow(0 2px 16px rgba(0,0,0,0.4))",
                            }}
                        >
                            {item.section.title}
                        </h2>
                        {item.section.subtitle && (
                            <p className="mt-3 md:mt-5 text-base md:text-2xl text-white/65 text-center max-w-[280px] sm:max-w-lg md:max-w-xl font-light tracking-wide leading-relaxed"
                                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>
                                {item.section.subtitle}
                            </p>
                        )}
                    </motion.div>
                ))}

                {/* Scroll cue */}
                <motion.div
                    className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    style={{ opacity: scrollCueOpacity }}
                >
                    <span className="text-white/30 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
                    <motion.div
                        className="w-[1px] h-6 md:h-8 origin-top"
                        style={{ background: `linear-gradient(to bottom, ${product.themeColor}, transparent)` }}
                        animate={{ scaleY: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                    />
                </motion.div>
            </div>
        </div>
    );
}
