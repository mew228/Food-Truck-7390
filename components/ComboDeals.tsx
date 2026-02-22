"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { addToCart } from "./CartDrawer";

type Deal = {
    id: string;
    name: string;
    tagline: string;
    emoji: string[];
    items: { label: string; qty: number; productId: string }[];
    originalPrice: number;
    dealPrice: number;
    themeColor: string;
    gradient: string;
    badge: string;
};

const DEALS: Deal[] = [
    {
        id: "value-combo",
        name: "Value Combo",
        tagline: "The perfect solo meal.",
        emoji: ["🍔", "🍟"],
        items: [
            { label: "Smash Burger", qty: 1, productId: "burger" },
            { label: "Crispy Fries", qty: 1, productId: "burger" },
        ],
        originalPrice: 260,
        dealPrice: 220,
        themeColor: "#FF7043",
        gradient: "linear-gradient(135deg, #FF7043 0%, #E64A19 100%)",
        badge: "Save ₹40",
    },
    {
        id: "feast-combo",
        name: "Feast Combo",
        tagline: "Two classics, one great deal.",
        emoji: ["🍕", "🥪"],
        items: [
            { label: "Fire Oven Pizza", qty: 1, productId: "pizza" },
            { label: "Loaded Sandwich", qty: 1, productId: "sandwich" },
        ],
        originalPrice: 370,
        dealPrice: 330,
        themeColor: "#FFCA28",
        gradient: "linear-gradient(135deg, #FFCA28 0%, #F57F17 100%)",
        badge: "Save ₹40",
    },
    {
        id: "party-pack",
        name: "Party Pack",
        tagline: "Feed the whole crew.",
        emoji: ["🍔", "🍔", "🍕", "🥪"],
        items: [
            { label: "Smash Burger", qty: 2, productId: "burger" },
            { label: "Fire Oven Pizza", qty: 1, productId: "pizza" },
            { label: "Loaded Sandwich", qty: 1, productId: "sandwich" },
        ],
        originalPrice: 730,
        dealPrice: 640,
        themeColor: "#66BB6A",
        gradient: "linear-gradient(135deg, #66BB6A 0%, #2E7D32 100%)",
        badge: "Save ₹90",
    },
];

function DealCard({ deal, index }: { deal: Deal; index: number }) {
    const [added, setAdded] = useState(false);

    const handleAddAll = () => {
        deal.items.forEach((item) => {
            for (let i = 0; i < item.qty; i++) {
                addToCart(item.productId);
            }
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const savings = deal.originalPrice - deal.dealPrice;
    const savingsPct = Math.round((savings / deal.originalPrice) * 100);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.12 }}
            className="relative flex flex-col rounded-3xl overflow-hidden group"
            style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${deal.themeColor}30`,
                boxShadow: `0 0 0 0 ${deal.themeColor}00`,
                transition: "box-shadow 0.4s ease",
            }}
            whileHover={{ boxShadow: `0 12px 50px ${deal.themeColor}25` } as any}
        >
            {/* Top gradient bar */}
            <div className="h-1 w-full" style={{ background: deal.gradient }} />

            {/* Header */}
            <div className="p-6 pb-4">
                {/* Savings badge */}
                <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider mb-4"
                    style={{ background: `${deal.themeColor}20`, color: deal.themeColor, border: `1px solid ${deal.themeColor}40` }}
                >
                    <span className="text-[10px]">🔥</span>
                    {deal.badge} · {savingsPct}% off
                </div>

                {/* Emoji stack */}
                <div className="flex gap-1 mb-4 text-4xl flex-wrap">
                    {deal.emoji.map((e, i) => (
                        <motion.span
                            key={i}
                            initial={{ rotate: 0 }}
                            whileHover={{ rotate: [-5, 5, -3, 0] as any }}
                            transition={{ duration: 0.4 }}
                            className="inline-block leading-none"
                        >
                            {e}
                        </motion.span>
                    ))}
                </div>

                <h3 className="text-2xl font-black text-white mb-1">{deal.name}</h3>
                <p className="text-white/40 text-sm">{deal.tagline}</p>
            </div>

            {/* Items list */}
            <div className="px-6 py-3 flex-1" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/25 font-semibold mb-3">Includes</p>
                <ul className="space-y-2">
                    {deal.items.map((item) => (
                        <li key={item.label} className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                                style={{ background: `${deal.themeColor}25`, border: `1px solid ${deal.themeColor}40` }}>
                                <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                                    <path d="M2 6l3 3 5-5" stroke={deal.themeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                            <span className="text-white/60 text-sm">
                                {item.qty > 1 && <span className="font-bold text-white/80 mr-1">×{item.qty}</span>}
                                {item.label}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Price + CTA */}
            <div className="p-6 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-3xl font-black text-white">₹{deal.dealPrice}</span>
                    <span className="text-white/25 text-sm font-medium line-through">₹{deal.originalPrice}</span>
                </div>

                <motion.button
                    onClick={handleAddAll}
                    whileTap={{ scale: 0.96 }}
                    className="w-full py-3.5 rounded-2xl font-bold text-white text-[14px] tracking-wide relative overflow-hidden"
                    style={{
                        background: added ? "rgba(255,255,255,0.08)" : deal.gradient,
                        boxShadow: added ? "none" : `0 8px 30px ${deal.themeColor}40`,
                        border: added ? `1px solid ${deal.themeColor}40` : "none",
                        transition: "background 0.3s ease, box-shadow 0.3s ease",
                    }}
                >
                    <AnimatePresence mode="wait">
                        {added ? (
                            <motion.span
                                key="added"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                className="flex items-center justify-center gap-2"
                                style={{ color: deal.themeColor }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                                Added to cart!
                            </motion.span>
                        ) : (
                            <motion.span
                                key="add"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                            >
                                Add Combo to Cart →
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        </motion.div>
    );
}

export default function ComboDeals() {
    return (
        <section
            id="combo-deals"
            className="py-20 px-4 md:py-32 md:px-8 relative overflow-hidden w-full"
            style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.97) 0%, rgba(5,5,5,0.99) 100%)" }}
        >
            {/* Subtle grid background */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.025]"
                style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                    backgroundSize: "50px 50px",
                }}
            />

            {/* Background glows */}
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full blur-[120px] opacity-10 pointer-events-none"
                style={{ background: "#FF7043" }} />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-[120px] opacity-10 pointer-events-none"
                style={{ background: "#66BB6A" }} />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-[11px] font-bold uppercase tracking-[0.4em] mb-3"
                        style={{ color: "#FF7043" }}>
                        Limited Time
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
                        Combo{" "}
                        <span style={{
                            background: "linear-gradient(90deg, #FF7043, #FFCA28, #66BB6A)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}>
                            Deals
                        </span>
                    </h2>
                    <p className="text-white/40 text-base md:text-lg max-w-md mx-auto">
                        Bundle up and save big. Street food is always better shared.
                    </p>
                </motion.div>

                {/* Deal cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {DEALS.map((deal, i) => (
                        <DealCard key={deal.id} deal={deal} index={i} />
                    ))}
                </div>

                {/* Footer note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center text-white/15 text-[11px] uppercase tracking-[0.3em] mt-10 font-semibold"
                >
                    All combos made fresh · Limited daily availability
                </motion.p>
            </div>
        </section>
    );
}
