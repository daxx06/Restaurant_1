import React from 'react';

interface ReviewCardProps {
    quote: string;
}

export function ReviewCard({ quote }: ReviewCardProps) {
    return (
        <div className="bg-bg-card border-l-4 border-accent-gold p-8 relative flex flex-col justify-between min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center">
            <div>
                <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-accent-gold text-xl">★</span>
                    ))}
                </div>
                <p className="font-playfair italic text-xl text-accent-cream leading-relaxed">
                    "{quote}"
                </p>
            </div>
            <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-accent-pepper bg-bg-secondary flex items-center justify-center overflow-hidden relative shadow-[0_0_15px_rgba(232,53,26,0.3)]">
                    <span role="img" aria-label="avatar" className="opacity-50 text-2xl">👤</span>
                </div>
            </div>
        </div>
    );
}
