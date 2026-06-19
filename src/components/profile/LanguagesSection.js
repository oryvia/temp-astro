import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import SectionHeader from '../ui/headers/SectionHeader';
import SmallTag from '../ui/tags/StaticTag';

import { colors } from '../../theme/colors';
import { useProfileStore } from '../../stores/profileStore';

const LanguageSection = () => {
    const languages = useProfileStore(
        state => state.languages
    );

    return (
        <View style={styles.container}>
            <SectionHeader
                title="Languages"
                variant="default"
            />

            <View style={styles.card}>
                <View style={styles.tagsContainer}>
                    {languages.map(language => (
                        <SmallTag
                            key={language}
                            label={language}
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

export default memo(LanguageSection);
