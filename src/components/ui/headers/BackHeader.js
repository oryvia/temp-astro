import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';

import Button from '../Buttons/Button';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

const ChevronLeftIcon = React.memo(() => (
    <ChevronLeft
        size={24}
        color={colors.textPrimary}
    />
));
const BackHeader = ({
    title,
    subtitle,
}) => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Button
                variant="icon"
                backgroundColor={colors.surface}
                onPress={navigation.goBack}
                icon={<ChevronLeftIcon />}
            />

            <View style={styles.content}>
                <Text style={styles.title}>
                    {title}
                </Text>

                {subtitle && (
                    <Text style={styles.subtitle}>
                        {subtitle}
                    </Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 18,
        paddingVertical: 16,
    },

    content: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },

    title: {
    ...typography.h2,
    fontSize: 20,
    color: colors.textPrimary,
    textAlign: 'center',
},

    subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
},
});

export default React.memo(BackHeader);
