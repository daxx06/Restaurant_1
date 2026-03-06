import React from 'react';
import { Button } from '../ui/Button';

export function SocialFeedSection() {
    return (
        <section className="py-24 bg-bg-secondary border-t border-border">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="font-bebas text-accent-pepper tracking-[0.2em] text-sm uppercase mb-4">
                        REAL GUESTS. REAL FLAVOR. REAL OBSESSION.
                    </span>
                    <h2 className="font-garamond text-5xl md:text-6xl text-accent-cream uppercase font-bold leading-tight">
                        ON THE FEED:<br />FROM OUR TABLE TO YOURS
                    </h2>
                </div>

                {/* 3x2 Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-1 md:gap-4 mb-16">
                    {[
                        { id: 1, dish: "Butter Chicken", image: "/images/hero.png" },
                        { id: 2, dish: "Mutton Rogan Josh", image: "/images/mutton.png" },
                        { id: 3, dish: "Dal Makhani", image: "/images/dal.png" },
                        { id: 4, dish: "Rara Mutton", image: "/images/mutton.png" },
                        { id: 5, dish: "Garlic Naan", image: "/images/naan.png" },
                        { id: 6, dish: "Tandoori Platter", image: "/images/platter.png" },
                    ].map((item) => (
                        <div key={item.id} className="aspect-square relative group overflow-hidden bg-bg-card border border-border">
                            <img src={item.image} alt={item.dish} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                            <div className="absolute inset-0 bg-bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-4 text-center">
                                <span className="text-xl mb-3 text-accent-pepper" role="img" aria-label="like">❤️</span>
                                <p className="font-sans text-accent-cream text-sm md:text-base font-bold mb-2">{item.dish}</p>
                                <p className="font-sans text-text-muted text-xs">@blackpepperrestaurant</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center flex-col items-center">
                    <Button variant="outline" className="text-accent-gold border-accent-gold hover:text-bg-primary hover:bg-accent-gold">FOLLOW US @BLACKPEPPERRESTAURANT</Button>
                    <div className="flex gap-6 mt-8">
                        <span role="img" aria-label="instagram" className="text-accent-cream hover:text-accent-gold cursor-pointer text-2xl">📷</span>
                        <span role="img" aria-label="tiktok" className="text-accent-cream hover:text-accent-gold cursor-pointer text-2xl">🎵</span>
                        <span role="img" aria-label="facebook" className="text-accent-cream hover:text-accent-gold cursor-pointer text-2xl">📘</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
