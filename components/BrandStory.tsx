"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BrandStory() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onToggle = () => setOpen(prev => !prev);
        const onClose = () => setOpen(false);

        // We hijack the original link click if we change the link to a button later,
        // or we just listen for a custom event.
        const onHashChange = () => {
            if (window.location.hash === "#story") {
                setOpen(true);
                // Remove the hash without scrolling
                window.history.replaceState(null, "", window.location.pathname);
            }
        };

        window.addEventListener("hashchange", onHashChange);
        window.addEventListener("food-truck:toggle-story", onToggle);

        // Check initial hash
        if (window.location.hash === "#story") {
            setOpen(true);
            window.history.replaceState(null, "", window.location.pathname);
        }

        return () => {
            window.removeEventListener("hashchange", onHashChange);
            window.removeEventListener("food-truck:toggle-story", onToggle);
        };
    }, []);

    const timeline = [
        {
            year: "2018",
            title: "The Tin Push-Cart",
            text: "It started with a tiny, rusted tin cart on the corner of 5th & Main. We couldn't afford a truck, but we had a fire oven and a dream to serve the best uncompromised street food."
        },
        {
            year: "2020",
            title: "The Golden Truffle Accident",
            text: "While experimenting late one night, we accidentally combined imported truffles with our aged cheddar. The resulting burger sold out in 14 minutes the next day. A legend was born."
        },
        {
            year: "2023",
            title: "Truck 01 Launches",
            text: "Crowd-funded by our loyal 5th & Main regulars, we bought a beautiful matte black step-van, installed a commercial stone oven, and took our recipes to the entire city."
        },
        {
            year: "Today",
            title: "No Shortcuts",
            text: "Even though we serve thousands daily, we still hand-press every patty and source every tomato from the same local farm we started with. The fire remains."
        }
    ];

    const handleDragEnd = (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
        if (info.offset.x < -100 || info.velocity.x < -500) {
            setOpen(false); // Close on swipe left
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-[60] bg-black/60"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                        style={{ backdropFilter: "blur(4px)" }}
                    />

                    {/* Drawer (Opens from LEFT unlike cart) */}
                    <motion.div
                        className="fixed top-0 left-0 h-full w-full sm:w-[480px] z-[70] flex flex-col overflow-hidden"
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={{ right: 0, left: 0.4 }}
                        onDragEnd={handleDragEnd}
                        style={{
                            background: "linear-gradient(135deg, rgba(20,20,20,0.95) 0%, rgba(10,10,10,0.98) 100%)",
                            backdropFilter: "blur(40px)",
                            borderRight: "1px solid rgba(255,255,255,0.07)",
                            boxShadow: "20px 0 60px rgba(0,0,0,0.5)",
                        }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 md:px-8 py-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                            <div>
                                <h2 className="text-white font-black text-2xl tracking-tight">Our Story</h2>
                                <p className="text-orange-500 font-bold text-[10px] tracking-[0.3em] uppercase mt-1">Forged in fire</p>
                            </div>
                            <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                            </button>
                        </div>

                        {/* Timeline Content */}
                        <div className="flex-1 overflow-y-auto px-6 md:px-8 py-8 custom-scrollbar relative">
                            {/* Vertical Line */}
                            <div className="absolute left-10 md:left-12 top-10 bottom-10 w-[2px] bg-gradient-to-b from-orange-500/50 via-red-500/20 to-transparent" />

                            <div className="space-y-12">
                                {timeline.map((item, i) => (
                                    <motion.div
                                        key={item.year}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-50px" }}
                                        transition={{ delay: i * 0.15 }}
                                        className="relative pl-12"
                                    >
                                        {/* Timeline Dot */}
                                        <div className="absolute left-[-21px] top-1 w-3 h-3 rounded-full bg-orange-500 border-[3px] border-[#141414] shadow-[0_0_10px_rgba(249,115,22,0.5)]" />

                                        <div className="mb-1 text-orange-400 font-black text-xl tracking-tight">{item.year}</div>
                                        <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                                        <p className="text-white/40 text-[13px] leading-relaxed relative">
                                            {item.text}
                                            {/* Decorative quote mark */}
                                            {i === 3 && <span className="absolute -top-6 -left-4 text-7xl text-white/5 font-serif pointer-events-none">"</span>}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Final decorative element */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                className="mt-16 text-center pb-8"
                            >
                                <div className="w-12 h-1 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mx-auto rounded-full mb-4" />
                                <span className="text-white/20 text-[10px] tracking-widest uppercase font-bold">The journey continues</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
