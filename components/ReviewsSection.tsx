"use client";

import { useEffect, useRef } from "react";

const REVIEWS = [
    {
        name: "Arjun M.",
        city: "Mumbai",
        stars: 5,
        text: "The Smash Burger is INSANE. Crispy edges, juicy centre. I've ordered 4 times this week and I regret nothing.",
        initials: "AM",
        color: "#FF7043",
        item: "Smash Burger",
    },
    {
        name: "Priya S.",
        city: "Bengaluru",
        stars: 5,
        text: "Fire Oven Pizza arrived hot and the crust was perfect. That charred smoky base is unreal. Best pizza I've had outside Italy!",
        initials: "PS",
        color: "#FFCA28",
        item: "Fire Oven Pizza",
    },
    {
        name: "Rohan K.",
        city: "Delhi",
        stars: 5,
        text: "Ordered the Party Pack for my team — everyone was obsessed. Delivery was fast and everything was still warm.",
        initials: "RK",
        color: "#66BB6A",
        item: "Party Pack Combo",
    },
    {
        name: "Sneha T.",
        city: "Pune",
        stars: 5,
        text: "The Loaded Sandwich is so filling and the bread is incredible. Feel like I'm eating at a 5-star but on a street food budget.",
        initials: "ST",
        color: "#42A5F5",
        item: "Loaded Sandwich",
    },
    {
        name: "Vikram L.",
        city: "Chennai",
        stars: 5,
        text: "Support team was super helpful — wrong item delivered and they fixed it in 15 min. Quality of food is always consistent.",
        initials: "VL",
        color: "#AB47BC",
        item: "Smash Burger",
    },
    {
        name: "Amrita D.",
        city: "Hyderabad",
        stars: 5,
        text: "WhatsApp ordering is so convenient. Placed an order, got a reply in 2 minutes. Food truck culture done right.",
        initials: "AD",
        color: "#26C6DA",
        item: "Feast Combo",
    },
];

function Stars({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5" aria-label={`${count} stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < count ? "#FFCA28" : "rgba(255,255,255,0.1)"}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

export default function ReviewsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    // Lightweight IntersectionObserver fade-in (no Framer Motion)
    useEffect(() => {
        const cards = sectionRef.current?.querySelectorAll("[data-review-card]");
        if (!cards) return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        (entry.target as HTMLElement).style.opacity = "1";
                        (entry.target as HTMLElement).style.transform = "translateY(0)";
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        cards.forEach((card) => io.observe(card));
        return () => io.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-16 md:py-24 px-4 md:px-8 w-full overflow-hidden"
            style={{ background: "rgba(6,6,6,1)" }}
        >
            {/* Header */}
            <div className="max-w-5xl mx-auto mb-10 md:mb-14">
                <p className="text-[11px] font-bold uppercase tracking-[0.4em] mb-3" style={{ color: "#FFCA28" }}>
                    Verified Orders
                </p>
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-0 sm:justify-between">
                    <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                        What our crew<br className="hidden sm:block" /> is saying 🙌
                    </h2>
                    {/* Average rating pill */}
                    <div
                        className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl self-start sm:self-auto"
                        style={{ background: "rgba(255,202,40,0.08)", border: "1px solid rgba(255,202,40,0.2)" }}
                    >
                        <span className="text-2xl font-black text-white">4.9</span>
                        <div>
                            <Stars count={5} />
                            <p className="text-white/30 text-[10px] mt-0.5">1,200+ orders</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cards grid */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {REVIEWS.map((review, i) => (
                    <div
                        key={review.name}
                        data-review-card
                        className="rounded-2xl p-5 flex flex-col gap-3"
                        style={{
                            background: "rgba(255,255,255,0.025)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            opacity: 0,
                            transform: "translateY(24px)",
                            transition: `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms`,
                            willChange: "opacity, transform",
                        }}
                    >
                        {/* Stars + item tag */}
                        <div className="flex items-center justify-between">
                            <Stars count={review.stars} />
                            <span
                                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                style={{ background: `${review.color}15`, color: review.color, border: `1px solid ${review.color}30` }}
                            >
                                {review.item}
                            </span>
                        </div>

                        {/* Quote */}
                        <p className="text-white/55 text-[13px] leading-relaxed flex-1">
                            &ldquo;{review.text}&rdquo;
                        </p>

                        {/* Author */}
                        <div className="flex items-center gap-3 pt-1 border-t border-white/[0.05]">
                            <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black flex-shrink-0"
                                style={{ background: `${review.color}20`, color: review.color }}
                            >
                                {review.initials}
                            </div>
                            <div>
                                <p className="text-white text-[13px] font-semibold leading-none">{review.name}</p>
                                <p className="text-white/30 text-[11px] mt-0.5">{review.city} · Verified Order ✓</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
