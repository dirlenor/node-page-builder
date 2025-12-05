import { SectionTemplate } from '@/types/templates';
import { PricingProps } from '@/components/sections/PricingSection';

export type PricingTemplateId = 'pricing.default' | 'pricing.dark' | 'pricing.annual';

export const pricingTemplates: SectionTemplate<PricingProps>[] = [
    {
        id: 'pricing.default',
        name: 'Pricing – Default',
        description: 'Light theme with 3 pricing tiers',
        props: {
            heading: 'Choose Your Perfect Plan',
            subheading: 'All plans include free shipping and 30-day returns',
            variant: 'light',
            plans: [
                {
                    name: 'Basic',
                    price: '$99',
                    period: 'one-time',
                    features: [
                        'Premium sound quality',
                        '20-hour battery life',
                        'Bluetooth 5.0',
                        'Comfortable fit',
                        '1-year warranty',
                    ],
                    ctaLabel: 'Buy Basic',
                },
                {
                    name: 'Pro',
                    price: '$199',
                    period: 'one-time',
                    highlighted: true,
                    features: [
                        'Superior sound quality',
                        '40-hour battery life',
                        'Active Noise Cancellation',
                        'Bluetooth 5.3',
                        'Premium materials',
                        'Fast charging',
                        '2-year warranty',
                    ],
                    ctaLabel: 'Buy Pro',
                },
                {
                    name: 'Elite',
                    price: '$299',
                    period: 'one-time',
                    features: [
                        'Audiophile-grade sound',
                        '60-hour battery life',
                        'Advanced ANC + Transparency',
                        'Multi-device pairing',
                        'Luxury materials',
                        'Wireless charging case',
                        'Lifetime warranty',
                    ],
                    ctaLabel: 'Buy Elite',
                },
            ],
        },
    },
    {
        id: 'pricing.dark',
        name: 'Pricing – Dark Mode',
        description: 'Dark theme pricing cards',
        props: {
            heading: 'Premium Audio Plans',
            subheading: 'Invest in your listening experience',
            variant: 'dark',
            plans: [
                {
                    name: 'Starter',
                    price: '$79',
                    period: 'one-time',
                    features: [
                        'Good sound quality',
                        '15-hour battery',
                        'Wired & wireless',
                        '6-month warranty',
                    ],
                    ctaLabel: 'Get Started',
                },
                {
                    name: 'Professional',
                    price: '$199',
                    period: 'one-time',
                    highlighted: true,
                    features: [
                        'Studio-quality sound',
                        '40-hour battery',
                        'ANC technology',
                        'Premium build',
                        'Fast charging',
                        '2-year warranty',
                    ],
                    ctaLabel: 'Go Pro',
                },
                {
                    name: 'Ultimate',
                    price: '$349',
                    period: 'one-time',
                    features: [
                        'Reference-grade audio',
                        '80-hour battery',
                        'Adaptive ANC',
                        'Luxury materials',
                        'Wireless charging',
                        'Lifetime support',
                    ],
                    ctaLabel: 'Get Ultimate',
                },
            ],
        },
    },
    {
        id: 'pricing.annual',
        name: 'Pricing – Subscription',
        description: 'Monthly subscription pricing',
        props: {
            heading: 'Flexible Payment Options',
            subheading: 'Pay monthly, cancel anytime',
            variant: 'light',
            plans: [
                {
                    name: 'Monthly',
                    price: '$19',
                    period: 'month',
                    features: [
                        'Rent premium headphones',
                        'Free replacements',
                        'Cancel anytime',
                        'Upgrade anytime',
                    ],
                    ctaLabel: 'Start Monthly',
                },
                {
                    name: 'Annual',
                    price: '$15',
                    period: 'month',
                    highlighted: true,
                    features: [
                        'Save 20% vs monthly',
                        'Free replacements',
                        'Priority support',
                        'Upgrade anytime',
                        'Free accessories',
                    ],
                    ctaLabel: 'Save with Annual',
                },
                {
                    name: 'Lifetime',
                    price: '$499',
                    period: 'one-time',
                    features: [
                        'Own forever',
                        'Unlimited replacements',
                        'VIP support',
                        'Free upgrades',
                        'Exclusive models',
                    ],
                    ctaLabel: 'Buy Lifetime',
                },
            ],
        },
    },
];
