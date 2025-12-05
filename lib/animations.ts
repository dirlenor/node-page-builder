/**
 * Animation Preset System
 * 
 * This file defines animation presets for future GSAP integration.
 * In this phase, these are stub functions with TODO comments.
 * Future phases will implement actual GSAP animations.
 */

export type AnimationId = 'fadeUp' | 'slideLeft' | 'zoomIn' | 'fadeIn' | 'slideRight';

export const animationPresets: Record<AnimationId, (el: HTMLElement) => void> = {
    fadeUp: (el) => {
        // TODO: implement GSAP fade up animation in a future phase
        // Example: gsap.from(el, { opacity: 0, y: 50, duration: 0.8 })
    },
    slideLeft: (el) => {
        // TODO: implement GSAP slide from left animation
        // Example: gsap.from(el, { opacity: 0, x: -100, duration: 0.8 })
    },
    slideRight: (el) => {
        // TODO: implement GSAP slide from right animation
        // Example: gsap.from(el, { opacity: 0, x: 100, duration: 0.8 })
    },
    zoomIn: (el) => {
        // TODO: implement GSAP zoom in animation
        // Example: gsap.from(el, { opacity: 0, scale: 0.8, duration: 0.8 })
    },
    fadeIn: (el) => {
        // TODO: implement GSAP fade in animation
        // Example: gsap.from(el, { opacity: 0, duration: 0.8 })
    },
};
