import React, { memo, useState } from 'react';
import {
    ScrollView,
    StatusBar,
    View,
    StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MainHeader from '../../components/ui/headers/MainHeader';
import StatusCard from '../../components/ui/cards/StatusCard';
import RequestSection from '../../components/request/RequestSection';
import { colors } from '../../theme/colors';

const RequestsScreen = () => {
    const [active, setActive] = useState(true);
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar
                translucent={true}
                backgroundColor="transparent"
                barStyle="light-content"
            />
            <View style={[
                styles.headerContainer,
                { paddingTop: insets.top }
            ]}></View>

            <MainHeader
                title="Requests"
                subtitle="Incoming consultation requests"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.status}>
                    <StatusCard
                        value={active}
                        onValueChange={setActive}
                    />
                </View>
                <RequestSection />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
    },

    scrollContent: {
        padding: 18,
        gap: 20,
    },

    status: {
        paddingTop: 18,
    },

    headerContainer: {
        backgroundColor: colors.primary800,
    }
});

export default memo(RequestsScreen);
