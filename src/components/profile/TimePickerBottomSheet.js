import React, {
    memo,
    useCallback,
    useEffect,
    useState,
} from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';

import BaseBottomSheet from '../ui/bottom-sheet/BaseBottomSheet';
import Button from '../ui/Buttons/Button';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const TIMES = [
    '06:00 AM',
    '07:00 AM',
    '08:00 AM',
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM',
    '09:00 PM',
];

const TimePickerBottomSheet = ({
    visible,
    title,
    value,
    onClose,
    onSave,
}) => {
    const [selectedTime, setSelectedTime] =
        useState(value);

    useEffect(() => {
        if (visible) {
            setSelectedTime(value);
        }
    }, [visible, value]);

    const handleSave = useCallback(() => {
        onSave(selectedTime);
    }, [selectedTime, onSave]);

    return (
        <BaseBottomSheet
            visible={visible}
            onClose={onClose}>
            <Text style={styles.title}>
                {title}
            </Text>

            <View style={styles.timesContainer}>
                {TIMES.map(time => (
                    <Pressable
                        key={time}
                        android_ripple={{
                            color: colors.primary200,
                        }}
                        style={[
                            styles.timeChip,
                            selectedTime === time &&
                            styles.selectedChip,
                        ]}
                        onPress={() =>
                            setSelectedTime(time)
                        }>
                        <Text
                            style={[
                                styles.timeText,
                                selectedTime ===
                                time &&
                                styles.selectedText,
                            ]}>
                            {time}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <View style={styles.actions}>
                <Button
                    variant="ghost"
                    title="Cancel"
                    onPress={onClose}
                />

                <Button
                    variant="primary"
                    title="Save"
                    onPress={handleSave}
                />
            </View>
        </BaseBottomSheet>
    );
};

const styles = StyleSheet.create({
    title: {
        ...typography.h3,
        color: colors.textPrimary,
        textAlign: 'center',
    },

    timesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },

    timeChip: {
    minWidth: 90,

    paddingHorizontal: 16,
    paddingVertical: 12,

    alignItems: 'center',

    borderRadius: 999,

    backgroundColor:
        colors.primary100,
},

    selectedChip: {
        backgroundColor:
            colors.primary800,
    },

    timeText: {
        ...typography.body,
        color: colors.primary800,
    },

    selectedText: {
        color: colors.textInverse,
    },

    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
});

export default memo(
    TimePickerBottomSheet
);
