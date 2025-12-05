import { SectionTemplate } from '@/types/templates';
import { FeaturesProps } from '@/components/sections/FeaturesSection';

export type FeaturesTemplateId = 'features.default' | 'features.dark' | 'features.tech';

export const featuresTemplates: SectionTemplate<FeaturesProps>[] = [
    {
        id: 'features.default',
        name: 'Features – Default',
        description: 'Light theme with 3 feature cards',
        props: {
            heading: 'Why Choose Our Headphones',
            subheading: 'Experience the difference with premium features',
            variant: 'light',
            features: [
                {
                    icon: '🎵',
                    title: 'Superior Sound Quality',
                    description: 'Crystal-clear audio with deep bass and rich treble for an immersive listening experience.',
                },
                {
                    icon: '🔋',
                    title: '40-Hour Battery Life',
                    description: 'Listen all day and night without interruption. Quick charge gives you 5 hours in just 10 minutes.',
                },
                {
                    icon: '🎧',
                    title: 'Active Noise Cancellation',
                    description: 'Block out the world and focus on your music with industry-leading ANC technology.',
                },
            ],
        },
    },
    {
        id: 'features.dark',
        name: 'Features – Dark Mode',
        description: 'Dark theme with premium feel',
        props: {
            heading: 'Premium Features',
            subheading: 'Engineered for perfection',
            variant: 'dark',
            features: [
                {
                    icon: '⚡',
                    title: 'Fast Charging',
                    description: 'Get hours of playback from just minutes of charging with our advanced fast-charge technology.',
                },
                {
                    icon: '🌐',
                    title: 'Multi-Device Pairing',
                    description: 'Seamlessly switch between your phone, laptop, and tablet with intelligent device switching.',
                },
                {
                    icon: '💎',
                    title: 'Premium Materials',
                    description: 'Crafted from aircraft-grade aluminum and premium leather for durability and comfort.',
                },
            ],
        },
    },
    {
        id: 'features.tech',
        name: 'Features – Tech Specs',
        description: 'Technical features highlight',
        props: {
            heading: 'Advanced Technology',
            subheading: 'Innovation you can hear',
            variant: 'light',
            features: [
                {
                    icon: '🎚️',
                    title: 'Adaptive EQ',
                    description: 'Automatically adjusts sound to the shape of your ear for a personalized listening experience.',
                },
                {
                    icon: '📡',
                    title: 'Bluetooth 5.3',
                    description: 'Latest wireless technology for stable connection and extended range up to 30 meters.',
                },
                {
                    icon: '🎤',
                    title: 'HD Voice Calls',
                    description: 'Multiple microphones with beamforming technology ensure crystal-clear call quality.',
                },
            ],
        },
    },
];
