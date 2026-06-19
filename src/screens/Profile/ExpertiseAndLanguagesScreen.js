import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    View,
    Pressable,
} from 'react-native';
import { CirclePlus } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddTagBottomSheet from '../../components/profile/AddTagBottomSheet';
import BackHeader from '../../components/ui/headers/BackHeader';
import SectionHeader from '../../components/ui/headers/SectionHeader';
import StaticTag from '../../components/ui/tags/StaticTag';

import { colors } from '../../theme/colors';
import { useProfileStore } from '../../stores/profileStore';

const ExpertiseAndLanguagesScreen = () => {
    const [showSheet, setShowSheet] = useState(false);
    const [sheetTitle, setSheetTitle] = useState('');

    const expertise = useProfileStore(
        state => state.expertise
    );

    const languages = useProfileStore(
        state => state.languages
    );

    const addExpertise = useProfileStore(
        state => state.addExpertise
    );

    const addLanguage = useProfileStore(
        state => state.addLanguage
    );

    return (
        <SafeAreaView style={styles.container}>
            <BackHeader title="Expertise & Languages" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                {/* Expertise */}
                <View style={styles.section}>
                    <SectionHeader title="Expertise" />

                    <View style={styles.card}>
                        <View style={styles.tagsContainer}>
                            {expertise.map(item => (
                                <StaticTag
                                    key={item}
                                    variant="large"
                                    label={item}
                                />
                            ))}

                            <Pressable
                                style={styles.addTag}
                                onPress={() => {
                                    setSheetTitle('Expertise');
                                    setShowSheet(true);
                                }}
                            >
                                <StaticTag
                                    variant="large"
                                    label="Add"
                                    backgroundColor="transparent"
                                    labelColor={
                                        colors.primary800
                                    }
                                />

                                <CirclePlus
                                    size={24}
                                    color={
                                        colors.primary800
                                    }
                                />
                            </Pressable>
                        </View>
                    </View>
                </View>

                {/* Languages */}
                <View style={styles.section}>
                    <SectionHeader title="Languages" />

                    <View style={styles.card}>
                        <View style={styles.tagsContainer}>
                            {languages.map(item => (
                                <StaticTag
                                    key={item}
                                    variant="large"
                                    label={item}
                                />
                            ))}

                            <Pressable
                                style={styles.addTag}
                                onPress={() => {
                                    setSheetTitle('Language');
                                    setShowSheet(true);
                                }}
                            >
                                <StaticTag
                                    variant="large"
                                    label="Add"
                                    backgroundColor="transparent"
                                    labelColor={colors.primary800}
                                />

                                <CirclePlus
                                    size={24}
                                    color={colors.primary800}
                                />
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <AddTagBottomSheet
                visible={showSheet}
                title={sheetTitle}
                placeholder={`Enter ${sheetTitle}`}
                onClose={() => setShowSheet(false)}
                onSave={value => {
                    if (sheetTitle === 'Expertise') {
                        addExpertise(value);
                    } else {
                        addLanguage(value);
                    }

                    setShowSheet(false);
                }}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingBottom: 56,
    },

    content: {
        paddingHorizontal: 18,
        gap: 32,
    },

    section: {
        gap: 16,
    },

    card: {
        backgroundColor: colors.surface,

        borderRadius: 32,

        padding: 20,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 14,
        },
        shadowOpacity: 0.15,
        shadowRadius: 18,

        elevation: 14,
    },

    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },

    addTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,

        paddingHorizontal: 16,
        paddingVertical: 8,

        borderRadius: 999,

        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: colors.primary800,
    },
});

export default React.memo(
    ExpertiseAndLanguagesScreen
);
