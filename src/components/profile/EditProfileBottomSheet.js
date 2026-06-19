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

const EditProfileBottomSheet = ({
    visible,
    title,
    value = '',
    placeholder,
    keyboardType = 'default',
    multiline = false,
    onClose,
    onSave,
}) => {
    const [text, setText] = useState(value);

    useEffect(() => {
        if (visible) {
            setText(value);
        }
    }, [visible, value]);

    const handleSave = useCallback(() => {
        onSave(text);
    }, [onSave, text]);

    return (
        <BaseBottomSheet
            visible={visible}
            onClose={onClose}>
            <Text style={styles.title}>
                {title}
            </Text>

            <TextInput
                value={text}
                onChangeText={setText}
                placeholder={placeholder}
                keyboardType={keyboardType}
                multiline={multiline}
                autoCorrect={false}
                autoCapitalize="sentences"
                placeholderTextColor={
                    colors.textSecondary
                }
                style={[
                    styles.input,
                    multiline &&
                    styles.multilineInput,
                ]}
            />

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

    input: {
        ...typography.body,
        minHeight: 56,

        borderWidth: 1,
        borderColor: colors.neutral200,
        borderRadius: 20,

        paddingHorizontal: 16,

        color: colors.textPrimary,
    },

    multilineInput: {
        minHeight: 120,
        paddingTop: 16,
        textAlignVertical: 'top',
    },

    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
});

export default memo(
    EditProfileBottomSheet
);
