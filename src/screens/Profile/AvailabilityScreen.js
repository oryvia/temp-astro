import React from 'react';
import {
    ScrollView,
    StyleSheet,
    View,
    Text,
    Switch,
    Pressable,
} from 'react-native';
import { useAvailabilityStore } from '../../stores/availabilityStore';
import { ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TimePickerBottomSheet from '../../components/profile/TimePickerBottomSheet';
import ProfileSettingItem from '../../components/profile/ProfileSettingItem';
import BackHeader from '../../components/ui/headers/BackHeader';
import SectionHeader from '../../components/ui/headers/SectionHeader';
import SettingsCard from '../../components/ui/cards/SettingsCard';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const DAYS = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
];

const AvailabilityScreen = () => {
    const isAvailable = useAvailabilityStore(
        state => state.isAvailable
    );

    const toggleAvailability = useAvailabilityStore(
        state => state.toggleAvailability
    );

    const workingDays = useAvailabilityStore(
        state => state.workingDays
    );

    const toggleDay = useAvailabilityStore(
        state => state.toggleDay
    );

    const showTimeSheet = useAvailabilityStore(
        state => state.showTimeSheet
    );

    const selectedField = useAvailabilityStore(
        state => state.selectedField
    );

    const startTime = useAvailabilityStore(
        state => state.startTime
    );

    const endTime = useAvailabilityStore(
        state => state.endTime
    );

    const breakTime = useAvailabilityStore(
        state => state.breakTime
    );

    const openTimeSheet = useAvailabilityStore(
        state => state.openTimeSheet
    );

    const closeTimeSheet = useAvailabilityStore(
        state => state.closeTimeSheet
    );

    const setStartTime = useAvailabilityStore(
        state => state.setStartTime
    );

    const setEndTime = useAvailabilityStore(
        state => state.setEndTime
    );

    const setBreakTime = useAvailabilityStore(
        state => state.setBreakTime
    );

    return (
        <SafeAreaView style={styles.container}>
            <BackHeader title="Availability" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                {/* Availability Status */}
                <View style={styles.section}>
                    <SettingsCard>
                        <View style={styles.statusContainer}>
                            <View style={styles.statusContent}>
                                <Text style={styles.statusTitle}>
                                    Availability Status
                                </Text>

                                <Text
                                    style={
                                        styles.statusSubtitle
                                    }
                                >
                                    You are currently
                                    available to receive
                                    consultation requests
                                </Text>
                            </View>

                            <Switch
                                value={isAvailable}
                                onValueChange={toggleAvailability}
                                trackColor={{
                                    false:
                                        colors.neutral300,
                                    true: '#4C956C',
                                }}
                            />
                        </View>
                    </SettingsCard>
                </View>

                {/* Working Hours */}
                <View style={styles.section}>
                    <SectionHeader title="Working Hours" />

                    <SettingsCard>
                        <ProfileSettingItem
                            variant="value"
                            title="Start Time"
                            value={startTime}
                            onPress={() => {
                                openTimeSheet('Start Time');
                            }}
                        />

                        <ProfileSettingItem
                            variant="value"
                            title="End Time"
                            value={endTime}
                            onPress={() => {
                                openTimeSheet('End Time');
                            }}
                        />

                        <ProfileSettingItem
                            variant="value"
                            title="Break"
                            value={breakTime}
                            showDivider={false}
                            onPress={() => {
                                openTimeSheet('Break');
                            }}
                        />
                    </SettingsCard>
                </View>

                {/* Working Days */}
                <View style={styles.section}>
                    <SectionHeader title="Working Days" />

                    <SettingsCard>
                        <View style={styles.daysRow}>
                            {DAYS.map(day => {
                                const selected =
                                    workingDays.includes(
                                        day
                                    );

                                return (
                                    <Pressable
                                        key={day}
                                        onPress={() =>
                                            toggleDay(
                                                day
                                            )
                                        }
                                        style={[
                                            styles.dayChip,
                                            selected &&
                                            styles.selectedDay,
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.dayText,
                                            ]}
                                        >
                                            {day}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>
                    </SettingsCard>
                </View>
            </ScrollView>
            <TimePickerBottomSheet
                visible={showTimeSheet}
                title={selectedField}
                value={
                    selectedField === 'Start Time'
                        ? startTime
                        : selectedField === 'End Time'
                            ? endTime
                            : breakTime
                }
                onClose={closeTimeSheet}
                onSave={time => {
                    if (selectedField === 'Start Time') {
                        setStartTime(time);
                    } else if (selectedField === 'End Time') {
                        setEndTime(time);
                    } else {
                        setBreakTime(time);
                    }
                }}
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
        paddingHorizontal: 18,
        paddingBottom: 32,
        gap: 32,
    },

    section: {
        gap: 16,
    },

    statusContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 24,
    },

    statusContent: {
        flex: 1,
        marginRight: 20,
    },

    statusTitle: {
        ...typography.h3,
        color: colors.textPrimary,
        marginBottom: 8,
    },

    statusSubtitle: {
        ...typography.body,
        color: colors.textSecondary,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 24,
    },

    rowTitle: {
        ...typography.bodyLarge,
        color: colors.textPrimary,
    },

    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    value: {
        ...typography.body,
        color: colors.textSecondary,
    },

    divider: {
        height: 1,
        backgroundColor: colors.neutral200,
        marginHorizontal: 20,
    },

    daysRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
    },

    dayChip: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#A99B90',
        justifyContent: 'center',
        alignItems: 'center',
    },

    selectedDay: {
        backgroundColor: colors.primary800,
    },

    dayText: {
        ...typography.bodyLarge,
        color: colors.textInverse,
    },
});

export default React.memo(AvailabilityScreen);
