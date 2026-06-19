import React, {
    useState,
} from 'react';
import {
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import {
    UserRound,
    Mail,
    Phone,
    CalendarCheck,
    Info,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackHeader from '../../components/ui/headers/BackHeader';
import Avatar from '../../components/profile/Avatar';
import SettingsCard from '../../components/ui/cards/SettingsCard';
import ProfileSettingItem from '../../components/profile/ProfileSettingItem';

import EditProfileBottomSheet from '../../components/profile/EditProfileBottomSheet';

import { colors } from '../../theme/colors';
import { useProfileStore } from '../../stores/profileStore';

const PersonalInformationScreen = () => {
    const [visible, setVisible] = useState(false);
    const [selectedTitle, setSelectedTitle] = useState('');
    const [selectedValue, setSelectedValue] = useState('');

    const name = useProfileStore(state => state.name);
    const email = useProfileStore(state => state.email);
    const phone = useProfileStore(state => state.phone);
    const dateOfBirth = useProfileStore(state => state.dateOfBirth);
    const about = useProfileStore(state => state.about);

    const updateName = useProfileStore(state => state.updateName);
    const updateEmail = useProfileStore(state => state.updateEmail);
    const updatePhone = useProfileStore(state => state.updatePhone);
    const updateDateOfBirth = useProfileStore(state => state.updateDateOfBirth);
    const updateAbout = useProfileStore(state => state.updateAbout);

    return (
        <SafeAreaView style={styles.container}>
            <BackHeader
                title="Personal Information"
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                <Avatar
                    size={160}
                    source={null}
                    onEdit={() => { }}
                />

                <View style={styles.section}>
                    <SettingsCard>
                        <ProfileSettingItem
                            icon={
                                <UserRound
                                    size={24}
                                    color={colors.purpleAccent}
                                />
                            }
                            title="Full Name"
                            variant="navigation"
                            subtitle={name}
                            onPress={() => {
                                setSelectedTitle('Full Name');
                                setSelectedValue(name);
                                setVisible(true);
                            }}
                        />

                        <ProfileSettingItem
                            icon={
                                <Mail
                                    size={24}
                                    color={colors.purpleAccent}
                                />
                            }
                            title="Email"
                            variant="navigation"
                            subtitle={email}
                            onPress={() => {
                                setSelectedTitle('Email');
                                setSelectedValue(email);
                                setVisible(true);
                            }}
                        />

                        <ProfileSettingItem
                            icon={
                                <Phone
                                    size={24}
                                    color={colors.purpleAccent}
                                />
                            }
                            title="Mobile Number"
                            variant="navigation"
                            subtitle={phone}
                            onPress={() => {
                                setSelectedTitle('Mobile Number');
                                setSelectedValue(phone);
                                setVisible(true);
                            }}
                        />

                        <ProfileSettingItem
                            icon={
                                <CalendarCheck
                                    size={24}
                                    color={colors.purpleAccent}
                                />
                            }
                            title="Date of Birth"
                            variant="navigation"
                            subtitle={dateOfBirth}
                            onPress={() => {
                                setSelectedTitle('Date of Birth');
                                setSelectedValue(dateOfBirth);
                                setVisible(true);
                            }}
                        />

                        <ProfileSettingItem
                            icon={
                                <Info
                                    size={24}
                                    color={colors.purpleAccent}
                                />
                            }
                            title="About"
                            variant="navigation"
                            subtitle={about}
                            showDivider={false}
                            onPress={() => {
                                setSelectedTitle('About');
                                setSelectedValue(about);
                                setVisible(true);
                            }}
                        />
                    </SettingsCard>
                </View>
            </ScrollView>
            <EditProfileBottomSheet
                visible={visible}
                title={selectedTitle}
                value={selectedValue}
                placeholder={`Enter ${selectedTitle}`}
                multiline={selectedTitle === 'About'}
                onClose={() => setVisible(false)}
                onSave={value => {
                    switch (selectedTitle) {
                        case 'Full Name':
                            updateName(value);
                            break;
                        case 'Email':
                            updateEmail(value);
                            break;
                        case 'Mobile Number':
                            updatePhone(value);
                            break;
                        case 'Date of Birth':
                            updateDateOfBirth(value);
                            break;
                        case 'About':
                            updateAbout(value);
                            break;
                    }

                    setVisible(false);
                }}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
        paddingBottom: 104,
    },

    content: {
        paddingHorizontal: 18,
        gap: 24,
    },

    section: {
        gap: 16,
    },
});

export default React.memo(
    PersonalInformationScreen
);
