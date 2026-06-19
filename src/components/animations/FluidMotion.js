import React, { useEffect } from 'react';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withDelay,
    withSpring,
} from 'react-native-reanimated';

// 🌟 AUTHENTIC APPLE SPRING CONFIGURATIONS
const SPRINGS = {
    // For large structural shifts (Screens, Sheets, Modals)
    interactive: { mass: 1, stiffness: 180, damping: 26 },
    // For small micro-interactions (Toggles, Buttons, Menu items)
    snappy: { mass: 0.4, stiffness: 320, damping: 22 },
    // For playful spatial elements (Bento pop-ins, Grid cards)
    bouncy: { mass: 0.6, stiffness: 140, damping: 12 },
};

// PRESET GEOMETRIES FOR VISUAL VARIANTS
const VARIANTS = {
    'screen-drill': { opacity: 0, translateX: 40, translateY: 0, scale: 1 },
    'screen-modal': { opacity: 0, translateX: 0, translateY: 120, scale: 1 },
    'toggle': { opacity: 1, translateX: 0, translateY: 0, scale: 0.92 },
    'bento-pop': { opacity: 0, translateX: 0, translateY: 15, scale: 0.94 },
    'menu-reveal': { opacity: 0, translateX: -10, translateY: -10, scale: 0.9 },
    'list-stagger': { opacity: 0, translateX: 0, translateY: 20, scale: 0.98 },
};

const FluidMotion = ({
    children,
    variant = 'bento-pop',
    active = true,     // Used to drive continuous toggles or active states
    index = 0,         // Used to handle automated cascading list staggers
    delay = 0,
    style
}) => {
    const config = VARIANTS[variant] || VARIANTS['bento-pop'];

    // Choose the matching physics engine profile
    const springProfile = variant.includes('screen')
        ? SPRINGS.interactive
        : (variant === 'toggle' || variant === 'menu-reveal' ? SPRINGS.snappy : SPRINGS.bouncy);

    // Set initial structural states
    const opacity = useSharedValue(config.opacity);
    const translateX = useSharedValue(config.translateX);
    const translateY = useSharedValue(config.translateY);
    const scale = useSharedValue(config.scale);

    useEffect(() => {
        // Handle list stagger calculation automatically
        const totalDelay = delay + (variant === 'list-stagger' ? index * 45 : 0);

        if (active) {
            opacity.value = withDelay(totalDelay, withSpring(1, springProfile));
            translateX.value = withDelay(totalDelay, withSpring(0, springProfile));
            translateY.value = withDelay(totalDelay, withSpring(0, springProfile));
            scale.value = withDelay(totalDelay, withSpring(1, springProfile));
        } else {
            // Revert state if toggled off or inactive
            if (variant === 'toggle') {
                scale.value = withSpring(config.scale, springProfile);
            } else {
                opacity.value = withSpring(config.opacity, springProfile);
                translateY.value = withSpring(config.translateY, springProfile);
                scale.value = withSpring(config.scale, springProfile);
            }
        }
    }, [active, variant, index, delay]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { scale: scale.value }
        ],
    }));

    return (
        <Animated.View style={[style, animatedStyle]}>
            {children}
        </Animated.View>
    );
};

export default FluidMotion;
