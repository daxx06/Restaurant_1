import React from 'react';
import Image from 'next/image';

interface DishCardProps {
    badgeText: string;
    title: string;
    description: string;
    imageUrl?: string;
}

export function DishCard({ badgeText, title, description, imageUrl }: DishCardProps) {
    return (
        <div className="group relative bg-bg-card rounded-md overflow-hidden border border-border hover:border-accent-gold transition-colors duration-500">
            <div className="relative h-64 w-full bg-bg-secondary overflow-hidden">
                {imageUrl ? (
                    <Image src={imageUrl} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-bg-secondary to-bg-primary" />
                )}
                <div className="absolute top-4 left-4 bg-bg-primary border border-accent-gold px-3 py-1 flex items-center gap-2 rounded-sm z-10 shadow-lg">
                    <span role="img" aria-label="pepper" className="text-sm">🌶️</span>
                    <span className="font-bebas text-accent-gold tracking-widest text-sm uppercase">{badgeText}</span>
                </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-4">
                <h3 className="font-garamond text-2xl font-bold text-accent-cream leading-snug uppercase group-hover:text-accent-gold transition-colors">{title}</h3>
                <p className="font-sans text-text-muted leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
}
