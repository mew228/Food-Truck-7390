"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import ScratchCard from "./ScratchCard";

interface CartItem {
    productId: string;
    quantity: number;
}

interface Props {
    themeColor: string;
    gradient: string;
}

// Singleton cart state via custom event
export function addToCart(productId: string) {
    window.dispatchEvent(new CustomEvent("food-truck:add-cart", { detail: { productId } }));
}

export default function CartDrawer({ themeColor, gradient }: Props) {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<CartItem[]>([]);

    useEffect(() => {
        const onAdd = (e: Event) => {
            const { productId } = (e as CustomEvent<{ productId: string }>).detail;
            setItems((prev) => {
                const idx = prev.findIndex((i) => i.productId === productId);
                const next = idx >= 0
                    ? prev.map((item, index) => index === idx ? { ...item, quantity: item.quantity + 1 } : item)
                    : [...prev, { productId, quantity: 1 }];
                return next;
            });
            setOpen(true);
        };

        const onToggle = () => setOpen(true);

        window.addEventListener("food-truck:add-cart", onAdd);
        window.addEventListener("food-truck:toggle-cart", onToggle);
        return () => {
            window.removeEventListener("food-truck:add-cart", onAdd);
            window.removeEventListener("food-truck:toggle-cart", onToggle);
        };
    }, []);

    const cartCount = items.reduce((s, i) => s + i.quantity, 0);

    const total = items.reduce((sum, item) => {
        const p = products.find((p) => p.id === item.productId);
        if (!p) return sum;
        const price = parseInt(p.buyNowSection.price.replace(/[^0-9]/g, "")) || 0;
        return sum + price * item.quantity;
    }, 0);

    const removeItem = (productId: string) => {
        setItems((prev) => prev.filter((i) => i.productId !== productId));
    };

    const updateQty = (productId: string, delta: number) => {
        setItems((prev) =>
            prev.map((i) =>
                i.productId === productId
                    ? { ...i, quantity: Math.max(1, i.quantity + delta) }
                    : i
            )
        );
    };

    // Sync cart count to navbar
    useEffect(() => {
        window.dispatchEvent(new CustomEvent("food-truck:cart-sync", { detail: { count: cartCount } }));
    }, [cartCount]);

    // Swipe-to-close gesture state
    const handleDragEnd = (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
        if (info.offset.x > 100 || info.velocity.x > 500) {
            setOpen(false);
        }
    };

    return (
        <>
            {/* Backdrop */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Drawer */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed top-0 right-0 h-full w-full sm:w-[420px] max-w-full z-[70] flex flex-col"
                        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={{ left: 0, right: 0.4 }}
                        onDragEnd={handleDragEnd}
                        style={{
                            background: "rgba(8,8,8,0.97)",
                            backdropFilter: "blur(40px)",
                            borderLeft: "1px solid rgba(255,255,255,0.07)",
                            boxShadow: "-20px 0 60px rgba(0,0,0,0.5)",
                            touchAction: "pan-y",
                        }}
                    >
                        {/* Drag handle — mobile only */}
                        <div className="flex justify-center pt-2 pb-0 sm:hidden">
                            <div className="w-8 h-1 rounded-full bg-white/15" />
                        </div>

                        {/* Header */}
                        <div className="flex items-center justify-between px-5 md:px-6 pt-5 md:pt-7 pb-4 md:pb-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                            <div>
                                <h2 className="text-white font-black text-xl md:text-2xl tracking-tight">Your Cart</h2>
                                <p className="text-white/30 text-xs mt-1">{cartCount} {cartCount === 1 ? "item" : "items"}</p>
                            </div>
                            <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all" aria-label="Close">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto px-5 md:px-6 py-4 md:py-5 space-y-3 md:space-y-4 scrollbar-hide">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center gap-4">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                        <line x1="3" y1="6" x2="21" y2="6" />
                                        <path d="M16 10a4 4 0 0 1-8 0" />
                                    </svg>
                                    <p className="text-white/20 text-sm font-medium">Your cart is empty</p>
                                </div>
                            ) : (
                                items.map((item) => {
                                    const p = products.find((p) => p.id === item.productId);
                                    if (!p) return null;
                                    const price = parseInt(p.buyNowSection.price.replace(/[^0-9]/g, "")) || 0;
                                    return (
                                        <motion.div
                                            key={item.productId}
                                            layout
                                            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: 40 }}
                                            className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-2xl"
                                            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                                        >
                                            {/* Icon */}
                                            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center text-2xl md:text-3xl flex-shrink-0"
                                                style={{ background: `${p.themeColor}18` }}>
                                                {p.id === "burger" ? "🍔" : p.id === "pizza" ? "🍕" : "🥪"}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-white font-bold text-sm truncate">{p.name}</h4>
                                                <p className="text-white/30 text-[11px] truncate">{p.subName}</p>
                                                <p className="font-black text-sm mt-1" style={{ color: p.themeColor }}>₹{price * item.quantity}</p>
                                            </div>
                                            {/* Qty controls — min 44px touch targets */}
                                            <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
                                                <motion.button
                                                    onClick={() => updateQty(item.productId, -1)}
                                                    whileTap={{ scale: 0.85 }}
                                                    className="w-9 h-9 md:w-7 md:h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all text-lg leading-none"
                                                    style={{ border: "1px solid rgba(255,255,255,0.1)" }}>−</motion.button>
                                                <span className="text-white text-sm font-bold w-5 text-center">{item.quantity}</span>
                                                <motion.button
                                                    onClick={() => updateQty(item.productId, 1)}
                                                    whileTap={{ scale: 0.85 }}
                                                    className="w-9 h-9 md:w-7 md:h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all text-lg leading-none"
                                                    style={{ border: "1px solid rgba(255,255,255,0.1)" }}>+</motion.button>
                                            </div>
                                            <motion.button
                                                onClick={() => removeItem(item.productId)}
                                                whileTap={{ scale: 0.85 }}
                                                className="w-9 h-9 md:w-7 md:h-7 rounded-full flex items-center justify-center hover:bg-red-500/15 transition-all flex-shrink-0"
                                                aria-label="Remove">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,100,100,0.6)" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                                            </motion.button>
                                        </motion.div>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="px-5 md:px-6 py-5 md:py-6 space-y-3 md:space-y-4 pb-safe" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>

                                <ScratchCard themeColor={themeColor} />

                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-white/40 text-sm font-medium">Total</span>
                                    <span className="text-white font-black text-xl md:text-2xl">₹{total}</span>
                                </div>
                                <motion.button
                                    whileTap={{ scale: 0.96 }}
                                    className="w-full py-3.5 md:py-4 rounded-2xl font-bold text-white text-[15px] tracking-wide transition-all hover:scale-[1.02] active:scale-[0.98]"
                                    style={{ background: gradient, boxShadow: `0 12px 40px ${themeColor}40` }}
                                >
                                    Place Order →
                                </motion.button>
                                <button onClick={() => setItems([])}
                                    className="w-full py-2.5 rounded-2xl font-medium text-white/25 text-sm hover:text-white/50 transition-all">
                                    Clear cart
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
