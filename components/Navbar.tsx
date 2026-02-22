"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [logoClicks, setLogoClicks] = useState(0);
    const [lastClickTime, setLastClickTime] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);

        const onCartSync = (e: Event) => {
            const { count } = (e as CustomEvent<{ count: number }>).detail;
            setCartCount(count);
        };
        window.addEventListener("food-truck:cart-sync", onCartSync);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("food-truck:cart-sync", onCartSync);
        };
    }, []);

    const openCart = () => {
        window.dispatchEvent(new CustomEvent("food-truck:toggle-cart"));
    };

    const handleLogoClick = () => {
        const now = Date.now();
        if (now - lastClickTime > 1000) {
            setLogoClicks(1);
        } else {
            const newCount = logoClicks + 1;
            setLogoClicks(newCount);
            if (newCount === 5) {
                window.dispatchEvent(new CustomEvent("food-truck:unlock-secret"));
                setLogoClicks(0);
            }
        }
        setLastClickTime(now);
    };

    const closeMobileMenu = () => setMobileMenuOpen(false);

    const mobileNavLinks = [
        {
            label: "Menu",
            icon: "🍔",
            action: () => {
                closeMobileMenu();
                window.dispatchEvent(new CustomEvent("food-truck:toggle-menu"));
            },
        },
        {
            label: "Story",
            icon: "📖",
            action: () => {
                closeMobileMenu();
                window.dispatchEvent(new CustomEvent("food-truck:toggle-story"));
            },
        },
        {
            label: "About",
            icon: "🌾",
            action: () => {
                closeMobileMenu();
                const el = document.getElementById("about");
                el?.scrollIntoView({ behavior: "smooth" });
            },
        },
        {
            label: "Neon Mode",
            icon: "✨",
            action: () => {
                closeMobileMenu();
                window.dispatchEvent(new CustomEvent("food-truck:toggle-neon"));
            },
        },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled
                    ? "bg-black/40 backdrop-blur-xl border-b border-white/5"
                    : "bg-transparent"
                    }`}
            >
                <div className="px-4 py-3 md:px-8 md:py-4 flex items-center justify-between" style={{ maxWidth: "80rem", margin: "0 auto" }}>
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        {/* Flame SVG Icon */}
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-[22px] md:h-[22px]">
                            <path
                                d="M12 2C12 2 7 7 7 13C7 16.31 9.69 19 13 19C16.31 19 19 16.31 19 13C19 10 17 8 17 8C17 8 16 11 14 11C14 11 15 8 12 2Z"
                                fill="url(#flameGrad)"
                            />
                            <path
                                d="M10 14C10 15.66 11.34 17 13 17C14.66 17 16 15.66 16 14C16 12.5 15 11.5 15 11.5C15 11.5 14.5 13 13 13C13 13 13.5 11.5 12 10C12 10 10 11.5 10 14Z"
                                fill="url(#flameGrad2)"
                            />
                            <defs>
                                <linearGradient id="flameGrad" x1="7" y1="2" x2="19" y2="19" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FF7043" />
                                    <stop offset="1" stopColor="#E64A19" />
                                </linearGradient>
                                <linearGradient id="flameGrad2" x1="10" y1="10" x2="16" y2="17" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#FFCA28" />
                                    <stop offset="1" stopColor="#FF7043" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <button
                            onClick={handleLogoClick}
                            className="text-lg md:text-xl font-extrabold tracking-tight cursor-pointer touch-manipulation focus:outline-none"
                            style={{
                                background: "linear-gradient(90deg, #FF7043 0%, #E64A19 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Food Truck
                        </button>
                    </div>

                    {/* Links — hidden on mobile */}
                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent("food-truck:toggle-menu"))}
                            className="text-white/40 hover:text-white text-[13px] font-medium tracking-wide uppercase transition-colors duration-300"
                        >
                            Menu
                        </button>
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent("food-truck:toggle-story"))}
                            className="text-white/40 hover:text-white text-[13px] font-medium tracking-wide uppercase transition-colors duration-300"
                        >
                            Story
                        </button>
                        {["About"].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-white/40 hover:text-white text-[13px] font-medium tracking-wide uppercase transition-colors duration-300"
                            >
                                {link}
                            </a>
                        ))}
                    </div>

                    {/* CTA & Cart Group */}
                    <div className="flex items-center gap-3 md:gap-4">
                        {/* Cart Button */}
                        <motion.button
                            onClick={openCart}
                            className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                backdropFilter: "blur(10px)",
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                            {cartCount > 0 && (
                                <motion.span
                                    key={cartCount}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center"
                                    style={{ background: "linear-gradient(90deg, #FF7043 0%, #E64A19 100%)", boxShadow: "0 2px 8px rgba(230,74,25,0.4)" }}
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </motion.button>

                        {/* Order Now — hidden on small screens (desktop) */}
                        <div className="hidden sm:block">
                            <MagneticButton>
                                <button
                                    className="px-6 py-2.5 rounded-full text-[13px] font-bold text-white transition-all duration-300 tracking-wide"
                                    style={{
                                        background: "linear-gradient(90deg, #FF7043 0%, #E64A19 100%)",
                                        boxShadow: "0 0 20px rgba(255,112,67,0.45), 0 0 40px rgba(255,112,67,0.2)",
                                    }}
                                >
                                    Order Now
                                </button>
                            </MagneticButton>
                        </div>

                        {/* Hamburger — mobile only */}
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="flex md:hidden w-10 h-10 rounded-full items-center justify-center transition-all duration-300 no-min-size"
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                backdropFilter: "blur(10px)",
                            }}
                            aria-label="Open navigation menu"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Navigation Bottom Sheet */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 z-[80] bg-black/60"
                            style={{ backdropFilter: "blur(6px)" }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMobileMenu}
                        />

                        {/* Bottom Sheet */}
                        <motion.div
                            className="fixed bottom-0 left-0 right-0 z-[90] rounded-t-3xl overflow-hidden"
                            style={{
                                background: "rgba(10,10,10,0.97)",
                                backdropFilter: "blur(40px)",
                                borderTop: "1px solid rgba(255,255,255,0.08)",
                                boxShadow: "0 -20px 60px rgba(0,0,0,0.6)",
                                paddingBottom: "max(env(safe-area-inset-bottom, 16px), 16px)",
                            }}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", stiffness: 320, damping: 32 }}
                        >
                            {/* Handle bar */}
                            <div className="flex justify-center pt-3 pb-1">
                                <div className="w-10 h-1 rounded-full bg-white/20" />
                            </div>

                            {/* Title row */}
                            <div className="flex items-center justify-between px-6 pt-3 pb-4">
                                <span className="text-white/40 text-[11px] font-bold uppercase tracking-[0.35em]">Navigate</span>
                                <button
                                    onClick={closeMobileMenu}
                                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center no-min-size"
                                    aria-label="Close menu"
                                >
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M18 6 6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Nav links */}
                            <div className="px-4 pb-4 grid grid-cols-2 gap-3">
                                {mobileNavLinks.map((link, i) => (
                                    <motion.button
                                        key={link.label}
                                        onClick={link.action}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center gap-3 p-4 rounded-2xl text-left"
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                        }}
                                    >
                                        <span className="text-2xl">{link.icon}</span>
                                        <span className="text-white font-semibold text-[15px]">{link.label}</span>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
