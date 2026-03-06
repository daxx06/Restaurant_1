import React from 'react';
import { Button } from '../ui/Button';

export function Footer() {
    return (
        <footer className="bg-bg-secondary border-t border-border pt-16 pb-8 px-6 lg:px-12 mt-24">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">

                {/* Brand & Newsletter */}
                <div className="md:w-1/3 flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <span className="text-3xl" role="img" aria-label="pepper">🌶️</span>
                        <span className="font-garamond font-bold text-3xl tracking-wide uppercase text-accent-gold">
                            Black Pepper
                        </span>
                    </div>
                    <p className="font-sans text-text-muted max-w-sm">
                        Dehradun's most iconic fine dining bar & restaurant. Indian, Chinese, Continental under one candlelit roof.
                    </p>
                    <div className="mt-4">
                        <h4 className="font-bebas text-xl text-accent-cream tracking-wider mb-4">JOIN THE BLACK PEPPER FAMILY</h4>
                        <form className="flex">
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="bg-bg-card border border-border px-4 py-2 font-sans text-sm text-accent-cream focus:outline-none focus:border-accent-gold w-full"
                            />
                            <Button type="button" className="py-2 px-6 ml-2 text-sm">SUBSCRIBE</Button>
                        </form>
                    </div>
                </div>

                {/* Links Columns */}
                <div className="flex space-x-12 sm:space-x-24">
                    <div className="flex flex-col gap-4">
                        <h4 className="font-playfair text-lg text-accent-cream italic">Navigation</h4>
                        <a href="#menu" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Menu</a>
                        <a href="#about" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">About</a>
                        <a href="#catering" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Catering</a>
                        <a href="#private-dining" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Private Dining</a>
                        <a href="#blog" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Blog</a>
                        <a href="#careers" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Careers</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-playfair text-lg text-accent-cream italic">Order Online</h4>
                        <a href="#" className="font-sans text-accent-gold hover:text-white transition-colors text-sm uppercase font-bold">Direct (Recommended)</a>
                        <a href="#" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Swiggy</a>
                        <a href="#" className="font-sans text-text-muted hover:text-accent-gold transition-colors text-sm uppercase">Zomato</a>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="font-sans text-xs text-text-muted text-center md:text-left">
                    © {new Date().getFullYear()} Black Pepper Restaurant. All Rights Reserved.
                </p>
                <div className="flex space-x-6">
                    <a href="#" className="font-sans text-xs text-text-muted hover:text-accent-gold transition-colors">Privacy Policy</a>
                    <a href="#" className="font-sans text-xs text-text-muted hover:text-accent-gold transition-colors">Terms of Service</a>
                    <a href="#" className="font-sans text-xs text-text-muted hover:text-accent-gold transition-colors">Cookie Policy</a>
                </div>
            </div>
        </footer>
    );
}
