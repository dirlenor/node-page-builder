import React from 'react';

export interface Feature {
    icon: string;
    title: string;
    description: string;
}

export interface FeaturesProps {
    heading: string;
    subheading?: string;
    features: Feature[];
    variant?: 'light' | 'dark';
    animationId?: string;
}

export default function FeaturesSection({
    heading,
    subheading,
    features,
    variant = 'light',
    animationId,
}: FeaturesProps) {
    const isDark = variant === 'dark';

    return (
        <section
            className={`py-20 px-6 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
                }`}
            data-animation-id={animationId}
        >
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">{heading}</h2>
                    {subheading && (
                        <p
                            className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'
                                }`}
                        >
                            {subheading}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${isDark
                                    ? 'bg-gray-800 hover:bg-gray-750'
                                    : 'bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-xl'
                                }`}
                        >
                            <div className="text-5xl mb-4">{feature.icon}</div>
                            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                            <p
                                className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'
                                    }`}
                            >
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
