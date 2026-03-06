import React from 'react';
import { Button } from '../ui/Button';

export function RewardsSection() {
    return (
        <section className="py-24 bg-bg-primary relative border-t border-border overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Content */}
                <div>
                    <h2 className="font-garamond text-5xl md:text-6xl text-accent-gold uppercase font-bold leading-tight mb-8 drop-shadow-md">
                        EARN 10 POINTS FOR<br />EVERY ₹100 SPENT
                    </h2>
                    <div className="space-y-4 mb-10">
                        <div className="flex items-center gap-3">
                            <span className="text-accent-pepper text-xl">✓</span>
                            <p className="font-sans text-accent-cream text-lg">Sign up today &rarr; earn <strong className="text-accent-gold font-bold">500 BONUS POINTS</strong></p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-accent-pepper text-xl">✓</span>
                            <p className="font-sans text-accent-cream text-lg">Weekday dining &rarr; earn <strong className="text-accent-gold font-bold">2X POINTS</strong></p>
                        </div>
                    </div>
                    <Button variant="outline" className="text-accent-gold border-accent-gold hover:bg-accent-gold hover:text-bg-primary">JOIN BLACK PEPPER REWARDS &rarr;</Button>
                </div>

                {/* Tiers */}
                <div className="flex flex-col gap-6 relative">
                    {/* Decorative line */}
                    <div className="absolute left-6 top-10 bottom-10 w-[1px] bg-accent-gold/30 hidden md:block" />

                    {[
                        { pts: "200", reward: "Free Garlic Naan" },
                        { pts: "500", reward: "Free Dal Makhani" },
                        { pts: "2000", reward: "Free Dinner for Two (Starter + Main + Dessert)" },
                    ].map((tier, i) => (
                        <div key={i} className="bg-bg-secondary border border-border p-6 rounded-md flex items-center gap-6 relative z-10 md:ml-12 hover:border-accent-gold transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,151,58,0.1)] hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-full bg-bg-primary border flex items-center justify-center shrink-0 shadow-inner group-hover:border-accent-gold transition-colors relative">
                                <span role="img" aria-label="pepper" className="text-sm absolute">🌶️</span>
                            </div>
                            <div>
                                <h4 className="font-bebas text-accent-gold text-2xl tracking-widest">{tier.pts} Points</h4>
                                <p className="font-sans text-accent-cream text-lg">{tier.reward}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
