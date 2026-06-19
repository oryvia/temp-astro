import React, { memo } from 'react';
import {
    StyleSheet,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import MainHeader from '../../components/ui/headers/MainHeader';
import StatusCard from '../../components/ui/cards/StatusCard';
import StatsSection from '../../components/earnings/StatsSection';
import { FlashList } from '@shopify/flash-list';
import { CalendarDays } from 'lucide-react-native';
import StatsCard from '../../components/ui/cards/StatsCard';
import SectionHeader from '../../components/ui/headers/SectionHeader';
import { useEarningsStore } from '../../stores/earningsStore';
import { colors } from '../../theme/colors';
import FluidMotion from '../../components/animations/FluidMotion';

const CalendarIcon = (
    <CalendarDays
        size={24}
        color={colors.purpleAccent}
    />
);

const EarningsScreen = () => {
    const transactions = useEarningsStore(
        state => state.groupedTransactions
    );

    const data = [
        { id: 'status', type: 'status' },
        { id: 'stats', type: 'stats' },
        { id: 'header', type: 'header' },
        ...transactions.map(item => ({
            ...item,
            type: 'transaction',
        })),
    ];

    const renderItem = ({ item }) => {
        switch (item.type) {
            case 'status':
                return <StatusCard />;

            case 'stats':
                return <StatsSection />;


            case 'header':
                return (
                    <View style={styles.headerContainer}>
                        <SectionHeader
                            title="Earnings Breakdown"
                            actionText="All Transactions"
                            variant="action"
                        />
                    </View>
                );

            default:
                return (
                    <StatsCard
                        variant="transaction"
                        icon={CalendarIcon}
                        title={item.title}
                        subtitle={item.subtitle}
                        value={`₹${item.amount}`}
                    />
                );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <MainHeader
                title="Earnings"
                subtitle="Track your performance"
            />

            <FlashList
                data={data}
                renderItem={renderItem}
                estimatedItemSize={90}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={styles.separator} />
                )}
                contentContainerStyle={styles.content}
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
    paddingBottom: 32,
},

headerContainer: {
    paddingHorizontal: 18,
},

separator: {
    height: 16,
},
});

export default memo(EarningsScreen);
