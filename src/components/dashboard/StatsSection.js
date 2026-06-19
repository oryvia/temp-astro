import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import StatsCard from '../ui/cards/StatsCard';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

import { useHistoryStore } from '../../stores/historyStore';
import { useEarningsStore } from '../../stores/earningsStore';

const StatsSection = () => {
    const totalCalls = useHistoryStore(
        state => state.completedCalls
    );

    const talkTime = useHistoryStore(
        state => state.talkTime
    );

    const todayEarnings = useEarningsStore(
        state => state.todayEarnings
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>
                Today's Snapshot
            </Text>

            <View style={styles.row}>
                <StatsCard
                    variant="small"
                    title="Today's Calls"
                    value={totalCalls}
                    subtitle="Completed"
                    backgroundColor={colors.neutral100}
                />

                <StatsCard
                    variant="small"
                    title="Today's Earnings"
                    value={`₹${todayEarnings}`}
                    subtitle="Total"
                    backgroundColor={colors.neutral100}
                />

                <StatsCard
                    variant="small"
                    title="Talk Time"
                    value={talkTime}
                    subtitle="Total"
                    backgroundColor={colors.neutral100}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 18,
        gap: 20,
    },

    heading: {
        ...typography.h2,
        color: colors.textPrimary,
    },

    row: {
        flexDirection: 'row',
        gap: 12,
    },
});

export default memo(StatsSection);
