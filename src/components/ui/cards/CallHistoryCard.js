import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

import StaticTag from '../tags/StaticTag';
import StatusTag from '../tags/StatusTag';

const CallHistoryCard = ({
    variant = 'full',
    isReturningUser = true,
    statusVariant = 'duration',
    userName,
    category,
    time,
    language,
    title,
    duration,
}) => {
    const isDeclined = statusVariant === 'declined';

    const statusLabel = isDeclined
        ? 'Declined'
        : duration;

    const descriptionText = isDeclined
        ? 'Request declined'
        : `${userName} • ${category}`;

    /* Full Variant */
    if (variant === 'full') {
        return (
            <View style={styles.fullCard}>
                {/* Top Row */}
                <View style={styles.topRow}>
                    <View>
                        <Text style={styles.userName}>
                            {userName}
                        </Text>

                        <Text style={styles.category}>
                            {category}
                        </Text>
                    </View>

                    <Text style={styles.time}>
                        {time}
                    </Text>
                </View>

                {/* Bottom Row */}
                <View style={styles.bottomRow}>
                    <View style={styles.tagsContainer}>
                        <StaticTag label={language} />

                        {isReturningUser && (
                            <StaticTag label="Returning User" />
                        )}
                    </View>

                    <StatusTag
                        label={duration}
                        variant={statusVariant}
                    />
                </View>
            </View>
        );
    }

    /* Compact Timeline Variant */
    return (
        <View style={styles.compactContainer}>
            {/* Status */}
            <View style={styles.statusContainer}>
                <StatusTag
                    label={statusLabel}
                    variant={statusVariant}
                />
            </View>

            {/* Content */}
            <View style={styles.contentContainer}>
                <Text style={styles.title}>
                    {title}
                </Text>

                <Text style={styles.description}>
                    {descriptionText}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    /* Full Variant */
    fullCard: {
        gap: 12,
        borderRadius: 24,
        padding: 16,
        backgroundColor: colors.neutral100,
    },

    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    tagsContainer: {
        flexDirection: 'row',
        gap: 12,
    },

    userName: {
        ...typography.bodyLarge,
        color: colors.textPrimary,
    },

    category: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },

    time: {
        ...typography.caption,
        color: colors.purpleAccent,
    },

    /* Compact Timeline Variant */
    compactContainer: {
        backgroundColor: colors.neutral200,
        borderRadius: 24,
        padding: 16,
        gap: 8,
    },

    statusContainer: {
        alignSelf: 'flex-start',
    },

    contentContainer: {
        gap: 4,
    },

    title: {
        ...typography.caption,
        color: colors.textPrimary,
    },

    description: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
});

export default memo(CallHistoryCard);
