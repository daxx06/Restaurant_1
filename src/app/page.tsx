import { HeroSection } from '@/components/sections/HeroSection';
import { BestSellersSection } from '@/components/sections/BestSellersSection';
import { LimitedOffersSection } from '@/components/sections/LimitedOffersSection';
import { RewardsSection } from '@/components/sections/RewardsSection';
import { SocialFeedSection } from '@/components/sections/SocialFeedSection';
import { CateringSection } from '@/components/sections/CateringSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { LocationsSection } from '@/components/sections/LocationsSection';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export default function Home() {
    return (
        <main className="w-full min-h-screen pt-0 bg-bg-primary">
            <HeroSection />
            <ScrollReveal><BestSellersSection /></ScrollReveal>
            <ScrollReveal><LimitedOffersSection /></ScrollReveal>
            <ScrollReveal><RewardsSection /></ScrollReveal>
            <ScrollReveal><SocialFeedSection /></ScrollReveal>
            <ScrollReveal><CateringSection /></ScrollReveal>
            <ScrollReveal><TestimonialsSection /></ScrollReveal>
            <ScrollReveal><LocationsSection /></ScrollReveal>
        </main>
    );
}
