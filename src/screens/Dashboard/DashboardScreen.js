import React, { memo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

import { colors } from '../../theme/colors';

import MainHeader from '../../components/ui/headers/MainHeader';
import RequestSection from '../../components/dashboard/RequestSection';
import HistorySection from '../../components/dashboard/HistorySection';
import StatusCard from '../../components/ui/cards/StatusCard';
import StatsSection from '../../components/dashboard/StatsSection';


const DashboardScreen = () => {
    const [active, setActive] = useState(true);

    return (
        // 2. Wrap the contents inside your structural SafeAreaView
            <SafeAreaView style={styles.container}>
                <View style={styles.headerContainer}>
                    <MainHeader
                        title="Dashboard"
                        subtitle="Talk to verified spiritual experts"
                        />
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <StatusCard
                        title="Active"
                        value={active}
                        onValueChange={setActive}
                    />

                    <RequestSection />

                    <StatsSection />

                    <HistorySection />
                </ScrollView>
            </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingBottom: 90,
    },
});

export default memo(DashboardScreen);
