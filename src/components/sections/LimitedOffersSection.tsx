import React from 'react';
import { OfferCard } from '../ui/OfferCard';

export function LimitedOffersSection() {
    const offers = [
        {
            tag: "SEASONAL",
            title: "PAHADI MOCKTAIL OF THE MONTH",
            copy: "Crafted from local Uttarakhand fruits and herbs. Ask your server.",
        },
        {
            tag: "LUNCH SPECIAL",
            title: "WEEKDAY THALI SET",
            copy: "Dal, sabzi, rice, naan & sweet. Ready in 10. Flavour for hours.",
        },
        {
            tag: "SHARE THE TABLE",
            title: "BOGO: TANDOORI PLATTER & BIRYANI",
            copy: "Two iconic dishes. One great excuse to bring someone special.",
        }
    ];

    return (
        <section className="bg-bg-secondary border-t border-border relative overflow-hidden">
            {/* Animated Marquee */}
            <div className="w-full bg-accent-gold py-3 overflow-hidden whitespace-nowrap border-y border-border flex">
                <div className="animate-marquee inline-block font-bebas tracking-[0.3em] text-bg-primary text-xl px-4 min-w-full">
                    ★ SEASONAL SPECIALS ★ LIMITED TIME ★ SEASONAL SPECIALS ★ LIMITED TIME ★ SEASONAL SPECIALS ★ LIMITED TIME ★ SEASONAL SPECIALS ★ LIMITED TIME ★
                </div>
                <div className="animate-marquee inline-block font-bebas tracking-[0.3em] text-bg-primary text-xl px-4 min-w-full" aria-hidden="true">
                    ★ SEASONAL SPECIALS ★ LIMITED TIME ★ SEASONAL SPECIALS ★ LIMITED TIME ★ SEASONAL SPECIALS ★ LIMITED TIME ★ SEASONAL SPECIALS ★ LIMITED TIME ★
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-24">
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="font-bebas text-accent-pepper tracking-[0.2em] text-sm uppercase mb-4">
                        LIMITED TIME OFFERS
                    </span>
                    <h2 className="font-garamond text-5xl md:text-6xl text-accent-cream uppercase font-bold leading-tight">
                        HERE TODAY,<br />GONE TOMORROW
                    </h2>
                    <div className="w-24 h-[1px] bg-accent-gold mt-10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {offers.map((offer, i) => (
                        <OfferCard key={i} tag={offer.tag} title={offer.title} copy={offer.copy} />
                    ))}
                </div>
            </div>
        </section>
    );
}
