"use client";

import React, { useEffect, useState } from 'react';
import { Button } from '../ui/Button';

export function HeroSection() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-bg-primary">
            {/* Particle animation layer */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
                {mounted && [...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-accent-gold rounded-full animate-float shadow-[0_0_10px_rgba(201,151,58,0.8)]"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${10 + Math.random() * 20}s`
                        }}
                    />
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10 h-full items-center">

                {/* Text Content */}
                <div className="flex flex-col items-start gap-8 relative z-20">
                    <div className="relative">
                        <h1 className="font-garamond text-5xl sm:text-6xl md:text-8xl lg:text-[110px] text-accent-gold leading-[0.9] font-bold uppercase tracking-tight drop-shadow-2xl">
                            BOLD FLAVOURS.<br />WARM NIGHTS.<br />
                            <span className="text-bg-primary" style={{ WebkitTextStroke: '2px var(--accent-gold)' }}>DEHRADUN'S FINEST.</span>
                        </h1>
                    </div>
                    <p className="font-sans text-xl md:text-2xl text-accent-cream max-w-lg leading-relaxed">
                        A culinary institution on Rajpur Road since 2006.<br />Indian. Chinese. Continental. All under one candlelit roof.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button variant="primary">RESERVE A TABLE</Button>
                        <Button variant="outline">EXPLORE MENU</Button>
                    </div>
                </div>

                {/* Visual Content */}
                <div className="relative h-[50vh] lg:h-[80vh] w-full mt-12 lg:mt-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-transparent to-transparent z-10 lg:w-1/2" />
                    <div className="relative w-full h-full rounded-full border border-border flex items-center justify-center overflow-hidden bg-bg-secondary p-4 shadow-[0_0_50px_rgba(201,151,58,0.1)]">
                        <div className="w-[90%] h-[90%] rounded-full bg-bg-card border-4 border-bg-primary shadow-inner flex items-center justify-center relative overflow-hidden group">
                            <img src="/images/hero.png" alt="Butter Chicken" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 z-10" />
                        </div>
                    </div>

                    <div className="absolute bottom-10 right-0 md:-right-4 z-30 bg-bg-primary border border-accent-gold w-32 h-32 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(201,151,58,0.2)]">
                        <div className="text-accent-gold font-bebas text-lg tracking-widest text-center flex items-center justify-center w-full h-full break-words px-4 leading-[1.1] animate-[spin_10s_linear_infinite]">
                            EST. 2006 • DEHRADUN
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span role="img" aria-label="pepper" className="text-sm">🌶️</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
