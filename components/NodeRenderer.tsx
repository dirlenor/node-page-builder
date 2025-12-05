/**
 * NodeRenderer Component
 * 
 * This is the core rendering component for the node-based page builder.
 * It maps PageNode objects to their corresponding section components.
 * 
 * Responsibilities:
 * 1. Look up the appropriate template based on templateId
 * 2. Merge template props with node overrides
 * 3. Render the correct section component based on node type
 * 
 * Future phases will add:
 * - AI-generated content integration
 * - Real GSAP animations
 * - Dynamic template selection
 */

import React from 'react';
import { PageNode, NodeType } from '@/types/nodes';

// Import section components
import HeroSection, { HeroProps } from './sections/HeroSection';
import FeaturesSection, { FeaturesProps } from './sections/FeaturesSection';
import PricingSection, { PricingProps } from './sections/PricingSection';
import TestimonialsSection, { TestimonialsProps } from './sections/TestimonialsSection';

// Import templates
import { heroTemplates } from '@/templates/heroTemplates';
import { featuresTemplates } from '@/templates/featuresTemplates';
import { pricingTemplates } from '@/templates/pricingTemplates';
import { testimonialsTemplates } from '@/templates/testimonialsTemplates';

interface NodeRendererProps {
    node: PageNode;
}

export default function NodeRenderer({ node }: NodeRendererProps) {
    // Get the appropriate template based on node type and templateId
    const getTemplate = () => {
        switch (node.type) {
            case 'hero':
                return heroTemplates.find((t) => t.id === node.templateId);
            case 'features':
                return featuresTemplates.find((t) => t.id === node.templateId);
            case 'pricing':
                return pricingTemplates.find((t) => t.id === node.templateId);
            case 'testimonials':
                return testimonialsTemplates.find((t) => t.id === node.templateId);
            default:
                return null;
        }
    };

    const template = getTemplate();

    // Handle unknown template
    if (!template) {
        return (
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-8 m-4">
                <h3 className="text-red-800 font-bold text-xl mb-2">⚠️ Template Not Found</h3>
                <p className="text-red-600">
                    Could not find template with ID: <code className="bg-red-100 px-2 py-1 rounded">{node.templateId}</code>
                </p>
                <p className="text-red-600 mt-2">
                    Node type: <code className="bg-red-100 px-2 py-1 rounded">{node.type}</code>
                </p>
            </div>
        );
    }

    // Merge template props with node overrides (overrides win)
    const mergedProps = {
        ...template.props,
        ...node.overrides,
        animationId: node.animationId,
    };

    // Render the appropriate section component
    switch (node.type) {
        case 'hero':
            return <HeroSection {...(mergedProps as HeroProps)} />;
        case 'features':
            return <FeaturesSection {...(mergedProps as FeaturesProps)} />;
        case 'pricing':
            return <PricingSection {...(mergedProps as PricingProps)} />;
        case 'testimonials':
            return <TestimonialsSection {...(mergedProps as TestimonialsProps)} />;
        default:
            return (
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-8 m-4">
                    <h3 className="text-yellow-800 font-bold text-xl mb-2">⚠️ Unknown Node Type</h3>
                    <p className="text-yellow-600">
                        Unknown node type: <code className="bg-yellow-100 px-2 py-1 rounded">{node.type}</code>
                    </p>
                </div>
            );
    }
}
