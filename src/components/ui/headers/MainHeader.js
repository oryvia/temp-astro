

import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Bell } from 'lucide-react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';
import LinearGradient from 'react-native-linear-gradient';

const BellIcon = React.memo(() => (
    <Bell
        size={22}
        color={colors.primary800}
        strokeWidth={2}
    />
));
const MainHeader = ({
    title = 'Dashboard',
    subtitle = 'Talk to verified spiritual experts',
    onNotificationPress,
    onProfilePress,
}) => {
    return (
        <LinearGradient
            colors={['#341539', '#5A2A5F']}
            style={styles.container}
        >

                {/* Content Section */}
                <View style={styles.contentSection}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>
                </View>

                {/* Actions Section */}
                <View style={styles.actionsSection}>
                    {/* Notification Button */}
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={onNotificationPress}
                        style={styles.notificationButton}>
                        <BellIcon />
                    </TouchableOpacity>

                    {/* Profile Avatar */}
                    {/* <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onProfilePress}
                    style={styles.avatar}
                    /> */}
                </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.primary800,
        flexDirection: 'row',
        paddingHorizontal: 24,
        paddingVertical: 24,
        gap: 2,
        borderBottomLeftRadius: 34,
        borderBottomRightRadius: 34,
    },

    contentSection: {
        flex: 1,
        gap: 4,
    },

    title: {
        ...typography.h1,
        color: colors.textInverse,
    },

    subtitle: {
        ...typography.bodySmall,
        color: colors.textInverse,
    },

    actionsSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },

    notificationButton: {
        width: 40,
        height: 40,
        borderRadius: 34,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },

    avatar: {
        width: 48,
        height: 48,
        borderRadius: 32,
        backgroundColor: colors.black,
    },
});

export default memo(MainHeader);
