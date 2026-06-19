import React, { memo } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { ChevronDown } from 'lucide-react-native';
import { typography } from '../../../theme/typography';
import { colors } from '../../../theme/colors';

const SectionHeader = ({
    title,
    variant = 'default',
    actionText = 'View All',
    onPress,
}) => {
    const isAction = variant === 'action';
    const isDropdown = variant === 'dropdown';

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {title}
            </Text>

            {(isAction || isDropdown) && (
                <TouchableOpacity
                    onPress={onPress}
                    style={
                        isDropdown
                            ? styles.dropdownContainer
                            : undefined
                    }>
                    <Text style={styles.actionText}>
                        {actionText}
                    </Text>

                    {isDropdown && (
                        <ChevronDown
                            size={16}
                            color={colors.purpleAccent}
                            strokeWidth={2}
                        />
                    )}
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    title: {
        ...typography.h2,
        color: colors.textPrimary,
    },

    actionText: {
        ...typography.bodySmall,
        color: colors.purpleAccent,
    },

    dropdownContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
});

export default memo(SectionHeader);
