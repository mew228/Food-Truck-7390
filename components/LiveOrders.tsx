"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OrderNotification {
    id: string;
    message: string;
    timeAgo: string;
}

const firstNames = [
    "Rahul", "Priya", "Amit", "Sneha", "Vikram", "Neha",
    "Anjali", "Rohan", "Kavya", "Aryan", "Aisha", "Kunal",
    "David", "Sarah", "Michael", "Emma", "James", "Sophia"
];

const locations = [
    "Delhi", "Mumbai", "Bangalore", "Pune", "Hyderabad",
    "Chennai", "Kolkata", "Ahmedabad", "Jaipur", "Surat",
    "London", "New York", "Dubai", "Singapore"
];

const items = [
    "Smash Burger",
    "Fire Oven Pizza",
    "Loaded Sandwich",
    "Double Smash Burger",
    "Truffle Fries",
    "Vanilla Shake"
];

export default function LiveOrders() {
    const [notifications, setNotifications] = useState<OrderNotification[]>([]);

    useEffect(() => {
        // Generate notification client-side
        const generateNotification = () => {
            const name = firstNames[Math.floor(Math.random() * firstNames.length)];
            const location = locations[Math.floor(Math.random() * locations.length)];
            const item = items[Math.floor(Math.random() * items.length)];
            const timeAgo = Math.floor(Math.random() * 10) + 1;

            const nextOrder: OrderNotification = {
                id: Math.random().toString(36).substring(2, 9),
                message: `${name} from ${location} just ordered a ${item}`,
                timeAgo: `${timeAgo} min ago`,
            };

            setNotifications((prev) => [nextOrder, ...prev].slice(0, 3));
        };

        let timeoutId: NodeJS.Timeout;
        const scheduleNext = () => {
            const ms = Math.floor(Math.random() * 6000) + 6000;
            timeoutId = setTimeout(() => {
                generateNotification();
                scheduleNext();
            }, ms);
        };

        timeoutId = setTimeout(() => {
            generateNotification();
            scheduleNext();
        }, 3000);

        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <div className="fixed bottom-24 right-4 md:right-8 z-[60] flex flex-col gap-2 pointer-events-none">
            <AnimatePresence>
                {notifications.map((notif) => (
                    <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                        className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center gap-3 w-[280px] md:w-[320px]"
                        style={{ pointerEvents: "auto" }}
                    >
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white shadow-inner animate-pulse">
                            🔔
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-white font-medium text-[13px] md:text-sm leading-snug">
                                {notif.message}
                            </p>
                            <p className="text-white/40 text-[10px] md:text-xs mt-1">
                                {notif.timeAgo}
                            </p>
                        </div>
                        <button
                            onClick={() =>
                                setNotifications((prev) => prev.filter((n) => n.id !== notif.id))
                            }
                            className="absolute top-2 right-2 text-white/30 hover:text-white/80 transition-colors"
                            aria-label="Close"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
