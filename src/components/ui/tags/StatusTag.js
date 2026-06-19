import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

const StatusTag = ({
    label,
    variant = 'duration',
}) => {
    const isDuration =
        variant === 'duration';

    const containerStyle = isDuration
        ? styles.durationContainer
        : styles.missedContainer;

    const labelStyle = isDuration
        ? styles.durationLabel
        : styles.missedLabel;

    return (
        <View
            style={[
                styles.container,
                containerStyle,
            ]}>
            <Text
                style={[
                    styles.label,
                    labelStyle,
                ]}>
                {label}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    /* Base Tag */
    container: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        justifyContent: 'center',
        alignItems: 'center',
    },

    /* Duration State */
    durationContainer: {
        backgroundColor: colors.warning,
    },

    /* Missed State */
    missedContainer: {
        backgroundColor: colors.neutral500,
    },

    label: {
        ...typography.bodySmall,
    },

    durationLabel: {
        color: colors.textInverse,
    },

    missedLabel: {
        color: colors.textInverse,
    },
});

export default memo(StatusTag);
