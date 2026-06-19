import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';
import Button from '../Buttons/Button';
import StaticTag from '../tags/StaticTag';

const UserRequestCard = ({
    userName = 'User',
    category = 'Career & Finance',
    requestTime = 'Requested 45 sec ago',
    language = 'Hindi',
    isReturningUser = true,
    variant = 'compact', // compact | full
    onAccept,
    onDecline,
}) => {
    const isCompact = variant === 'compact';
    const showReturningUser = isReturningUser;

    return (
        <View style={styles.card}>
            {/* Header Section */}
            <View style={styles.header}>
                {/* User Information */}
                <View>
                    <Text style={styles.userName}>
                        {userName}
                    </Text>

                    <Text style={styles.category}>
                        {category}
                    </Text>
                </View>

                {/* Request Information */}
                <Text style={styles.requestTime}>
                    {requestTime}
                </Text>
            </View>

            {/* Footer Section */}
            <View style={styles.footer}>
                {/* Metadata Section */}
                <View style={styles.tagsRow}>
                    {/* Language Chip */}
                    <StaticTag variant='small' label={language} />

                    {/* Returning User Chip */}
                    {showReturningUser && (
                        <StaticTag label="Returning User" />
                    )}
                </View>

                {/* Action Section */}
                {isCompact ? (
                    /* Compact Variant */
                    <Button
                        title="Accept"
                        onPress={onAccept}
                        style={styles.acceptButton}
                    />
                ) : (
                    /* Full Variant */
                    <View style={styles.actionRow}>
                        <Button
                            title="Decline"
                            variant="ghost"
                            onPress={onDecline}
                            style={styles.declineButton}
                        />
                        <Button
                            title="Accept"
                            onPress={onAccept}
                            style={styles.acceptButton}
                        />
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        gap: 16,
        borderRadius: 34,
        padding: 24,
        backgroundColor: colors.neutral50,
    },


    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    userName: {
        ...typography.bodyLarge,
        color: colors.textPrimary,
    },

    category: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },

    requestTime: {
        ...typography.caption,
        color: colors.purpleAccent,
    },

    footer: {
        gap: 16,
    },

    tagsRow: {
        flexDirection: 'row',
        gap: 12,
    },

    actionRow: {
        flexDirection: 'row',
        gap: 12,
    },

    acceptButton: {
        flex: 1,
    },

    declineButton: {
        flex: 1,
    },
});

export default memo(UserRequestCard);
