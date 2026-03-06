import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Lato, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const cinzel = Cinzel({
    weight: ["700"],
    subsets: ["latin"],
    variable: "--font-cinzel",
});

const playfairDisplay = Playfair_Display({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-playfair-display",
});

const lato = Lato({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-lato",
});

const bebasNeue = Bebas_Neue({
    weight: ["400"],
    subsets: ["latin"],
    variable: "--font-bebas-neue",
});

export const metadata: Metadata = {
    title: "Black Pepper Restaurant | Dehradun's Finest",
    description: "A culinary institution on Rajpur Road since 2006. Indian, Chinese, Continental under one candlelit roof.",
    icons: {
        icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌶️</text></svg>",
    }
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${cinzel.variable} ${playfairDisplay.variable} ${lato.variable} ${bebasNeue.variable} scroll-smooth`}>
            <body className="antialiased bg-noise text-foreground selection:bg-accent-pepper selection:text-white">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
