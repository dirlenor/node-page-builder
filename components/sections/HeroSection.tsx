import React from 'react';

export interface HeroProps {
    variant?: 'default' | 'dark' | 'split' | 'masterpiece';
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaLink?: string;
    secondaryCtaLabel?: string;
    secondaryCtaLink?: string;
    animationId?: string;
}

export default function HeroSection({
    variant = 'default',
    title,
    subtitle,
    ctaLabel,
    ctaLink = '#',
    secondaryCtaLabel,
    secondaryCtaLink = '#',
    animationId,
}: HeroProps) {
    const isDark = variant === 'dark';
    const isSplit = variant === 'split';
    const isMasterpiece = variant === 'masterpiece';

    if (isMasterpiece) {
        return (
            <section
                className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-[#F8F9FA] text-zinc-900 overflow-hidden"
                data-animation-id={animationId}
            >
                {/* Navbar Placeholder */}
                <nav className="absolute top-0 left-0 right-0 p-8 flex justify-between items-center max-w-7xl mx-auto w-full">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <div className="w-6 h-6 bg-teal-400 rounded-full"></div>
                        Pallet Ross
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-600">
                        <a href="#" className="text-zinc-900">Get Started</a>
                        <a href="#" className="flex items-center gap-1"><span className="w-4 h-4 bg-zinc-900 rounded-full text-white flex items-center justify-center text-[10px]">+</span> Create strategy</a>
                        <a href="#">Pricing</a>
                        <a href="#">Contact</a>
                        <a href="#">Solution</a>
                        <a href="#">E-Commerce</a>
                    </div>
                    <div className="flex gap-4">
                        <button className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-100">👤</button>
                        <button className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-100">⚙️</button>
                    </div>
                </nav>

                <div className="max-w-5xl mx-auto text-center relative z-10 mt-10">
                    <h1 className="text-6xl md:text-7xl font-bold mb-12 leading-tight tracking-tight">
                        {title}
                    </h1>

                    {/* Floating Tags */}
                    <div className="absolute top-24 left-10 md:left-20 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-medium transform -rotate-6 shadow-lg z-20">
                        @coplin
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-blue-600 rotate-45"></div>
                    </div>
                    <div className="absolute top-40 right-10 md:right-20 bg-green-500 text-white px-4 py-1.5 rounded-full text-sm font-medium transform rotate-3 shadow-lg z-20">
                        @andrea
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-green-500 rotate-45"></div>
                    </div>

                    {/* Card Fan */}
                    <div className="relative h-64 md:h-80 mb-16 flex justify-center items-end perspective-1000">
                        {/* Card 1 */}
                        <div className="absolute transform -translate-x-64 translate-y-4 -rotate-12 w-48 h-60 bg-zinc-800 rounded-2xl shadow-xl border-4 border-white overflow-hidden hover:z-50 hover:scale-110 transition-all duration-300">
                            <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-600 opacity-80"></div>
                        </div>
                        {/* Card 2 */}
                        <div className="absolute transform -translate-x-32 translate-y-0 -rotate-6 w-48 h-60 bg-zinc-800 rounded-2xl shadow-xl border-4 border-white overflow-hidden hover:z-50 hover:scale-110 transition-all duration-300">
                            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 opacity-80"></div>
                        </div>
                        {/* Card 3 (Center) */}
                        <div className="absolute transform translate-y-[-20px] z-10 w-52 h-64 bg-zinc-800 rounded-2xl shadow-2xl border-4 border-white overflow-hidden hover:scale-110 transition-all duration-300">
                            <div className="w-full h-full bg-yellow-400 flex items-center justify-center">
                                <span className="font-bold text-4xl text-black opacity-20">Art</span>
                            </div>
                        </div>
                        {/* Card 4 */}
                        <div className="absolute transform translate-x-32 translate-y-0 rotate-6 w-48 h-60 bg-zinc-800 rounded-2xl shadow-xl border-4 border-white overflow-hidden hover:z-50 hover:scale-110 transition-all duration-300">
                            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 opacity-80"></div>
                        </div>
                        {/* Card 5 */}
                        <div className="absolute transform translate-x-64 translate-y-4 rotate-12 w-48 h-60 bg-zinc-800 rounded-2xl shadow-xl border-4 border-white overflow-hidden hover:z-50 hover:scale-110 transition-all duration-300">
                            <div className="w-full h-full bg-gradient-to-br from-green-400 to-teal-600 opacity-80"></div>
                        </div>
                    </div>

                    <p className="text-lg text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <a
                            href={ctaLink}
                            className="px-8 py-3 bg-zinc-900 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors"
                        >
                            {ctaLabel}
                        </a>
                        {secondaryCtaLabel && (
                            <a
                                href={secondaryCtaLink}
                                className="px-8 py-3 bg-zinc-100 text-zinc-900 rounded-full font-medium hover:bg-zinc-200 transition-colors"
                            >
                                {secondaryCtaLabel}
                            </a>
                        )}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            className={`relative min-h-screen flex items-center justify-center px-6 py-20 ${isDark
                ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white'
                : isSplit
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50'
                    : 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white'
                }`}
            data-animation-id={animationId}
        >
            <div className="max-w-6xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {title}
                </h1>
                <p className="text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto">
                    {subtitle}
                </p>
                <a
                    href={ctaLink}
                    className={`inline-block px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${isDark
                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                        : 'bg-white text-purple-600 hover:bg-gray-100'
                        }`}
                >
                    {ctaLabel}
                </a>
            </div>
        </section>
    );
}
