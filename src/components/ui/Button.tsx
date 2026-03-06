import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost';
    children: React.ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
    const baseStyles = "px-6 py-3 font-bebas tracking-widest text-lg uppercase transition-all duration-300 inline-flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-accent-gold text-bg-primary hover:bg-[#D4A64A]",
        outline: "border border-accent-gold text-accent-cream hover:bg-accent-gold hover:text-bg-primary",
        ghost: "text-accent-cream hover:text-accent-gold",
    };

    return (
        <button className={cn(baseStyles, variants[variant], className)} {...props}>
            {children}
        </button>
    );
}
