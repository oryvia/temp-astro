import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';

import { colors } from '../../../theme/colors';

const Toggle = ({
    value = false,
    onToggle,
    colorVariant = 'default',
}) => {
    const activeColor =
        colorVariant === 'primary'
            ? colors.primary700
            : colors.success;

    const inactiveColor =
        colorVariant === 'primary'
            ? colors.neutral500
            : colors.error;

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onToggle?.(!value)}
            style={[
                styles.container,
                {
                    backgroundColor: value
                        ? activeColor
                        : inactiveColor,
                },
            ]}>
            {/* Toggle Thumb */}
            <View
                style={[
                    styles.thumb,
                    value ? styles.thumbActive : styles.thumbInactive,
                ]}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    /* Toggle Track */
    container: {
        width: 40,
        height: 22,
        borderRadius: 20,
        padding: 1,
        justifyContent: 'center',
    },

    /* Toggle Thumb */
    thumb: {
        width: 20,
        height: 20,
        borderRadius: 999,
        backgroundColor: colors.neutral100,
    },

    thumbActive: {
        alignSelf: 'flex-end',
    },

    thumbInactive: {
        alignSelf: 'flex-start',
    },
});

export default Toggle;
