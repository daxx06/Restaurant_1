import React from 'react';

interface OfferCardProps {
    tag: string;
    title: string;
    copy: string;
}

export function OfferCard({ tag, title, copy }: OfferCardProps) {
    return (
        <div className="bg-bg-card border border-border p-8 rounded-sm hover:border-accent-gold transition-colors duration-300 flex flex-col items-start gap-4 h-full relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent-gold transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
            <span className="font-bebas text-accent-pepper tracking-widest uppercase text-sm">{tag}</span>
            <h3 className="font-garamond text-2xl md:text-3xl text-accent-cream leading-tight uppercase font-bold">{title}</h3>
            <p className="font-sans text-text-muted mt-auto leading-relaxed">{copy}</p>
        </div>
    );
}
