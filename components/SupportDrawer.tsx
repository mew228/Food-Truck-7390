"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Panel = "faqs" | "shipping" | "returns" | "contact";

// ── FAQ Data ─────────────────────────────────────────────────────────────────
const FAQS = [
    {
        q: "How quickly is my order prepared?",
        a: "All orders are made fresh to order. Expect your food ready in 10–15 minutes from the moment you place your order. During peak hours it may take up to 20 minutes — we never rush quality.",
    },
    {
        q: "Do you deliver or is it pickup only?",
        a: "We offer both! Pickup directly from the truck is always fastest. Delivery is available within a 5 km radius for a flat fee of ₹30, free on orders above ₹399.",
    },
    {
        q: "Can I customize my order?",
        a: "Absolutely. Just mention your customizations at the time of ordering — extra sauce, no onions, double patty, spice levels. We accommodate most requests at no extra charge.",
    },
    {
        q: "Are the ingredients fresh daily?",
        a: "Yes — every single day. Vegetables are sourced each morning, dough is fermented fresh, and patties are prepared in-house. Nothing is frozen or carried over from previous days.",
    },
    {
        q: "What payment methods do you accept?",
        a: "We accept UPI (PhonePe, GPay, Paytm), all major debit/credit cards, and cash. Contactless payment is preferred for faster service.",
    },
    {
        q: "How do I apply a promo code?",
        a: "Promo codes can be applied at checkout in the cart. If a code isn't working, it may have expired or already been used. Contact us and we'll sort it out immediately.",
    },
    {
        q: "Is there a minimum order value?",
        a: "No minimum for pickup orders. For delivery, a minimum cart value of ₹150 applies.",
    },
];

// ── Shared styles ─────────────────────────────────────────────────────────────
const drawerStyle = {
    background: "rgba(8,8,8,0.98)",
    backdropFilter: "blur(40px)",
};

const SUPPORT_EMAIL = "hello@foodtruck.in";

// ── Sub-components ────────────────────────────────────────────────────────────
function CloseBtn({ onClick }: { onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 no-min-size"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
            aria-label="Close"
        >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
            </svg>
        </button>
    );
}

function DrawerHeader({ label, onClose }: { label: string; onClose: () => void }) {
    return (
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/[0.06] flex-shrink-0">
            <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mb-0.5">Support</p>
                <h2 className="text-white text-xl font-black">{label}</h2>
            </div>
            <CloseBtn onClick={onClose} />
        </div>
    );
}

