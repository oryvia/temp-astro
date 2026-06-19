import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';

import SectionHeader from '../ui/headers/SectionHeader';
import CallHistoryCard from '../ui/cards/CallHistoryCard';

import { useHistoryStore } from '../../stores/historyStore';

const renderItem = ({ item }) => {
    if (item.type === 'header') {
        return (
            <View style={styles.headerContainer}>
                <SectionHeader
                    title={item.title}
                    variant="default"
                />
            </View>
        );
    }

    return (
        <View style={styles.cardContainer}>
            <CallHistoryCard
                variant="full"
                title={item.title}
                userName={item.userName}
                category={item.category}
                language={item.language}
                isReturningUser={
                    item.userType ===
                    'returning'
                }
                time={item.time}
                duration={item.duration}
                statusVariant={
                    item.status ===
                        'completed'
                        ? 'duration'
                        : 'declined'
                }
            />
        </View>
    );
};

const HistoryListSection = () => {
    const historyData = useHistoryStore(
    state => state.historySections
);

    return (
        <FlashList
            data={historyData}
            renderItem={renderItem}
            keyExtractor={item => item.key}
            estimatedItemSize={160}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
                styles.contentContainer
            }
        />
    );
};

const styles = StyleSheet.create({
    contentContainer: {
        paddingBottom: 24,
    },

    headerContainer: {
        paddingHorizontal: 18,
        paddingTop: 24,
        paddingBottom: 20,
    },

    cardContainer: {
        paddingHorizontal: 18,
        marginBottom: 14,
    },
});

export default memo(
    HistoryListSection
);
