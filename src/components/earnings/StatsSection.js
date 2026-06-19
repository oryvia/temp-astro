import React, { memo } from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';
import StatsCard from '../ui/cards/StatsCard';
import CategoryFilter from '../ui/filters/CategoryFilter';
import FluidMotion from '../../components/animations/FluidMotion';
import { colors } from '../../theme/colors';
import { useEarningsStore } from '../../stores/earningsStore';

const categories = [
    'Today',
    'This Week',
    'This Month',
];

const StatsSection = () => {
    const selectedCategory =
        useEarningsStore(
            state =>
                state.selectedCategory
        );

    const setSelectedCategory =
        useEarningsStore(
            state =>
                state.setSelectedCategory
        );

    const monthEarnings =
        useEarningsStore(
            state =>
                state.monthEarnings
        );

    const totalCalls =
        useEarningsStore(
            state =>
                state.totalCalls
        );

    const talkTime =
        useEarningsStore(
            state => state.talkTime
        );

    return (
        <View style={styles.container}>
            <CategoryFilter
                categories={categories}
                selectedCategory={
                    selectedCategory
                }
                onSelect={
                    setSelectedCategory
                }
            />
            <View style={styles.statsContainer}>
                <FluidMotion
                    variant="bento-pop"
                    delay={0}>
                    <StatsCard
                        variant="large"
                        title="Total Earnings"
                        value={`₹${monthEarnings}`}
                        subtitle="This Month"
                        backgroundColor={
                            colors.gold
                        }
                    />
                </FluidMotion>

                <View style={styles.row}>
                    <FluidMotion
                        variant="bento-pop"
                        delay={60}>
                        <StatsCard
                            variant="medium"
                            subtitle="Today's Calls"
                            value={totalCalls}
                            textAlign="center"
                            backgroundColor={
                                colors.neutral100
                            }
                        />
                    </FluidMotion>
                    <FluidMotion
                        variant="bento-pop"
                        delay={120}>
                        <StatsCard
                            variant="medium"
                            subtitle="Talk Time"
                            value={talkTime}
                            textAlign="center"
                            backgroundColor={
                                colors.neutral100
                            }
                        />
                    </FluidMotion>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },

    statsContainer: {
        gap: 12,
    },

    row: {
        flexDirection: 'row',
        gap: 12,
    },
});

export default memo(
    StatsSection
);
