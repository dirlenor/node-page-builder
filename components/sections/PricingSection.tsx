import React from 'react';

export interface PricingPlan {
    name: string;
    price: string;
    period?: string;
    features: string[];
    highlighted?: boolean;
    ctaLabel?: string;
}

export interface PricingProps {
    heading: string;
    subheading?: string;
    plans: PricingPlan[];
    variant?: 'light' | 'dark';
    animationId?: string;
}

export default function PricingSection({
    heading,
    subheading,
    plans,
    variant = 'light',
    animationId,
}: PricingProps) {
    const isDark = variant === 'dark';

    return (
        <section
            className={`py-20 px-6 ${isDark
                    ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white'
                    : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900'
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
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${plan.highlighted
                                    ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-2xl ring-4 ring-purple-400'
                                    : isDark
                                        ? 'bg-gray-800 hover:bg-gray-750'
                                        : 'bg-white hover:shadow-xl'
                                }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                                    POPULAR
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <div className="mb-6">
                                <span className="text-5xl font-bold">{plan.price}</span>
                                {plan.period && (
                                    <span
                                        className={`text-lg ml-2 ${plan.highlighted
                                                ? 'text-gray-200'
                                                : isDark
                                                    ? 'text-gray-400'
                                                    : 'text-gray-600'
                                            }`}
                                    >
                                        / {plan.period}
                                    </span>
                                )}
                            </div>

                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-start">
                                        <span className="mr-2">✓</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${plan.highlighted
                                        ? 'bg-white text-purple-600 hover:bg-gray-100'
                                        : isDark
                                            ? 'bg-purple-600 hover:bg-purple-700 text-white'
                                            : 'bg-purple-600 hover:bg-purple-700 text-white'
                                    }`}
                            >
                                {plan.ctaLabel || 'Get Started'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
