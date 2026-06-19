import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

const StaticTag = ({
    label,
    variant = 'small',
}) => {
    const containerStyle =
        styles[`${variant}Container`];

    const labelStyle =
        styles[`${variant}Label`];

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
    container: {},

    label: {},

    smallContainer: {
        backgroundColor: colors.primary100,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 34,
        justifyContent: 'center',
        alignItems: 'center',
    },

    smallLabel: {
        ...typography.caption,
        color: colors.textSecondary,
    },

    largeContainer: {
        backgroundColor: colors.neutral200,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 34,
        justifyContent: 'center',
        alignItems: 'center',
    },

    largeLabel: {
        ...typography.body,
        color: colors.primary700,
    },
});

export default memo(StaticTag);
