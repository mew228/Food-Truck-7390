"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

const INGREDIENTS = [
    {
        name: "Aged Wisconsin Cheddar",
        origin: "Monroe, WI",
        desc: "Aged for 2 years in natural caves. Sharp, crystalline, and melting perfectly on every patty.",
        emoji: "🧀",
        color: "#FBBF24" // amber-400
    },
    {
        name: "100% Angus Beef",
        origin: "Local Farms",
        desc: "Never frozen. Custom blend of chuck, brisket, and short rib ground fresh every morning.",
        emoji: "🥩",
        color: "#EF4444" // red-500
    },
    {
        name: "Heirloom Tomatoes",
        origin: "Green Valley",
        desc: "Hand-picked daily. Sweet, juicy, and sliced thick to balance the savory umami profiles.",
        emoji: "🍅",
        color: "#F87171" // red-400
    },
    {
        name: "Artisan Brioche",
        origin: "Pierre's Bakery",
        desc: "Toasted to golden perfection. Pillowy soft with just enough structure to hold the juices.",
        emoji: "🍞",
        color: "#D97706" // amber-600
    }
];

function IngredientCard({ ing, index, isMobile }: { ing: typeof INGREDIENTS[0], index: number, isMobile: boolean }) {
    const boundingRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseXSpring = useSpring(x, { stiffness: 400, damping: 25 });
    const mouseYSpring = useSpring(y, { stiffness: 400, damping: 25 });

    // Invert rotation for a natural "tilt towards mouse" feel
    const rotateX = useMotionTemplate`${mouseYSpring}deg`;
    const rotateY = useMotionTemplate`${mouseXSpring}deg`;

    const handleMouseMove = (ev: React.MouseEvent<HTMLDivElement>) => {
        if (isMobile || !boundingRef.current) return;
        const rect = boundingRef.current.getBoundingClientRect();
        // Calculate position relative to center [-1, 1]
        const localX = (ev.clientX - rect.left) / rect.width - 0.5;
        const localY = (ev.clientY - rect.top) / rect.height - 0.5;

        x.set(localX * 25); // max 12.5 deg tilt
        y.set(localY * -25);
    };

    const handleMouseLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            ref={boundingRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-full h-full"
            style={{ perspective: isMobile ? "none" : 1000 }}
        >
            <motion.div
                className="h-full p-6 md:p-8 rounded-3xl overflow-hidden relative group"
                style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    ...(isMobile ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" as const }),
                }}
            >
                {/* Background glow injected on hover */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                    style={{ background: `radial-gradient(circle at center, ${ing.color} 0%, transparent 70%)` }}
                />

                <div style={isMobile ? {} : { transform: "translateZ(40px)" }} className="relative z-10">
                    <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg"
                        style={{ background: `${ing.color}20`, border: `1px solid ${ing.color}40`, textShadow: `0 0 20px ${ing.color}80` }}
                    >
                        {ing.emoji}
                    </div>

                    <h4 className="text-xl font-bold mb-1 transition-colors duration-300"
                        style={{ color: "rgba(255,255,255,0.95)" }}>
                        {ing.name}
                    </h4>

                    <p className="text-[10px] uppercase font-bold tracking-widest mb-4" style={{ color: ing.color }}>
                        Origin: {ing.origin}
                    </p>

                    <p className="text-white/50 text-sm leading-relaxed">
                        {ing.desc}
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function AboutSection() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    return (
        <section id="about" className="py-24 px-4 md:py-32 md:px-8 relative overflow-hidden" style={{ background: "rgba(5,5,5,0.98)" }}>
            {/* Minimalist background grid */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16 md:mb-24">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="text-orange-500 font-bold text-[11px] uppercase tracking-[0.4em] mb-4"
                    >
                        Our Commitment
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white mb-6"
                    >
                        We Build Real Food.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                        className="text-white/40 text-base md:text-xl max-w-2xl mx-auto"
                    >
                        No mystery meats. No artificial binders. Just premium, locally sourced ingredients treated with the respect they deserve over an open flame.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {INGREDIENTS.map((ing, i) => (
                        <IngredientCard key={ing.name} ing={ing} index={i} isMobile={isMobile} />
                    ))}
                </div>
            </div>
        </section>
    );
}
