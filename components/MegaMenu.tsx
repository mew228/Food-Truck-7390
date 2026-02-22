"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";

export default function MegaMenu() {
    const [open, setOpen] = useState(false);
    const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
    const [isSecretUnlocked, setIsSecretUnlocked] = useState(false);

    useEffect(() => {
        const unlocked = localStorage.getItem("food-truck-secret");
        if (unlocked) setIsSecretUnlocked(true);

        const onToggle = () => setOpen(prev => !prev);
        const onUnlock = () => setIsSecretUnlocked(true);
        const onClose = () => setOpen(false);

        window.addEventListener("food-truck:toggle-menu", onToggle);
        window.addEventListener("food-truck:unlock-secret", onUnlock);

        // Also close menu on scroll for UX
        window.addEventListener("scroll", onClose, { passive: true });

        return () => {
            window.removeEventListener("food-truck:toggle-menu", onToggle);
            window.removeEventListener("food-truck:unlock-secret", onUnlock);
            window.removeEventListener("scroll", onClose);
        };
    }, []);

    const visibleProducts = products.filter(p => !p.isSecret || isSecretUnlocked);

    // Determine background color based on hover
    const activeProduct = hoveredProduct ? visibleProducts.find(p => p.id === hoveredProduct) : null;
    const bgGradient = activeProduct ? activeProduct.gradient : "linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(5,5,5,0.98) 100%)";

    const handleProductClick = (index: number) => {
        // In a real app with routes, you'd navigate. 
        // Here, we'll simulate picking it by firing an event the main page could theoretically listen to,
        // or just by closing the menu and scrolling up.
        window.dispatchEvent(new CustomEvent("food-truck:select-product", { detail: { index } }));
        setOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-[45] pt-20 px-4 pb-4 md:pt-24 md:px-8 md:pb-8 flex flex-col"
                    style={{ background: bgGradient, backdropFilter: "blur(20px)" }}
                >
                    {/* Close button — always visible, especially important on mobile */}
                    <motion.button
                        onClick={() => setOpen(false)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 }}
                        className="fixed top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center no-min-size"
                        style={{
                            background: "rgba(255,255,255,0.08)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            backdropFilter: "blur(10px)",
                        }}
                        aria-label="Close menu"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </motion.button>

                    <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-white/40 text-[11px] uppercase tracking-[0.4em] font-bold mb-8"
                        >
                            The Menu
                        </motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 flex-1 content-start">
                            {visibleProducts.map((p, i) => (
                                <motion.button
                                    key={p.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                    onMouseEnter={() => setHoveredProduct(p.id)}
                                    onClick={() => handleProductClick(i)}
                                    className="group text-left relative overflow-hidden rounded-3xl p-6 md:p-8 transition-all duration-500"
                                    style={{
                                        background: hoveredProduct === p.id ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
                                        border: "1px solid rgba(255,255,255,0.05)"
                                    }}
                                >
                                    {/* Secret item indicator */}
                                    {p.isSecret && (
                                        <div className="absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded bg-yellow-500/20 text-yellow-500 border border-yellow-500/30">
                                            SECRET UNLOCKED
                                        </div>
                                    )}

                                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                                        style={{ background: `${p.themeColor}15`, boxShadow: hoveredProduct === p.id ? `0 10px 30px ${p.themeColor}40` : "none" }}>
                                        {p.id === "burger" ? "🍔" : p.id === "pizza" ? "🍕" : p.id === "sandwich" ? "🥪" : "✨"}
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2 group-hover:tracking-wide transition-all duration-300">{p.name}</h3>
                                    <p className="text-white/40 text-sm mb-6">{p.subName}</p>

                                    <div className="flex items-center gap-3">
                                        <span className="text-lg font-bold" style={{ color: p.themeColor }}>{p.buyNowSection.price}</span>
                                        <span className="text-white/20 text-xs uppercase tracking-wider font-semibold group-hover:text-white/60 transition-colors">Select →</span>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
