import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import SectionHeader from '../ui/headers/SectionHeader';
import StaticTag from '../ui/tags/StaticTag';

import { colors } from '../../theme/colors';
import { useProfileStore } from '../../stores/profileStore';

const ExpertiseSection = () => {
    const expertise = useProfileStore(
        state => state.expertise
    );

    return (
        <View style={styles.container}>
            <SectionHeader
                title="Expertise"
                variant="default"
            />

            <View style={styles.card}>
                <View style={styles.tagsContainer}>
                    {expertise.map(item => (
                        <StaticTag
                            key={item}
                            label={item}
                            variant="large"
                        />
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 18,
        gap: 16,
    },

    card: {
        backgroundColor: colors.background,
        borderRadius: 24,
        padding: 16,
    },

    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 14,
    },
});

export default memo(ExpertiseSection);
