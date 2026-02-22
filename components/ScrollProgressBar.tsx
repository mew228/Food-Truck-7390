"use client";

import { useEffect, useRef } from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";

interface Props {
    color: string;
}

export default function ScrollProgressBar({ color }: Props) {
    const barRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

    useMotionValueEvent(smoothProgress, "change", (v) => {
        if (barRef.current) {
            barRef.current.style.transform = `scaleX(${v})`;
        }
    });

    return (
        <div className="fixed top-0 left-0 right-0 h-[1.5px] md:h-[2px] z-[60] bg-white/5">
            <div
                ref={barRef}
                className="h-full origin-left"
                style={{
                    background: color,
                    boxShadow: `0 0 8px ${color}`,
                    transform: "scaleX(0)",
                    transition: "background 0.6s ease",
                }}
            />
        </div>
    );
}
