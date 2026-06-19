import React from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';
import { ChevronRight } from 'lucide-react-native';

import Toggle from '../ui/Buttons/Toggle';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const ProfileSettingItem = ({
    variant = 'navigation',
    icon,
    title,
    subtitle,
    value,
    switchValue = false,
    onToggle,
    onPress,
    showDivider = true,
}) => {
    const renderRightSection = () => {
        switch (variant) {
            case 'toggle':
                return (
                    <Toggle
                        value={switchValue}
                        onToggle={onToggle}
                        colorVariant="primary"
                    />
                );

            case 'value':
                return (
                    <View style={styles.valueContainer}>
                        <Text style={styles.value}>
                            {value}
                        </Text>

                        <ChevronRight
                            size={24}
                            color={colors.textSecondary}
                        />
                    </View>
                );

            case 'navigation':
            default:
                return (
                    <ChevronRight
                        size={24}
                        color={colors.textSecondary}
                    />
                );
        }
    };

    return (
        <>
            <Pressable
                style={styles.container}
                onPress={onPress}
                disabled={variant === 'toggle'}
            >
                <View style={styles.leftSection}>
                    {icon && (
                        <>
                            {icon}
                            <View
                                style={styles.content}
                            >
                                <Text
                                    style={
                                        styles.title
                                    }
                                >
                                    {title}
                                </Text>

                                {subtitle && (
                                    <Text
                                        style={
                                            styles.subtitle
                                        }
                                    >
                                        {subtitle}
                                    </Text>
                                )}
                            </View>
                        </>
                    )}
                    {!icon && (
                        <Text style={styles.title}>
                            {title}
                        </Text>
                    )}
                </View>
                {renderRightSection()}
            </Pressable>
            {showDivider && (
                <View style={styles.divider} />
            )}
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 24,
    },

    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    content: {
        flex: 1,
        marginLeft: 16,
    },

    title: {
        ...typography.bodyLarge,

        color: colors.textPrimary,
    },

    subtitle: {
        ...typography.body,

        color: colors.textSecondary,

        marginTop: 4,
    },

    valueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    value: {
        ...typography.body,
        color: colors.textSecondary,
    },

    divider: {
        height: 1,
        backgroundColor: colors.neutral200,
        marginLeft: 68,
    },
});

export default React.memo(ProfileSettingItem);
