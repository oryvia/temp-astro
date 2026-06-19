import React, { memo, useState } from 'react';
import { View, StyleSheet } from 'react-native';

import StatsCard from '../ui/cards/StatsCard';
import CategoryFilter from '../ui/filters/CategoryFilter';

import { colors } from '../../theme/colors';
import { useHistoryStore } from '../../stores/historyStore';
import { earningsMock } from '../../mock/earnings.mock';

const categories = [
    'Today',
    'This Week',
    'This Month',
];

const StatsSection = () => {
    const [selectedCategory, setSelectedCategory] =
        useState('Today');

const totalCalls = useHistoryStore(
    state => state.completedCalls
);

const talkTime = useHistoryStore(
    state => state.talkTime
);

    const todayEarnings = earningsMock.today;

    return (
        <View style={styles.container}>
            <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelect={setSelectedCategory}
            />

            <View style={styles.row}>
                <StatsCard
                    variant="small"
                    title="Today's Calls"
                    value={totalCalls}
                    subtitle="Completed"
                    textAlign="center"
                    backgroundColor={colors.neutral100}
                />

                <StatsCard
                    variant="small"
                    title="Talk Time"
                    value={talkTime}
                    subtitle="Total"
                    textAlign="center"
                    backgroundColor={colors.neutral100}
                />

                <StatsCard
                    variant="small"
                    title="Calls"
                    value={`₹${todayEarnings}`}
                    subtitle="Total"
                    textAlign="center"
                    backgroundColor={colors.neutral100}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 18,
        gap: 16,
    },

    row: {
        flexDirection: 'row',
        gap: 12,
    },
});

export default memo(StatsSection);
