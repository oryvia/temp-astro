import React, { useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useProfileStore } from '../../stores/profileStore';
import MainHeader from '../../components/ui/headers/MainHeader';
import Button from '../../components/ui/Buttons/Button';
import Avatar from '../../components/profile/Avatar';
import StatsSection from '../../components/profile/StatsSection';
import ExpertiseSection from '../../components/profile/ExpertiseSection';
import LanguageSection from '../../components/profile/LanguagesSection';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const ProfileScreen = () => {
    const navigation = useNavigation();

    const name = useProfileStore(
        state => state.name
    );

    const image = useProfileStore(
        state => state.image
    );
    const handleManageAccountPress = useCallback(() => {
        navigation.navigate('ManageAccountScreen');
    }, [navigation]);

    const handleEditAvatar = useCallback(() => {
        console.log('Change profile picture');
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <MainHeader
                title="Profile"
                subtitle="Manage your account"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Profile */}
                <View style={styles.profileSection}>
                    <Avatar
                        size={160}
                        source={image}
                        onEdit={handleEditAvatar}
                    />

                    <Text style={styles.name}>
                        {name}
                    </Text>
                </View>

                {/* Stats */}
                <StatsSection />

                {/* Expertise */}
                <ExpertiseSection />

                {/* Languages */}
                <LanguageSection />
                <View style={styles.manageButton}>
                    <Button
                        variant="cta"
                        title="Manage Account"
                        onPress={handleManageAccountPress}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
        paddingBottom: 56,
    },

    scrollContent: {
        paddingBottom: 18,
    },

    profileSection: {
        alignItems: 'center',
        gap: 16,
    },

    name: {
        ...typography.h2,
        fontSize: 20,
        fontWeight: '700',
        color: colors.textPrimary,
    },

    manageButton: {
        padding: 18,
    },
});

export default React.memo(ProfileScreen);
