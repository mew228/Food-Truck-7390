"use client";

import { useState, useEffect } from "react";

const PROMO_CODE = "FIRSTBITE";
const LS_KEY = "food-truck-promo-dismissed";

export default function PromoBanner() {
    const [visible, setVisible] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (typeof window !== "undefined" && !localStorage.getItem(LS_KEY)) {
            setVisible(true);
        }
    }, []);

    const dismiss = () => {
        setVisible(false);
        localStorage.setItem(LS_KEY, "1");
    };

    const copyCode = () => {
        navigator.clipboard.writeText(PROMO_CODE).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    if (!visible) return null;

    return (
        <div
            className="w-full flex items-center justify-center px-4 pr-10 py-2.5 relative z-[60]"
            style={{
                background: "linear-gradient(90deg, #b45309 0%, #c2410c 50%, #b45309 100%)",
                minHeight: 40,
            }}
        >
            <span className="text-white/90 text-[12px] sm:text-[13px] font-medium text-center leading-tight">
                🔥 Use code{" "}
                <button
                    onClick={copyCode}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-black tracking-wider text-white border border-white/30 hover:bg-white/15 transition-colors text-[12px]"
                    title="Click to copy"
                >
                    {PROMO_CODE}
                    <span className="text-[10px] opacity-60">{copied ? "✓" : "⎘"}</span>
                </button>{" "}
                for 20% off your first order
            </span>
            <button
                onClick={dismiss}
                aria-label="Dismiss"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-xl leading-none w-6 h-6 flex items-center justify-center"
            >
                ×
            </button>
        </div>
    );
}
