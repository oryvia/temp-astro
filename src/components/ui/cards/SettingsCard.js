import React, { memo } from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';

import { colors } from '../../../theme/colors';

const SettingsCard = ({ children }) => {
    return (
        <View style={styles.container}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.background,
        borderRadius: 24,
        padding: 8,
        gap: 2,
    },
});

export default memo(SettingsCard);
