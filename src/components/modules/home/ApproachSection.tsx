"use client";

import React from "react";
import Image from "next/image";

export default function ApproachSection() {
    const [stopScroll, setStopScroll] = React.useState(false);
    const cardData = [
        {
            title: "Unlock Your Creative Flow",
            image: "https://images.unsplash.com/photo-1543487945-139a97f387d5?w=1200&auto=format&fit=crop&q=60",
        },
        {
            title: "Design Your Digital Future",
            image: "https://images.unsplash.com/photo-1529254479751-faeedc59e78f?w=1200&auto=format&fit=crop&q=60",
        },
        {
            title: "Build with Passion, Ship with Pride",
            image: "https://images.unsplash.com/photo-1618327907215-4e514efabd41?w=1200&auto=format&fit=crop&q=60",
        },
        {
            title: "Think Big, Code Smart",
            image: "https://images.unsplash.com/photo-1583407723467-9b2d22504831?w=1200&auto=format&fit=crop&q=60",
        },
    ];

    return (
        <section className="py-20 bg-white">
            <style>{`
                .marquee-inner {
                    animation: marqueeScroll linear infinite;
                }

                @keyframes marqueeScroll {
                    0% {
                        transform: translateX(0%);
                    }

                    100% {
                        transform: translateX(-50%);
                    }
                }
            `}</style>

            <div className="overflow-hidden w-full relative container mx-auto" onMouseEnter={() => setStopScroll(true)} onMouseLeave={() => setStopScroll(false)}>
                <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white via-white/80 to-transparent" />
                <div className="marquee-inner flex w-fit" style={{ animationPlayState: stopScroll ? "paused" : "running", animationDuration: cardData.length * 5000 + "ms" }}>
                    <div className="flex">
                        {[...cardData, ...cardData, ...cardData].map((card, index) => (
                            <div key={index} className="w-64 mx-4 h-[22rem] relative group hover:scale-95 transition-all duration-500 rounded-2xl overflow-hidden shadow-md">
                                <Image 
                                    src={card.image} 
                                    alt={card.title} 
                                    fill
                                    className="object-cover" 
                                />
                                <div className="flex items-center justify-center px-6 opacity-0 group-hover:opacity-100 transition-all duration-500 absolute inset-0 backdrop-blur-sm bg-black/40">
                                    <p className="text-white text-xl font-bold text-center leading-tight">{card.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white via-white/80 to-transparent" />
            </div>
        </section>
    );
};