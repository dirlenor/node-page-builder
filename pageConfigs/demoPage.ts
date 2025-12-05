/**
 * Demo Page Configuration
 * 
 * This file defines the demo page as an array of PageNode objects.
 * Each node represents one section of the page.
 * 
 * To compose a different page, simply:
 * 1. Change the order of nodes
 * 2. Use different templateIds
 * 3. Add overrides to customize content
 * 
 * Future phases will add:
 * - AI-generated page configurations
 * - Dynamic page composition UI
 * - Template recommendation system
 */

import { PageNode } from '@/types/nodes';

export const demoPageNodes: PageNode[] = [
    {
        id: 'hero-1',
        type: 'hero',
        templateId: 'hero.masterpiece',
        animationId: 'fadeIn',
    },
    {
        id: 'features-1',
        type: 'features',
        templateId: 'features.default',
        animationId: 'fadeUp',
    },
    {
        id: 'pricing-1',
        type: 'pricing',
        templateId: 'pricing.default',
        animationId: 'fadeUp',
    },
    {
        id: 'testimonials-1',
        type: 'testimonials',
        templateId: 'testimonials.default',
        animationId: 'fadeUp',
    },
];
