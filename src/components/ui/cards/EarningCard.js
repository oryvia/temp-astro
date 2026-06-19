import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const EarningCard = ({
    title,
    amount,
    period,
    icon,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.iconContainer}>
                {icon}
            </View>

            <Text style={styles.title}>
                {title}
            </Text>

            <Text style={styles.amount}>
                ₹{amount}
            </Text>

            <Text style={styles.period}>
                {period}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.surface,
        borderRadius: 28,
        padding: 24,
        gap: 16,
    },

    iconContainer: {
        marginBottom: 8,
    },

    title: {
        ...typography.body,
        color: colors.textSecondary,
    },

    amount: {
        ...typography.h1,
        color: colors.textPrimary,
    },

    period: {
        ...typography.body,
        color: colors.primary600,
    },
});

export default memo(EarningCard);
