import React from 'react';
import { DishCard } from '../ui/DishCard';
import { Button } from '../ui/Button';

export function BestSellersSection() {
    const dishes = [
        {
            badgeText: "CROWN JEWEL",
            title: "BUTTER CHICKEN",
            description: "Rich slow-simmered chicken in our signature tomato-cream gravy. Dehradun's most-requested dish. Best with Garlic Naan.",
            imageUrl: "/images/hero.png"
        },
        {
            badgeText: "MOST ORDERED",
            title: "MUTTON ROGAN JOSH",
            description: "Slow-cooked mutton in deep Kashmiri spices. Bold, warming, unforgettable.",
            imageUrl: "/images/mutton.png"
        },
        {
            badgeText: "FAN FAVOURITE",
            title: "DAL MAKHANI",
            description: "Black lentils cooked overnight in butter and cream. The dish that made Black Pepper legendary.",
            imageUrl: "/images/dal.png"
        }
    ];

    return (
        <section id="menu" className="py-24 bg-bg-primary border-t border-border relative z-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="mb-16 flex flex-col items-center text-center">
                    <span className="font-bebas text-accent-pepper tracking-[0.2em] text-sm uppercase mb-4">
                        BLACK PEPPER SIGNATURE DISHES
                    </span>
                    <h2 className="font-garamond text-5xl md:text-6xl lg:text-7xl text-accent-cream uppercase font-bold leading-tight">
                        WHAT THE WORLD<br />IS TASTING
                    </h2>
                    <div className="w-24 h-[1px] bg-accent-gold mt-10" />
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {dishes.map((dish, i) => (
                        <DishCard
                            key={i}
                            badgeText={dish.badgeText}
                            title={dish.title}
                            description={dish.description}
                            imageUrl={dish.imageUrl}
                        />
                    ))}
                </div>

                {/* Action */}
                <div className="flex justify-center">
                    <Button variant="ghost" className="border-b border-accent-gold pb-1 rounded-none px-0 tracking-[0.2em]">
                        EXPLORE FULL MENU &rarr;
                    </Button>
                </div>

            </div>
        </section>
    );
}
