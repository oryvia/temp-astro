

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const EmptyState = ({
    title = 'Nothing Here',
    message = 'There is nothing to display right now.',
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.surface,
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },

    title: {
        ...typography.body,
        color: colors.textPrimary,
        textAlign: 'center',
    },

    message: {
        ...typography.bodySmall,
        color: colors.textSecondary,
        textAlign: 'center',
    },
});

export default EmptyState;
