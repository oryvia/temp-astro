import React, {
    memo,
    useEffect,
} from 'react';
import {
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
} from 'react-native';

import {
    Gesture,
    GestureDetector,
} from 'react-native-gesture-handler';

import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

import { colors } from '../../../theme/colors';

const { height: SCREEN_HEIGHT } =
    Dimensions.get('window');

const CLOSE_THRESHOLD = 150;

const BaseBottomSheet = ({
    visible,
    onClose,
    children,
}) => {
    const translateY =
        useSharedValue(SCREEN_HEIGHT);

    const backdropOpacity =
        useSharedValue(0);

    useEffect(() => {
        if (visible) {
            translateY.value =
                SCREEN_HEIGHT;

            translateY.value =
                withSpring(0, {
                    damping: 22,
                    stiffness: 180,
                });

            backdropOpacity.value =
                withTiming(1, {
                    duration: 250,
                });
        } else {
            translateY.value =
                withTiming(
                    SCREEN_HEIGHT,
                    {
                        duration: 200,
                    }
                );

            backdropOpacity.value =
                withTiming(0, {
                    duration: 200,
                });
        }
    }, [
        visible,
        translateY,
        backdropOpacity,
    ]);

    const gesture = Gesture.Pan()
        .onUpdate(event => {
            if (
                event.translationY > 0
            ) {
                translateY.value =
                    event.translationY;
            }
        })
        .onEnd(event => {
            if (
                event.translationY >
                CLOSE_THRESHOLD
            ) {
                backdropOpacity.value =
                    withTiming(0);

                translateY.value =
                    withTiming(
                        SCREEN_HEIGHT,
                        {
                            duration: 200,
                        },
                        () => {
                            runOnJS(
                                onClose
                            )();
                        }
                    );
            } else {
                translateY.value =
                    withSpring(0, {
                        damping: 22,
                        stiffness: 180,
                    });
            }
        });

    const sheetStyle =
        useAnimatedStyle(() => {
            return {
                transform: [
                    {
                        translateY:
                            translateY.value,
                    },
                ],
            };
        });

    const backdropStyle =
        useAnimatedStyle(() => {
            return {
                opacity:
                    backdropOpacity.value,
            };
        });

    return (
        <Modal
            visible={visible}
            transparent
            statusBarTranslucent
            animationType="none"
            onRequestClose={onClose}>
            <Animated.View
                style={[
                    styles.overlay,
                    backdropStyle,
                ]}>
                <Pressable
                    style={
                        StyleSheet.absoluteFill
                    }
                    onPress={onClose}
                />

                <GestureDetector
                    gesture={gesture}>
                    <Animated.View
                        style={[
                            styles.sheet,
                            sheetStyle,
                        ]}>
                        <Animated.View
                            style={
                                styles.handle
                            }
                        />

                        {children}
                    </Animated.View>
                </GestureDetector>
            </Animated.View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor:
            'rgba(0,0,0,0.35)',
    },

    sheet: {
        backgroundColor:
            colors.surface,

        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,

        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,

        gap: 24,

        maxHeight: '85%',
    },

    handle: {
        width: 48,
        height: 5,

        borderRadius: 999,

        alignSelf: 'center',

        backgroundColor:
            colors.neutral300,

        marginBottom: 8,
    },
});

export default memo(
    BaseBottomSheet
);
