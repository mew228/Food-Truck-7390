"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Footer() {
    const [email, setEmail] = useState("");

    return (
        <footer className="bg-gray-900 text-white" style={{ width: "100%" }}>
            <div className="px-6 pt-16 pb-8" style={{ maxWidth: "72rem", margin: "0 auto" }}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            {/* Flame icon */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C12 2 7 7 7 13C7 16.31 9.69 19 13 19C16.31 19 19 16.31 19 13C19 10 17 8 17 8C17 8 16 11 14 11C14 11 15 8 12 2Z" fill="url(#footerFlame)" />
                                <defs>
                                    <linearGradient id="footerFlame" x1="7" y1="2" x2="19" y2="19" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#FF7043" />
                                        <stop offset="1" stopColor="#E64A19" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span
                                className="text-lg font-bold inline-block"
                                style={{
                                    background: "linear-gradient(135deg, #FF7043 0%, #E64A19 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Food Truck
                            </span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Premium street food made with fire and passion. From grill to hand, fresh every time.
                        </p>
                    </motion.div>

                    {/* Menu */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.05 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-white/80 font-semibold text-xs uppercase tracking-[0.2em] mb-4">Menu</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: "Smash Burger", action: () => { window.dispatchEvent(new CustomEvent("food-truck:select-product", { detail: { index: 0 } })); window.scrollTo({ top: 0, behavior: "smooth" }); } },
                                { label: "Fire Oven Pizza", action: () => { window.dispatchEvent(new CustomEvent("food-truck:select-product", { detail: { index: 1 } })); window.scrollTo({ top: 0, behavior: "smooth" }); } },
                                { label: "Loaded Sandwich", action: () => { window.dispatchEvent(new CustomEvent("food-truck:select-product", { detail: { index: 2 } })); window.scrollTo({ top: 0, behavior: "smooth" }); } },
                                { label: "Combo Deals", action: () => { document.getElementById("combo-deals")?.scrollIntoView({ behavior: "smooth" }); } },
                            ].map(({ label, action }) => (
                                <li key={label}>
                                    <button onClick={action} className="text-gray-500 hover:text-gray-300 text-sm transition-colors text-left">{label}</button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Support */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-white/80 font-semibold text-xs uppercase tracking-[0.2em] mb-4">Support</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: "FAQs", panel: "faqs" },
                                { label: "Shipping Info", panel: "shipping" },
                                { label: "Return Policy", panel: "returns" },
                                { label: "Contact Us", panel: "contact" },
                            ].map(({ label, panel }) => (
                                <li key={label}>
                                    <button
                                        onClick={() => window.dispatchEvent(new CustomEvent("food-truck:open-support", { detail: { panel } }))}
                                        className="text-gray-500 hover:text-gray-300 text-sm transition-colors text-left"
                                    >
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Newsletter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-white/80 font-semibold text-xs uppercase tracking-[0.2em] mb-4">Stay In The Know</h4>
                        <p className="text-gray-500 text-sm mb-3">Hot deals & new menu drops.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/40 transition-colors"
                            />
                            <button
                                className="px-3 py-2 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                                style={{ background: "linear-gradient(135deg, #FF7043 0%, #E64A19 100%)" }}
                            >
                                →
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom */}
                <div className="border-t border-white/5 pt-6 flex flex-col items-center justify-between gap-4 md:flex-row md:gap-3">
                    <p className="text-gray-600 text-xs">© 2026 Food Truck. All rights reserved.</p>

                    {/* Neon Mode Toggle — inline in flex flow so no overlap on mobile */}
                    <button
                        onClick={() => window.dispatchEvent(new CustomEvent("food-truck:toggle-neon"))}
                        className="text-[10px] uppercase tracking-widest text-pink-500/50 hover:text-pink-400 font-bold px-3 py-1.5 rounded-full border border-pink-500/20 hover:border-pink-500/50 transition-all flex items-center gap-1.5 no-min-size"
                    >
                        <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse shadow-[0_0_8px_rgba(236,72,153,0.8)]" />
                        Neon Mode
                    </button>

                    <div className="flex gap-5">
                        {["Privacy", "Terms", "Cookies"].map((l) => (
                            <a key={l} href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">{l}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
