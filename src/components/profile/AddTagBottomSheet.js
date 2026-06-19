import React, {
    memo,
    useCallback,
    useEffect,
    useState,
} from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
} from 'react-native';

import BaseBottomSheet from '../ui/bottom-sheet/BaseBottomSheet';
import Button from '../ui/Buttons/Button';

import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const AddTagBottomSheet = ({
    visible,
    title,
    placeholder,
    onClose,
    onSave,
}) => {
    const [value, setValue] = useState('');

    useEffect(() => {
        if (visible) {
            setValue('');
        }
    }, [visible]);

    const handleAdd = useCallback(() => {
        const trimmedValue =
            value.trim();

        if (!trimmedValue) {
            return;
        }

        onSave(trimmedValue);
        setValue('');
    }, [value, onSave]);

    return (
        <BaseBottomSheet
            visible={visible}
            onClose={onClose}>
            <Text style={styles.title}>
                Add {title}
            </Text>

            <TextInput
                value={value}
                onChangeText={setValue}
                placeholder={placeholder}
                autoCorrect={false}
                autoCapitalize="words"
                returnKeyType="done"
                placeholderTextColor={
                    colors.textSecondary
                }
                style={styles.input}
            />

            <View style={styles.actions}>
                <Button
                    variant="ghost"
                    title="Cancel"
                    onPress={onClose}
                />

                <Button
                    variant="primary"
                    title="Add"
                    onPress={handleAdd}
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

    input: {
        ...typography.body,

        height: 56,

        borderWidth: 1,
        borderColor: colors.neutral200,

        borderRadius: 20,

        paddingHorizontal: 16,

        color: colors.textPrimary,
    },

    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
});

export default memo(
    AddTagBottomSheet
);
