"use client";

import { motion } from "framer-motion";

const FEATURES = [
    {
        icon: "🔥",
        title: "Live Fire Cooking",
        description: "Every item is cooked fresh over an open flame. No pre-cooked, pre-packaged shortcuts — ever.",
    },
    {
        icon: "🧪",
        title: "Secret Recipes",
        description: "Our signature sauces and mixes are crafted in-house, refined over 5 years of street food research.",
    },
    {
        icon: "🌾",
        title: "Premium Sourcing",
        description: "We source directly from local farms and certified producers. Quality you can taste in every bite.",
    },
    {
        icon: "⚡",
        title: "Ready in 5 Min",
        description: "From grill to hand in under five minutes. Hot, fresh, and ready when you are.",
    },
    {
        icon: "🌍",
        title: "Zero Compromise",
        description: "No artificial flavours, no preservatives. Just real ingredients and real passion.",
    },
];

export default function FeatureStrip() {
    return (
        <section className="py-14 md:py-24 overflow-hidden relative w-full" style={{ background: "linear-gradient(180deg, rgba(5,5,5,0.98) 0%, rgba(10,10,10,0.99) 100%)" }}>
            {/* Section header */}
            <motion.div
                className="text-center mb-8 md:mb-14 px-5 md:px-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, margin: "-80px" }}
            >
                <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-white/30 mb-3 md:mb-4">Why Choose Us</p>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white">
                    The Food Truck{" "}
                    <span
                        style={{
                            background: "linear-gradient(90deg, #FF7043, #FFCA28)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        Difference
                    </span>
                </h2>
            </motion.div>

            {/* Scrollable card row */}
            <div className="flex gap-3 md:gap-5 px-4 md:px-10 overflow-x-auto scrollbar-hide pb-4"
                style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}>
                {FEATURES.map((f, i) => (
                    <motion.div
                        key={f.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -6, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex-shrink-0 w-56 md:w-72 rounded-2xl p-5 md:p-7 relative overflow-hidden"
                        style={{
                            scrollSnapAlign: "start",
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.07)",
                            backdropFilter: "blur(12px)",
                            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                            transition: "box-shadow 0.3s ease",
                        }}
                    >
                        {/* Subtle top glow */}
                        <div
                            className="absolute top-0 left-0 right-0 h-[1px]"
                            style={{
                                background: `linear-gradient(90deg, transparent, rgba(255,112,67,${0.15 + i * 0.08}), transparent)`,
                            }}
                        />

                        <span className="text-3xl md:text-4xl mb-4 md:mb-5 block">{f.icon}</span>
                        <h3 className="text-white font-bold text-base md:text-lg mb-2 md:mb-3">{f.title}</h3>
                        <p className="text-white/40 text-xs md:text-sm leading-relaxed">{f.description}</p>

                        {/* Bottom corner accent */}
                        <div
                            className="absolute bottom-0 right-0 w-12 h-12 md:w-16 md:h-16 rounded-tl-3xl blur-xl opacity-20"
                            style={{ background: "#FF7043" }}
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
