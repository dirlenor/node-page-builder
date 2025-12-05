import { SectionTemplate } from '@/types/templates';
import { HeroProps } from '@/components/sections/HeroSection';

export type HeroTemplateId = 'hero.default' | 'hero.dark' | 'hero.split' | 'hero.masterpiece';

export const heroTemplates: SectionTemplate<HeroProps>[] = [
    {
        id: 'hero.default',
        name: 'Hero – Default',
        description: 'Vibrant gradient hero with centered content',
        props: {
            variant: 'default',
            title: 'Super Bass Headphones',
            subtitle: 'Experience wireless sound with deep, immersive bass that brings your music to life.',
            ctaLabel: 'Buy Now',
            ctaLink: '#pricing',
        },
    },
    {
        id: 'hero.dark',
        name: 'Hero – Dark Mode',
        description: 'Dark gradient hero with purple accents',
        props: {
            variant: 'dark',
            title: 'Premium Audio Experience',
            subtitle: 'Elevate your listening with studio-quality sound and all-day comfort.',
            ctaLabel: 'Explore Features',
            ctaLink: '#features',
        },
    },
    {
        id: 'hero.split',
        name: 'Hero – Split Layout',
        description: 'Light gradient hero with split design',
        props: {
            variant: 'split',
            title: 'Sound That Moves You',
            subtitle: 'Discover the perfect blend of style, comfort, and exceptional audio quality.',
            ctaLabel: 'Learn More',
            ctaLink: '#features',
        },
    },
    {
        id: 'hero.masterpiece',
        name: 'Hero – Masterpiece',
        description: 'Modern clean hero with card fan effect and floating tags',
        props: {
            variant: 'masterpiece',
            title: 'A place to display your masterpiece.',
            subtitle: 'Artists can display their masterpieces, and buyers can discover and purchase works that resonate with them.',
            ctaLabel: 'Join for $9.99/m',
            ctaLink: '#join',
            secondaryCtaLabel: 'Read more',
            secondaryCtaLink: '#read-more',
        },
    },
];
