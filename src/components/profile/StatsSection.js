import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import { useProfileStore } from '../../stores/profileStore';
import StatsCard from '../ui/cards/StatsCard';
import { colors } from '../../theme/colors';

const StatsSection = () => {

    const consultations = useProfileStore(
    state => state.consultations
);

const experience = useProfileStore(
    state => state.experience
);

    return (
        <View style={styles.container}>
            <StatsCard
                variant="medium"
                value={consultations}
                subtitle="Consultations"
                subtitleColor={colors.textSecondary}
                textAlign="center"
                backgroundColor={colors.primary100}
            />

            <StatsCard
                variant="medium"
                value={experience}
                subtitle="Years Experience"
                subtitleColor={colors.textSecondary}
                textAlign="center"
                backgroundColor={colors.primary100}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 12,
        padding: 18,
    },
});

export default memo(StatsSection);
