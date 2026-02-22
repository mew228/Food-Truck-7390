"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/products";
import { addToCart } from "./CartDrawer";

interface Props {
    product: Product;
}

export default function FloatingOrderCard({ product }: Props) {
    const [visible, setVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollRatio = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
            // Show after hero section, hide near bottom
            setVisible(scrollRatio > 0.15 && scrollRatio < 0.85);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Only render on mobile
    if (!isMobile) return null;

    const price = product.buyNowSection.price;

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed left-0 right-0 z-[55] px-4"
                    style={{
                        /* Sit above the 56px flavor-dot bar (bottom-6 = 24px + bar ~32px) */
                        bottom: "calc(env(safe-area-inset-bottom, 0px) + 72px)",
                    }}
                >
                    <div
                        className="rounded-2xl p-3.5 flex items-center justify-between gap-3"
                        style={{
                            background: "rgba(8,8,8,0.92)",
                            backdropFilter: "blur(30px)",
                            WebkitBackdropFilter: "blur(30px)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            boxShadow: "0 -8px 40px rgba(0,0,0,0.4)",
                        }}
                    >
                        {/* Product info */}
                        <div className="flex items-center gap-3 min-w-0">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                                style={{ background: `${product.themeColor}18` }}
                            >
                                {product.id === "burger" ? "🍔" : product.id === "pizza" ? "🍕" : "🥪"}
                            </div>
                            <div className="min-w-0">
                                <p className="text-white font-bold text-sm truncate">{product.name}</p>
                                <p className="font-black text-xs" style={{ color: product.themeColor }}>{price}</p>
                            </div>
                        </div>

                        {/* Add to Cart CTA */}
                        <motion.button
                            onClick={() => addToCart(product.id)}
                            whileTap={{ scale: 0.93 }}
                            className="px-5 py-2.5 rounded-xl text-white font-bold text-sm tracking-wide flex-shrink-0"
                            style={{
                                background: product.gradient,
                                boxShadow: `0 6px 20px ${product.themeColor}40`,
                            }}
                        >
                            Add to Cart
                        </motion.button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
