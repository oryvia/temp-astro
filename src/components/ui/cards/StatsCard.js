import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

const StatsCard = ({
    variant = 'small',
    icon,
    title,
    value,
    subtitle,
    backgroundColor,
    titleColor,
    valueColor,
    subtitleColor,
    textAlign = 'left',
    style,
}) => {
    const backgroundStyle = backgroundColor
        ? { backgroundColor }
        : null;

    const titleColorStyle = titleColor
        ? { color: titleColor }
        : null;

    const valueColorStyle = valueColor
        ? { color: valueColor }
        : null;

    const subtitleColorStyle = subtitleColor
        ? { color: subtitleColor }
        : null;

    const textAlignStyle = {
        textAlign,
    };

    if (variant === 'transaction') {
        return (
            <View
                style={[
                    styles.card,
                    styles.transaction,
                    backgroundStyle,
                    style,
                ]}
            >
                <View style={styles.transactionLeft}>
                    {icon}

                    <View style={styles.transactionContent}>
                        {title && (
                            <Text
                                style={[
                                    styles.transactionTitle,
                                    titleColorStyle,
                                ]}
                            >
                                {title}
                            </Text>
                        )}

                        {subtitle && (
                            <Text
                                style={[
                                    styles.transactionSubtitle,
                                    subtitleColorStyle,
                                ]}
                            >
                                {subtitle}
                            </Text>
                        )}
                    </View>
                </View>

                <Text
                    style={[
                        styles.transactionValue,
                        valueColorStyle,
                    ]}
                >
                    {value}
                </Text>
            </View>
        );
    }

    return (
        <View
            style={[
                styles.card,
                styles[variant],
                backgroundStyle,
                style,
            ]}
        >
            {title && (
                <Text
                    style={[
                        styles.title,
                        styles[`${variant}Title`],
                        textAlignStyle,
                        titleColorStyle,
                    ]}
                >
                    {title}
                </Text>
            )}

            <Text
                style={[
                    styles.value,
                    styles[`${variant}Value`],
                    textAlignStyle,
                    valueColorStyle,
                ]}
            >
                {value}
            </Text>

            {subtitle && (
                <Text
                    style={[
                        styles.subtitle,
                        styles[`${variant}Subtitle`],
                        textAlignStyle,
                        subtitleColorStyle,
                    ]}
                >
                    {subtitle}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 24,
    },

    // ===== LARGE =====

    large: {
        borderRadius: 24,
        padding: 16,
        gap: 10,
        alignItems: 'flex-start',
    },

    largeTitle: {
        ...typography.body,
        color: colors.textInverse,
    },

    largeValue: {
        ...typography.h2,
        fontSize: 40,
        fontWeight: '700',
        color: colors.textInverse,
    },

    largeSubtitle: {
        ...typography.body,
        color: colors.textInverse,
    },

    // ===== MEDIUM =====

    medium: {
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        flex: 1,
    },

    mediumTitle: {
        ...typography.bodySemiBold,
        color: colors.textSecondary,
    },

    mediumValue: {
        ...typography.h2,
        fontSize: 28,
        fontWeight: '700',
        color: colors.textPrimary,
    },

    mediumSubtitle: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },

    // ===== SMALL =====

    small: {
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        gap: 8,
        flex: 1,
    },

    smallTitle: {
        ...typography.caption,
        color: colors.textSecondary,
    },

    smallValue: {
        ...typography.bodySemiBold,
        color: colors.textPrimary,
    },

    smallSubtitle: {
        ...typography.caption,
        color: colors.purpleAccent,
    },

    // ===== TRANSACTION =====

    transaction: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 8,
    },

    transactionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    transactionContent: {
        gap: 4,
    },

    transactionTitle: {
        ...typography.body,
        color: colors.textPrimary,
    },

    transactionSubtitle: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },

    transactionValue: {
        ...typography.bodySemiBold,
        color: colors.textPrimary,
    },

    // Base styles

    title: {},

    value: {},

    subtitle: {},
});

export default memo(StatsCard);
