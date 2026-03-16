/**
 * Design-Konfiguration – AutoTechnik Meier
 * Bold, industriell, maskulin aber modern
 */

export const designConfig = {
    animations: {
        enabled: true,
        scrollAnimations: true,
        hoverEffects: true,
        pageTransitions: false,
        speed: 'fast' as 'slow' | 'normal' | 'fast',
        easing: 'easeOut' as 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'spring',
    },

    header: {
        position: 'sticky' as 'sticky' | 'fixed' | 'static',
        transparent: false,
        blur: true,
        logoType: 'text' as 'text' | 'image' | 'both',
        showCta: true,
        showPhone: true,
    },

    hero: {
        variant: 'fullscreen' as 'default' | 'centered' | 'fullscreen' | 'video',
        overlay: true,
        backgroundType: 'gradient' as 'gradient' | 'image' | 'video' | 'solid',
        height: 'screen' as 'auto' | 'screen',
    },

    sections: {
        servicesColumns: 3 as 2 | 3 | 4,
        testimonialsLayout: 'grid' as 'grid' | 'carousel' | 'single',
        teamLayout: 'grid' as 'grid' | 'list' | 'carousel',
        faqStyle: 'accordion' as 'accordion' | 'grid' | 'tabs',
        galleryLayout: 'grid' as 'grid' | 'masonry' | 'carousel',
        cardStyle: 'bordered' as 'bordered' | 'shadow' | 'flat' | 'glass',
        spacing: 'normal' as 'compact' | 'normal' | 'spacious',
    },

    footer: {
        columns: 3 as 2 | 3 | 4,
        showSocial: false,
        showNewsletter: false,
        showBackToTop: true,
    },

    colorMode: {
        toggle: false,
        default: 'light' as 'light' | 'dark' | 'system',
    },

    misc: {
        borderRadius: 'sm' as 'none' | 'sm' | 'md' | 'lg' | 'full',
        shadowIntensity: 'subtle' as 'none' | 'subtle' | 'medium' | 'strong',
        glassmorphism: false,
        backgroundTexture: true,
    },
}

// Animation Presets
export const animationPresets = {
    speed: {
        slow: { duration: 0.8 },
        normal: { duration: 0.5 },
        fast: { duration: 0.3 },
    },
    fadeUp: {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
    },
    fadeDown: {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
    },
    fadeLeft: {
        initial: { opacity: 0, x: -30 },
        animate: { opacity: 1, x: 0 },
    },
    fadeRight: {
        initial: { opacity: 0, x: 30 },
        animate: { opacity: 1, x: 0 },
    },
    scaleIn: {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
    },
    slotIn: {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
    },
    none: {
        initial: {},
        animate: {},
    },
} as const

export function getAnimation(type: keyof typeof animationPresets = 'fadeUp') {
    if (!designConfig.animations.enabled || !designConfig.animations.scrollAnimations) {
        return animationPresets.none
    }
    return animationPresets[type]
}

export function getAnimationSpeed() {
    return animationPresets.speed[designConfig.animations.speed]
}
