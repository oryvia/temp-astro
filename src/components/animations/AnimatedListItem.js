import React, { useEffect } from 'react';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withDelay,
    withSpring,
} from 'react-native-reanimated';

const AnimatedListItem = ({ children, index = 0 }) => {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(24); // Start 24px lower
    const scale = useSharedValue(0.96);    // Start slightly smaller

    useEffect(() => {
        // Stagger multiplier: 60ms delay per row index
        const delayTime = index * 60;

        opacity.value = withDelay(delayTime, withSpring(1, { damping: 20 }));

        translateY.value = withDelay(
            delayTime,
            withSpring(0, {
                mass: 0.5,
                stiffness: 120,
                damping: 14,
            })
        );

        scale.value = withDelay(
            delayTime,
            withSpring(1, {
                mass: 0.5,
                stiffness: 140,
                damping: 15,
            })
        );
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            { translateY: translateY.value },
            { scale: scale.value }
        ],
    }));

    return (
        <Animated.View style={animatedStyle}>
            {children}
        </Animated.View>
    );
};

export default AnimatedListItem;
