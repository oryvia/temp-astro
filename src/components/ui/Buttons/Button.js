import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';

import { typography } from '../../../theme/typography';
import { colors } from '../../../theme/colors';

const Button = ({
    title,
    icon,
    onPress,
    disabled = false,
    loading = false,
    variant = 'primary',
    backgroundColor,
    textColor,
    style,
    textStyle,
}) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.button,
                styles[`${variant}Button`],
                backgroundColor && {
                    backgroundColor,
                },
                disabled && styles.disabledButton,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={colors.white} />
            ) : variant === 'icon' ? (
                icon
            ) : (
                <Text
                    style={[
                        styles.buttonText,
                        styles[`${variant}ButtonText`],
                        textColor && {
                            color: textColor,
                        },
                        textStyle,
                    ]}
                >
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Base Styles
    button: {
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 999,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonText: {
        ...typography.body,
    },

    disabledButton: {
        opacity: 0.5,
    },

    // ===== PRIMARY =====

    primaryButton: {
        backgroundColor: colors.primary700,
    },

    primaryButtonText: {
        color: colors.textInverse,
    },

    // ===== CTA =====

    ctaButton: {
        backgroundColor: colors.primary700,
        paddingVertical: 14,
        paddingHorizontal: 20,
    },

    ctaButtonText: {
        color: colors.textInverse,
    },

    // ===== OUTLINE =====

    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.primary700,
        shadowOpacity: 0,
        elevation: 0,
    },

    outlineButtonText: {
        color: colors.primary700,
    },

    // ===== GHOST =====

    ghostButton: {
        backgroundColor: colors.neutral300,
        shadowOpacity: 0,
        elevation: 0,
    },

    ghostButtonText: {
        color: colors.textInverse,
    },

    // ===== SUCCESS =====

    successButton: {
        backgroundColor: colors.success,
    },

    successButtonText: {
        color: colors.textInverse,
    },

    // ===== DANGER =====

    dangerButton: {
        backgroundColor: colors.error,
    },

    dangerButtonText: {
        color: colors.textInverse,
    },

    // ===== LINK =====

    linkButton: {
        backgroundColor: 'transparent',
        shadowOpacity: 0,
        elevation: 0,
        paddingVertical: 0,
        paddingHorizontal: 0,
    },

    linkButtonText: {
        color: colors.primary800,
    },

    // ===== ICON =====

    iconButton: {
        width: 48,
        height: 48,
        borderRadius: 999,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },

    iconButtonText: {},
});

export default Button;
