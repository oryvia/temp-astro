import React, { memo } from 'react';
import {
    ScrollView,
    StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import MainHeader from '../../components/ui/headers/MainHeader';
import StatusCard from '../../components/ui/cards/StatusCard';
import StatsSection from '../../components/history/StatsSection';
import HistoryListSection from '../../components/history/HistoryListSection';

import { colors } from '../../theme/colors';

const HistoryScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <MainHeader
                title="History"
                subtitle="Past consultations"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <StatusCard />

                <StatsSection />

                <HistoryListSection />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingBottom: 56,
    },

    scrollContent: {
        paddingBottom: 32,
        gap: 20,
    },
});

export default memo(HistoryScreen);
