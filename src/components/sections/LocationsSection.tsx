import React from 'react';
import { Button } from '../ui/Button';
import { MapPin, Phone, Clock } from 'lucide-react';

export function LocationsSection() {
    return (
        <section id="contact" className="py-24 bg-bg-secondary border-t border-border relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="font-bebas text-accent-pepper tracking-[0.2em] text-sm uppercase mb-4">
                        FIND YOUR TABLE
                    </span>
                    <h2 className="font-garamond text-5xl md:text-6xl text-accent-cream uppercase font-bold leading-tight">
                        OUR LOCATION
                    </h2>
                    <div className="w-24 h-[1px] bg-accent-gold mt-10" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden bg-bg-card shadow-2xl hover:border-accent-gold transition-colors duration-500">
                    {/* Map Area */}
                    <div className="h-[400px] lg:h-auto w-full bg-bg-primary relative border-b lg:border-b-0 lg:border-r border-border grayscale hover:grayscale-0 transition-all duration-1000">
                        {/* Using a placeholder for map */}
                        <iframe
                            src="https://maps.google.com/maps?q=3,%20Astley%20Hall,%20Dehradun&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) opacity(0.8)' }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0"
                            title="Black Pepper Restaurant Map"
                        />
                    </div>

                    {/* Details */}
                    <div className="p-10 md:p-16 flex flex-col gap-8">
                        <h3 className="font-garamond text-4xl text-accent-gold uppercase font-bold tracking-widest">
                            RAJPUR ROAD, DEHRADUN
                        </h3>

                        <div className="flex flex-col gap-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-accent-pepper shrink-0 w-6 h-6 mt-1" />
                                <p className="font-sans text-accent-cream text-lg leading-relaxed">
                                    3, Astley Hall, 1st & 2nd Floor<br />
                                    Rajpur Road, Karanpur<br />
                                    Dehradun – 248001
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Phone className="text-accent-pepper shrink-0 w-6 h-6" />
                                <p className="font-sans text-accent-cream text-lg">
                                    0135-2657781 | +91-9997900909
                                </p>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="text-accent-pepper shrink-0 w-6 h-6 mt-1" />
                                <div className="font-sans text-accent-cream space-y-2">
                                    <p className="grid grid-cols-2 w-full max-w-[280px]">
                                        <span className="text-text-muted">Daily</span>
                                        <span>11:00 AM – 11:30 PM</span>
                                    </p>
                                    <p className="col-span-2 text-sm text-text-muted mt-2 italic">
                                        Accessible via Vikram routes 1, 2, 3
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
                            <Button variant="primary" className="w-full">RESERVE NOW</Button>
                            <Button variant="outline" className="w-full text-accent-gold border-accent-gold">ORDER ONLINE</Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
