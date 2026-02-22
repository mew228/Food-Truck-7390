"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
    const [mounted, setMounted] = useState(false);
    const [isTouch, setIsTouch] = useState(false);
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMounted(true);
        const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        setIsTouch(touch);
    }, []);

    useEffect(() => {
        if (!mounted || isTouch) return;
        const onMove = (e: MouseEvent) => {
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
            }
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
    }, [mounted, isTouch]);

    if (!mounted || isTouch) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            <div
                ref={dotRef}
                className="absolute top-0 left-0"
                style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "white",
                    willChange: "transform",
                    mixBlendMode: "difference",
                }}
            />
        </div>
    );
}