// ── Panel: FAQs ───────────────────────────────────────────────────────────────
function FAQsPanel() {
    const [open, setOpen] = useState<number | null>(null);
    return (
        <div className="px-4 py-4 space-y-2">
            {FAQS.map((faq, i) => (
                <div
                    key={i}
                    className="rounded-2xl overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                    <button
                        onClick={() => setOpen(open === i ? null : i)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
                    >
                        <span className="text-white font-semibold text-[14px] leading-snug">{faq.q}</span>
                        <motion.span
                            animate={{ rotate: open === i ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                            className="flex-shrink-0"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round">
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                        {open === i && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                            >
                                <p className="px-5 pb-4 text-white/50 text-[13px] leading-relaxed border-t border-white/[0.05] pt-3">
                                    {faq.a}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}

// ── Panel: Shipping Info ──────────────────────────────────────────────────────
const SHIPPING_CARDS = [
    { icon: "🕐", title: "Prep Time", detail: "10–15 min per order", sub: "Up to 20 min on peak hours" },
    { icon: "🏍️", title: "Delivery Radius", detail: "Up to 5 km", sub: "From our current truck location" },
    { icon: "📦", title: "Packaging", detail: "Thermal insulated", sub: "Eco-friendly, food-safe materials" },
    { icon: "💸", title: "Delivery Fee", detail: "₹30 flat", sub: "Free on orders above ₹399" },
    { icon: "📍", title: "Pickup", detail: "Always free", sub: "Ready in 10–15 min" },
    { icon: "📱", title: "Order Tracking", detail: "WhatsApp updates", sub: "Real-time status on your number" },
];

function ShippingPanel() {
    return (
        <div className="px-4 py-4">
            <p className="text-white/40 text-sm px-1 pb-4">Everything you need to know about getting your order.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SHIPPING_CARDS.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-2xl p-4 flex items-start gap-4"
                        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                    >
                        <span className="text-3xl leading-none flex-shrink-0">{card.icon}</span>
                        <div>
                            <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold mb-0.5">{card.title}</p>
                            <p className="text-white font-bold text-[15px]">{card.detail}</p>
                            <p className="text-white/40 text-[12px] mt-0.5">{card.sub}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div
                className="mt-4 rounded-2xl p-4 flex items-start gap-3"
                style={{ background: "rgba(255,112,67,0.08)", border: "1px solid rgba(255,112,67,0.2)" }}
            >
                <span className="text-xl">🔥</span>
                <p className="text-white/60 text-[13px] leading-relaxed">
                    Delivery availability depends on the truck's live location. Always check our Instagram stories for the day's location before ordering.
                </p>
            </div>
        </div>
    );
}

// ── Panel: Return Policy ──────────────────────────────────────────────────────
const RETURN_CLAUSES = [
    {
        icon: "✅",
        color: "#66BB6A",
        title: "Wrong or Missing Item",
        detail: "If we made your order incorrectly or left something out, we'll remake the entire order fresh at absolutely no charge. Just show us the order within 15 minutes of receiving it.",
    },
    {
        icon: "✅",
        color: "#66BB6A",
        title: "Quality Not Up to Standard",
        detail: "If your food is cold, undercooked, or doesn't meet our quality promise — we'll replace it on the spot within 30 minutes. Your satisfaction is non-negotiable.",
    },
    {
        icon: "❌",
        color: "#EF5350",
        title: "Change of Mind",
        detail: "Once food preparation has started, we are unable to offer refunds for change of mind. All food is made fresh to order and cannot be restocked.",
    },
    {
        icon: "⚠️",
        color: "#FFCA28",
        title: "Allergies & Dietary Requirements",
        detail: "Please inform us of any allergies before ordering. We take cross-contamination seriously, but our kitchen handles common allergens. We cannot guarantee an allergen-free environment.",
    },
];

function ReturnsPanel() {
    return (
        <div className="px-4 py-4 space-y-3">
            <p className="text-white/40 text-sm px-1 pb-2">Our freshness guarantee, on your terms.</p>
            {RETURN_CLAUSES.map((clause) => (
                <div
                    key={clause.title}
                    className="rounded-2xl p-5"
                    style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${clause.color}25` }}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-xl leading-none">{clause.icon}</span>
                        <h3 className="text-white font-bold text-[15px]">{clause.title}</h3>
                    </div>
                    <p className="text-white/50 text-[13px] leading-relaxed pl-8">{clause.detail}</p>
                </div>
            ))}
            <p className="text-white/20 text-[11px] text-center pt-2 pb-4 px-4">
                All return/replacement requests must be raised directly at the truck or via WhatsApp. Food safety regulations apply.
            </p>
        </div>
    );
}

// ── Panel: Contact Us ─────────────────────────────────────────────────────────
function ContactPanel() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    const handleSend = () => {
        if (!name || !email || !message) return;
        const subject = encodeURIComponent(`Food Truck Message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.open(`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`, "_blank");
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    const inputStyle = {
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        color: "white",
        borderRadius: "14px",
        fontSize: "15px",
        outline: "none",
        transition: "border-color 0.2s ease",
        width: "100%",
    };

    return (
        <div className="px-4 py-4">
            {/* Direct email */}
            <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="flex items-center gap-3 rounded-2xl p-4 mb-5 group"
                style={{ background: "rgba(255,112,67,0.08)", border: "1px solid rgba(255,112,67,0.2)" }}
            >
                <span className="text-2xl">📧</span>
                <div>
                    <p className="text-white/40 text-[10px] uppercase tracking-[0.25em] font-bold">Email us directly</p>
                    <p className="text-orange-400 font-bold text-[15px] group-hover:text-orange-300 transition-colors">{SUPPORT_EMAIL}</p>
                </div>
            </a>

            {/* Form */}
            <div className="space-y-3">
                <div>
                    <label className="text-white/30 text-[10px] uppercase tracking-[0.25em] font-bold block mb-1.5">Your Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        style={inputStyle}
                        className="px-4 py-3 placeholder-white/20 focus:border-orange-500/40"
                    />
                </div>
                <div>
                    <label className="text-white/30 text-[10px] uppercase tracking-[0.25em] font-bold block mb-1.5">Your Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={inputStyle}
                        className="px-4 py-3 placeholder-white/20 focus:border-orange-500/40"
                    />
                </div>
                <div>
                    <label className="text-white/30 text-[10px] uppercase tracking-[0.25em] font-bold block mb-1.5">Message</label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us what's on your mind..."
                        rows={4}
                        style={{ ...inputStyle, resize: "none" }}
                        className="px-4 py-3 placeholder-white/20 focus:border-orange-500/40"
                    />
                </div>

                <motion.button
                    onClick={handleSend}
                    whileTap={{ scale: 0.97 }}
                    disabled={!name || !email || !message}
                    className="w-full py-4 rounded-2xl font-bold text-white text-[14px] tracking-wide disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{
                        background: sent
                            ? "rgba(102,187,106,0.15)"
                            : "linear-gradient(90deg, #FF7043 0%, #E64A19 100%)",
                        boxShadow: sent ? "none" : "0 8px 30px rgba(255,112,67,0.35)",
                        border: sent ? "1px solid rgba(102,187,106,0.4)" : "none",
                        transition: "background 0.3s ease, box-shadow 0.3s ease",
                        color: sent ? "#66BB6A" : "white",
                    }}
                >
                    <AnimatePresence mode="wait">
                        {sent ? (
                            <motion.span key="sent" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                                className="flex items-center justify-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                                Email client opened!
                            </motion.span>
                        ) : (
                            <motion.span key="send" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                                Send Message →
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        </div>
    );
}

// ── Main SupportDrawer ────────────────────────────────────────────────────────
export default function SupportDrawer() {
    const [panel, setPanel] = useState<Panel | null>(null);

    useEffect(() => {
        const onOpen = (e: Event) => {
            const { panel: p } = (e as CustomEvent<{ panel: Panel }>).detail;
            setPanel(p);
        };
        window.addEventListener("food-truck:open-support", onOpen);
        return () => window.removeEventListener("food-truck:open-support", onOpen);
    }, []);

    const close = () => setPanel(null);

    const PANEL_MAP: Record<Panel, { label: string; content: React.ReactNode }> = {
        faqs: { label: "FAQs", content: <FAQsPanel /> },
        shipping: { label: "Shipping Info", content: <ShippingPanel /> },
        returns: { label: "Return Policy", content: <ReturnsPanel /> },
        contact: { label: "Contact Us", content: <ContactPanel /> },
    };

    return (
        <AnimatePresence>
            {panel && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-[75] bg-black/60"
                        style={{ backdropFilter: "blur(6px)" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                    />

                    {/* Drawer — slides up from bottom */}
                    <motion.div
                        className="fixed inset-x-0 bottom-0 z-[80] flex flex-col rounded-t-3xl"
                        style={{
                            ...drawerStyle,
                            borderTop: "1px solid rgba(255,255,255,0.07)",
                            boxShadow: "0 -24px 80px rgba(0,0,0,0.6)",
                            height: "92dvh",
                            maxHeight: "92dvh",
                            paddingBottom: "env(safe-area-inset-bottom, 0px)",
                            overflow: "hidden",
                        }}
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                        drag="y"
                        dragConstraints={{ top: 0, bottom: 0 }}
                        dragElastic={{ top: 0, bottom: 0.3 }}
                        onDragEnd={(_, info) => { if (info.offset.y > 100) close(); }}
                    >
                        {/* Drag handle */}
                        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
                            <div className="w-10 h-1 rounded-full bg-white/15" />
                        </div>

                        <DrawerHeader label={PANEL_MAP[panel].label} onClose={close} />

                        {/* min-h-0 is essential: allows flex child to shrink + overflow-y-auto to activate */}
                        <div className="flex-1 min-h-0 overflow-y-auto">
                            {PANEL_MAP[panel].content}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
