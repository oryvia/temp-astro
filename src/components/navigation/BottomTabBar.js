import React, { memo, useEffect } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import TabButton from './TabButton';
import { colors } from '../../theme/colors';

const MARGIN_HORIZONTAL = 18;
const CONTAINER_PADDING = 10;
const BAR_HEIGHT = 68;

// 1. Define pill height and the internal padding for the pill slot
const PILL_HEIGHT = 46;
const PILL_HORIZONTAL_PADDING = 0; // Gaps between pills when sliding

const BottomTabBar = ({ state, descriptors, navigation }) => {
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();

    const numTabs = state.routes.length;
    const availableWidth = width - (MARGIN_HORIZONTAL * 2) - (CONTAINER_PADDING * 2);
    const tabWidth = availableWidth / numTabs;

    // 2. Calculate dynamic pill width and its starting offset
    const pillWidth = tabWidth - (PILL_HORIZONTAL_PADDING * 2);
    const pillOffset = PILL_HORIZONTAL_PADDING;

    const translateX = useSharedValue(state.index * tabWidth + pillOffset);

    useEffect(() => {
        translateX.value = withSpring(state.index * tabWidth + pillOffset, {
            mass: .6,
            stiffness: 140,
            damping: 15,
        });
    }, [state.index, tabWidth, pillOffset]);

    // 3. Pass both translateX and the dynamic width to Reanimated
    const pillStyle = useAnimatedStyle(() => ({
        width: pillWidth,
        transform: [{ translateX: translateX.value }],
    }));

    const containerStyle = [
        styles.container,
        {
            bottom: insets.bottom > 0 ? insets.bottom + 12 : 18,
        },
    ];

    const handleTabPress = (route, focused) => {
        const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
        });

        if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
        }
    };

    return (
        <View style={containerStyle}>
            <Animated.View
                pointerEvents="none"
                style={[styles.activePill, pillStyle]}
            />

            {state.routes.map((route, index) => {
                const focused = state.index === index;
                const { options } = descriptors[route.key];

                return (
                    <View key={route.key} style={{ width: tabWidth, alignItems: 'center' }}>
                        <TabButton
                            icon={options.tabBarIcon?.({ focused })}
                            onPress={() => handleTabPress(route, focused)}
                        />
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: MARGIN_HORIZONTAL,
        right: MARGIN_HORIZONTAL,
        height: BAR_HEIGHT,
        paddingHorizontal: CONTAINER_PADDING,
        borderRadius: BAR_HEIGHT / 2,
        backgroundColor: colors.primary100,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 10,
    },
    activePill: {
        position: 'absolute',
        height: PILL_HEIGHT,
        // 4. Half of height creates the perfect capsule/pill edge curvature
        borderRadius: PILL_HEIGHT / 2,
        left: CONTAINER_PADDING,
        // Perfectly centers the pill vertically inside the bar
        top: (BAR_HEIGHT - PILL_HEIGHT) / 2,
        backgroundColor: colors.primary700,
    },
});

export default memo(BottomTabBar);
