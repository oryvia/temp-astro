import React, { memo } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
    ScrollView,
    StyleSheet,
} from 'react-native';
import {
    UserRound,
    Clock3,
    Leaf,
    Bell,
    Headphones,
    CalendarDays,
    ShieldCheck,
    LogOut,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackHeader from '../../components/ui/headers/BackHeader';
import SectionHeader from '../../components/ui/headers/SectionHeader';
import SettingsCard from '../../components/ui/cards/SettingsCard';
import ProfileSettingItem from '../../components/profile/ProfileSettingItem';

import { colors } from '../../theme/colors';

const UserIcon = (
    <UserRound
        size={24}
        color={colors.purpleAccent}
    />
);

const ClockIcon = (
    <Clock3
        size={24}
        color={colors.purpleAccent}
    />
);

const LeafIcon = (
    <Leaf
        size={24}
        color={colors.purpleAccent}
    />
);

const BellIcon = (
    <Bell
        size={24}
        color={colors.purpleAccent}
    />
);

const HeadphonesIcon = (
    <Headphones
        size={24}
        color={colors.purpleAccent}
    />
);

const CalendarIcon = (
    <CalendarDays
        size={24}
        color={colors.purpleAccent}
    />
);

const ShieldIcon = (
    <ShieldCheck
        size={24}
        color={colors.purpleAccent}
    />
);

const LogoutIcon = (
    <LogOut
        size={24}
        color={colors.error}
    />
);

const ManageAccountScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <BackHeader title="Manage Account" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                {/* Account */}
                <SectionHeader title="Account" />

                <SettingsCard>
                    <ProfileSettingItem
                        variant="navigation"
                        icon={UserIcon}
                        title="Personal Information"
                        subtitle="Name, Photo, Contact"
                        onPress={() =>
                            navigation.navigate(
                                'PersonalInformationScreen'
                            )
                        }
                    />

                    <ProfileSettingItem
                        variant="navigation"
                        icon={ClockIcon}
                        title="Availability"
                        subtitle="Active status, Working hours"
                        onPress={() =>
                            navigation.navigate(
                                'AvailabilityScreen'
                            )
                        }
                    />

                    <ProfileSettingItem
                        variant="navigation"
                        icon={LeafIcon}
                        title="Expertise & Languages"
                        subtitle="Skills and languages"
                        onPress={() =>
                            navigation.navigate(
                                'ExpertiseAndLanguagesScreen'
                            )
                        }
                    />

                    <ProfileSettingItem
                        variant="navigation"
                        icon={BellIcon}
                        title="Notifications"
                        subtitle="Manage alerts and notifications"
                        showDivider={false}
                        onPress={() =>
                            navigation.navigate(
                                'NotificationsScreen'
                            )
                        }
                    />
                </SettingsCard>

                {/* Support */}
                <SectionHeader title="Support" />

                <SettingsCard>
                    <ProfileSettingItem
                        variant="navigation"
                        icon={HeadphonesIcon}
                        title="Help & Support"
                        subtitle="Get help and support"
                    />

                    <ProfileSettingItem
                        variant="navigation"
                        icon={CalendarIcon}
                        title="Terms & Conditions"
                        subtitle="Read our terms"
                    />

                    <ProfileSettingItem
                        variant="navigation"
                        icon={ShieldIcon}
                        title="Privacy Policy"
                        subtitle="How we protect your data"
                        showDivider={false}
                    />
                </SettingsCard>

                {/* Session */}
                <SectionHeader title="Session" />

                <SettingsCard>
                    <ProfileSettingItem
                        variant="navigation"
                        icon={LogoutIcon}
                        title="Log out"
                        subtitle="Sign out from your account"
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
        backgroundColor: colors.surface,
        paddingBottom: 80,
    },

    content: {
        padding: 18,
        gap: 24,
    },
});

export default memo(ManageAccountScreen);
