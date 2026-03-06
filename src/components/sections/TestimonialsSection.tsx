import React from 'react';
import { ReviewCard } from '../ui/ReviewCard';

export function TestimonialsSection() {
    const reviews = [
        "I had Rara Mutton and Dal Makhani here and I am blown away by the flavours. If I'm travelling to Dehradun, I cannot miss this place.",
        "Must try: Butter Chicken with Garlic Naan. It was just amazing. An authentic place to dine in.",
        "Rajinder Rawat, the manager, delivers hospitality at the next level. The food was exceptional.",
        "The ambience at night is magical — fairy lights, cave interiors. This is the spot for special occasions in Dehradun.",
        "Great food, great service! You provided us good food and even better suggestions for what to order."
    ];

    return (
        <section className="py-24 bg-bg-primary border-t border-border overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex flex-col items-center text-center">
                    <span className="font-bebas text-accent-pepper tracking-[0.2em] text-sm uppercase mb-4">
                        THEY CAME. THEY CRAVED. THEY CAME BACK.
                    </span>
                    <h2 className="font-garamond text-5xl md:text-6xl text-accent-cream uppercase font-bold leading-tight">
                        REAL TALK.<br />REAL FLAVOUR.
                    </h2>
                    <div className="w-24 h-[1px] bg-accent-gold mt-10" />
                </div>
            </div>

            <div className="w-full overflow-hidden">
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-12 pt-4 hide-scrollbar">
                    {/* spacer for alignment */}
                    <div className="hidden md:block min-w-[calc(50vw-200px)] shrink-0" />
                    {reviews.map((quote, i) => (
                        <ReviewCard key={i} quote={quote} />
                    ))}
                    {/* spacer for alignment */}
                    <div className="hidden md:block min-w-[calc(50vw-200px)] shrink-0" />
                </div>
            </div>
        </section>
    );
}
