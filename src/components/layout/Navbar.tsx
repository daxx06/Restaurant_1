"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Menu, X } from "lucide-react";
import { Button } from "../ui/Button";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Menu", href: "#menu" },
        { name: "About Us", href: "#about" },
        { name: "Catering", href: "#catering" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? "bg-bg-primary/95 backdrop-blur-md border-b border-border shadow-md" : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl" role="img" aria-label="pepper">🌶️</span>
                        <span className="font-garamond font-bold text-2xl tracking-wide uppercase text-accent-cream">
                            Black Pepper
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wider uppercase">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-text-muted hover:text-accent-gold transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-6">
                        <div className="flex items-center gap-2 text-text-muted text-sm font-sans uppercase">
                            <MapPin size={16} className="text-accent-pepper" />
                            Rajpur Road, Dehradun
                        </div>
                        <Button variant="outline" className="text-sm px-4 py-2">
                            Reserve a Table
                        </Button>
                    </div>

                    <button
                        className="md:hidden text-accent-cream p-2"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu size={28} />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 z-[60] bg-bg-primary flex flex-col items-center justify-center transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                <button
                    className="absolute top-6 right-6 text-accent-cream p-2"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <X size={32} />
                </button>
                <div className="flex flex-col items-center gap-8 font-garamond text-4xl uppercase text-accent-cream">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="hover:text-accent-gold transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button variant="outline" className="mt-8 text-xl px-12 py-4">
                        Reserve a Table
                    </Button>
                </div>
            </div>
        </>
    );
}
