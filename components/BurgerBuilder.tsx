"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Ingredient = {
    id: string;
    type: "bun-bottom" | "patty" | "cheese" | "lettuce" | "tomato" | "bun-top" | "sauce";
    name: string;
};

const INGREDIENTS_MAP = {
    "bun-bottom": { color: "#E2A45C", height: "h-8", border: "rounded-b-2xl rounded-t-sm" },
    "patty": { color: "#4A2E15", height: "h-6", border: "rounded-lg" },
    "cheese": { color: "#FFD54F", height: "h-2", border: "rounded-sm" },
    "lettuce": { color: "#81C784", height: "h-3", border: "rounded-sm w-[105%]" },
    "tomato": { color: "#E53935", height: "h-3", border: "rounded-lg" },
    "sauce": { color: "#FF5722", height: "h-2", border: "rounded-full w-[90%]" },
    "bun-top": { color: "#E2A45C", height: "h-12", border: "rounded-t-3xl rounded-b-sm" },
};

export default function BurgerBuilder() {
    const [stack, setStack] = useState<Ingredient[]>([]);

    const addIngredient = (type: Ingredient["type"], name: string) => {
        setStack(prev => [{ id: Math.random().toString(), type, name }, ...prev]);
    };

    const reset = () => setStack([]);

    return (
        <section className="py-20 px-4 md:py-32 md:px-8 relative overflow-hidden" style={{ background: "rgba(0,0,0,0.8)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center justify-between">

                {/* Left Controls */}
                <div className="flex-1 w-full text-center md:text-left">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Build Your <br /><span className="text-orange-500">Masterpiece</span></h2>
                    <p className="text-white/50 text-sm md:text-base mb-8 max-w-sm mx-auto md:mx-0">
                        Stack 'em high. Use gravity to build the ultimate street food burger.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                        {[
                            { type: "bun-bottom", label: "Bottom Bun" },
                            { type: "patty", label: "Beef Patty" },
                            { type: "cheese", label: "Cheese" },
                            { type: "lettuce", label: "Lettuce" },
                            { type: "tomato", label: "Tomato" },
                            { type: "sauce", label: "Spicy Sauce" },
                            { type: "bun-top", label: "Top Bun" },
                        ].map((item) => (
                            <button
                                key={item.type}
                                onClick={() => addIngredient(item.type as any, item.label)}
                                className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-white/70 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors active:scale-95"
                            >
                                + {item.label}
                            </button>
                        ))}
                    </div>

                    {stack.length > 0 && (
                        <button onClick={reset} className="text-white/40 hover:text-white text-xs uppercase tracking-widest font-semibold pb-1 border-b border-white/20 transition-all">
                            Reset Board
                        </button>
                    )}
                </div>

                {/* Right Stacker */}
                <div className="flex-1 w-full h-[300px] md:h-[400px] flex flex-col items-center justify-end relative bg-white/5 rounded-3xl border border-white/10 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)] p-4 pt-10">
                    <div className="absolute top-4 left-6 text-white/20 font-black text-6xl tracking-tighter">
                        {stack.length} <span className="text-2xl">layers</span>
                    </div>

                    <div className="relative w-40 flex flex-col items-center justify-end z-10 pb-4">
                        <AnimatePresence>
                            {stack.map((item, index) => {
                                const style = INGREDIENTS_MAP[item.type];
                                return (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: -200, scale: 0.8, rotate: Math.random() * 10 - 5 }}
                                        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                                        exit={{ opacity: 0, x: 200, rotate: 45 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 25,
                                            mass: 0.8
                                        }}
                                        className={`w-full shadow-lg z-${100 - index} ${style.height} ${style.border} relative flex items-center justify-center -mt-1`}
                                        style={{ backgroundColor: style.color, zIndex: stack.length - index }}
                                    >
                                        {/* Added small detail to patties */}
                                        {item.type === "patty" && (
                                            <div className="w-full h-full flex justify-around items-center opacity-20 px-2">
                                                <div className="w-2 h-1 bg-black rounded-full" />
                                                <div className="w-3 h-1 bg-black rounded-full" />
                                                <div className="w-2 h-1 bg-black rounded-full" />
                                            </div>
                                        )}
                                        {/* Sesame seeds for top bun */}
                                        {item.type === "bun-top" && (
                                            <div className="absolute top-2 w-full flex justify-center gap-4 opacity-40">
                                                <div className="w-1.5 h-1.5 bg-white rounded-full translate-y-1" />
                                                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                                <div className="w-1.5 h-1.5 bg-white rounded-full translate-y-2" />
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                    {/* The plate */}
                    <div className="w-56 h-4 bg-gray-800 rounded-full border-t border-gray-600 shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-0 absolute bottom-4" />
                </div>
            </div>
        </section>
    );
}
