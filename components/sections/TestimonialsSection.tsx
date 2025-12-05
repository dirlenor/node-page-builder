import React from 'react';

export interface Testimonial {
    quote: string;
    author: string;
    role?: string;
    avatar?: string;
}

export interface TestimonialsProps {
    heading: string;
    subheading?: string;
    testimonials: Testimonial[];
    variant?: 'light' | 'dark';
    animationId?: string;
}

export default function TestimonialsSection({
    heading,
    subheading,
    testimonials,
    variant = 'light',
    animationId,
}: TestimonialsProps) {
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${isDark
                                    ? 'bg-gray-800 hover:bg-gray-750'
                                    : 'bg-gradient-to-br from-purple-50 to-blue-50 hover:shadow-xl'
                                }`}
                        >
                            <div className="mb-6">
                                <svg
                                    className={`w-10 h-10 ${isDark ? 'text-purple-400' : 'text-purple-600'
                                        }`}
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                            </div>

                            <p
                                className={`text-lg mb-6 italic ${isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}
                            >
                                "{testimonial.quote}"
                            </p>

                            <div className="flex items-center">
                                {testimonial.avatar && (
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white font-bold mr-4">
                                        {testimonial.author.charAt(0)}
                                    </div>
                                )}
                                <div>
                                    <p className="font-bold">{testimonial.author}</p>
                                    {testimonial.role && (
                                        <p
                                            className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'
                                                }`}
                                        >
                                            {testimonial.role}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
