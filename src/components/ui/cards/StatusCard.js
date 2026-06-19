import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';
import Toggle from '../Buttons/Toggle';
import FluidMotion from '../../animations/FluidMotion';

const StatusCard = ({
    value = true,
    onValueChange,
}) => {
    const isActive = value;

    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.card,
                    isActive
                        ? styles.activeCard
                        : styles.inactiveCard,
                ]}>
                {/* State Label */}
                <Text style={styles.title}>
                    {isActive ? 'Active' : 'Inactive'}
                </Text>

                {/* State Toggle */}
                <FluidMotion
                variant='toggle'
                delay={0}>
                <Toggle
                    value={isActive}
                    onToggle={onValueChange}
                    colorVariant="default"
                />
                </FluidMotion>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {

    },

    card: {
        borderRadius: 24,
        padding: 16,

        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    activeCard: {
        backgroundColor: colors.neutral200,
    },

    inactiveCard: {
        backgroundColor: colors.neutral300,
    },

    title: {
        ...typography.h2,
        color: colors.textPrimary,
    },
});

export default memo(StatusCard);
