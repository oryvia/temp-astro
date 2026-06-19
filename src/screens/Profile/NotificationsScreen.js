import React from 'react';
import {
    ScrollView,
    StyleSheet,
    View,
    Text,
} from 'react-native';
import {
    Bell,
    MessageSquareMore,
    AlarmClock,
    Send,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackHeader from '../../components/ui/headers/BackHeader';
import SettingsCard from '../../components/ui/cards/SettingsCard';
import ProfileSettingItem from '../../components/profile/ProfileSettingItem';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useNotificationStore } from '../../stores/notificationStore';

const NotificationsScreen = () => {
    const consultationRequests = useNotificationStore(
        state => state.consultationRequests
    );

    const messages = useNotificationStore(
        state => state.messages
    );

    const reminders = useNotificationStore(
        state => state.reminders
    );

    const promotions = useNotificationStore(
        state => state.promotions
    );

    const toggleConsultationRequests = useNotificationStore(
        state => state.toggleConsultationRequests
    );

    const toggleMessages = useNotificationStore(
        state => state.toggleMessages
    );

    const toggleReminders = useNotificationStore(
        state => state.toggleReminders
    );

    const togglePromotions = useNotificationStore(
        state => state.togglePromotions
    );

    return (
        <SafeAreaView style={styles.container}>
            <BackHeader title="Notifications" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                <SettingsCard>
                    <ProfileSettingItem
                        variant="toggle"
                        icon={
                            <Bell
                                size={32}
                                color={colors.primary800}
                            />
                        }
                        title="New Consultation Requests"
                        subtitle="Get notified for new requests"
                        switchValue={consultationRequests}
                        onToggle={toggleConsultationRequests}
                    />

                    <ProfileSettingItem
                        variant="toggle"
                        icon={
                            <MessageSquareMore
                                size={32}
                                color={colors.primary800}
                            />
                        }
                        title="Messages"
                        subtitle="Get notified for messages"
                        switchValue={messages}
                        onToggle={toggleMessages}
                    />

                    <ProfileSettingItem
                        variant="toggle"
                        icon={
                            <AlarmClock
                                size={32}
                                color={colors.primary800}
                            />
                        }
                        title="Reminders"
                        subtitle="Get reminders for schedule"
                        switchValue={reminders}
                        onToggle={toggleReminders}
                    />

                    <ProfileSettingItem
                        variant="toggle"
                        icon={
                            <Send
                                size={32}
                                color={colors.primary800}
                            />
                        }
                        title="Promotions"
                        subtitle="Updates and offers"
                        switchValue={promotions}
                        onToggle={togglePromotions}
                        showDivider={false}
                    />
                </SettingsCard>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    content: {
        paddingHorizontal: 18,
        paddingBottom: 32,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        paddingHorizontal: 20,
        paddingVertical: 24,
    },

    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    contentSection: {
        flex: 1,
        marginLeft: 16,
    },

    title: {
        ...typography.bodyLarge,
        color: colors.textPrimary,
    },

    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
        marginTop: 4,
    },

    divider: {
        height: 1,
        backgroundColor: colors.neutral200,
        marginLeft: 68,
    },
});

export default React.memo(
    NotificationsScreen
);
