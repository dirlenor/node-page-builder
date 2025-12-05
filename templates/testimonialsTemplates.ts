import { SectionTemplate } from '@/types/templates';
import { TestimonialsProps } from '@/components/sections/TestimonialsSection';

export type TestimonialsTemplateId = 'testimonials.default' | 'testimonials.dark' | 'testimonials.pro';

export const testimonialsTemplates: SectionTemplate<TestimonialsProps>[] = [
    {
        id: 'testimonials.default',
        name: 'Testimonials – Default',
        description: 'Light theme with customer reviews',
        props: {
            heading: 'What Our Customers Say',
            subheading: 'Join thousands of happy listeners',
            variant: 'light',
            testimonials: [
                {
                    quote: 'These headphones completely changed my music experience. The bass is incredible and the noise cancellation is perfect for my daily commute.',
                    author: 'Sarah Johnson',
                    role: 'Music Producer',
                    avatar: 'S',
                },
                {
                    quote: 'Best investment I\'ve made this year. The sound quality is amazing and they\'re so comfortable I forget I\'m wearing them.',
                    author: 'Michael Chen',
                    role: 'Software Engineer',
                    avatar: 'M',
                },
                {
                    quote: 'I\'ve tried many premium headphones, but these are by far the best. The battery life alone is worth the price.',
                    author: 'Emma Williams',
                    role: 'Podcast Host',
                    avatar: 'E',
                },
            ],
        },
    },
    {
        id: 'testimonials.dark',
        name: 'Testimonials – Dark Mode',
        description: 'Dark theme testimonials',
        props: {
            heading: 'Loved by Professionals',
            subheading: 'Trusted by audio experts worldwide',
            variant: 'dark',
            testimonials: [
                {
                    quote: 'As an audio engineer, I\'m extremely picky about sound quality. These headphones exceed my expectations in every way.',
                    author: 'David Martinez',
                    role: 'Audio Engineer',
                    avatar: 'D',
                },
                {
                    quote: 'The clarity and detail in these headphones is unmatched. I use them for mixing and they\'ve become an essential part of my workflow.',
                    author: 'Lisa Anderson',
                    role: 'Music Composer',
                    avatar: 'L',
                },
                {
                    quote: 'Perfect for long studio sessions. Comfortable, accurate sound, and the battery lasts through my longest recording days.',
                    author: 'James Taylor',
                    role: 'Recording Artist',
                    avatar: 'J',
                },
            ],
        },
    },
    {
        id: 'testimonials.pro',
        name: 'Testimonials – Professional',
        description: 'Professional user testimonials',
        props: {
            heading: 'Industry Recognition',
            subheading: 'Chosen by leading professionals',
            variant: 'light',
            testimonials: [
                {
                    quote: 'I travel constantly for work and these headphones have become my essential companion. The ANC is the best I\'ve experienced.',
                    author: 'Robert Kim',
                    role: 'Business Consultant',
                    avatar: 'R',
                },
                {
                    quote: 'Outstanding build quality and sound. I\'ve recommended these to all my colleagues and they all love them.',
                    author: 'Jennifer Lopez',
                    role: 'Creative Director',
                    avatar: 'J',
                },
                {
                    quote: 'Worth every penny. The combination of comfort, sound quality, and features is unbeatable at this price point.',
                    author: 'Thomas Brown',
                    role: 'Tech Reviewer',
                    avatar: 'T',
                },
            ],
        },
    },
];
