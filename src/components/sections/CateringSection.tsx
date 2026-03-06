import React from 'react';
import { Button } from '../ui/Button';

export function CateringSection() {
    return (
        <section id="catering" className="py-24 bg-bg-card relative border-t border-border overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-bg-secondary to-transparent z-0" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                <div className="hidden lg:flex items-center justify-center relative">
                    <div className="w-full h-[500px] border-2 border-accent-gold rounded-tl-[100px] rounded-br-[100px] overflow-hidden bg-bg-primary relative group shadow-[0_0_30px_rgba(201,151,58,0.2)] hover:shadow-[0_0_50px_rgba(201,151,58,0.3)] transition-shadow duration-700">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--bg-card)_0%,_var(--bg-secondary)_100%)] group-hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[100px] opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" role="img" aria-label="chopsticks">🥢</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-center">
                    <h2 className="font-garamond text-5xl md:text-6xl lg:text-7xl text-accent-cream uppercase font-bold leading-tight mb-8">
                        BIG EVENT?<br />
                        <span className="text-accent-gold">WE'VE GOT YOU<br />COVERED.</span>
                    </h2>
                    <p className="font-sans text-xl text-text-muted mb-10 leading-relaxed max-w-lg">
                        From intimate candlelight dinners to grand wedding banquets — Black Pepper delivers the full experience. We cater corporate events, birthdays, family functions, and weddings for 20 to 500 guests across Dehradun.
                    </p>
                    <div>
                        <Button variant="primary" className="mb-4">BOOK YOUR CATERING EVENT &rarr;</Button>
                        <p className="font-sans text-sm text-accent-pepper italic">Veg plates from ₹650 | Non-veg from ₹750</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
