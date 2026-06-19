import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

import { typography } from '../../theme/typography';
import { colors } from '../../theme/colors';

const Timeline = ({
    time,
    isActive = true,
    isLast = false,
    children,
}) => {
    const dotStyle = isActive
        ? styles.activeDot
        : styles.inactiveDot;

    return (
        <View style={styles.row}>
            {/* Time */}
            <View style={styles.timeContainer}>
                <Text style={styles.time}>
                    {time}
                </Text>
            </View>

            {/* Timeline */}
            <View style={styles.timelineContainer}>
                <View
                    style={[
                        styles.dot,
                        dotStyle,
                    ]}
                />

                {!isLast && (
                    <View style={styles.line} />
                )}
            </View>

            {/* Content */}
            <View style={styles.contentContainer}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 12,
        marginBottom: 32,
    },

    timeContainer: {
        width: 60,
        paddingTop: 24,
        alignItems: 'flex-end',
    },

    time: {
        ...typography.caption,
        color: colors.textTertiary,
    },

    timelineContainer: {
        width: 14,
        alignItems: 'center',
        alignSelf: 'stretch',
        position: 'relative',
    },

    dot: {
        borderRadius: 999,
        zIndex: 1,
    },

    activeDot: {
        width: 14,
        height: 14,
        backgroundColor: colors.primary600,
    },

    inactiveDot: {
        width: 10,
        height: 10,
        backgroundColor: colors.neutral300,
    },

    line: {
        position: 'absolute',
        top: 10,
        bottom: -32,
        width: 2,
        backgroundColor: colors.primary600,
    },

    contentContainer: {
        flex: 1,
    },
});

export default memo(Timeline);
