import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    withSpring,
} from 'react-native-reanimated';

const TabScreenWrapper = ({ children }) => {
    const isFocused = useIsFocused();

    // Shared values for opacity and slight vertical offset
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(10); // Starts 10px lower

    useEffect(() => {
        if (isFocused) {
            // Smooth fade-in
            opacity.value = withTiming(1, { duration: 250 });
            // Soft spring lift upward
            translateY.value = withSpring(0, {
                mass: 0.5,
                stiffness: 120,
                damping: 15,
            });
        } else {
            // Reset instantly when moving away so it's ready for the next focus
            opacity.value = withTiming(0, { duration: 150 });
            translateY.value = 10;
        }
    }, [isFocused]);

    const animatedStyle = useAnimatedStyle(() => ({
        flex: 1,
        opacity: opacity.value,
        transform: [{ translateY: translateY.value }],
    }));

    return (
        <Animated.View style={animatedStyle}>
            {children}
        </Animated.View>
    );
};

export default TabScreenWrapper;
