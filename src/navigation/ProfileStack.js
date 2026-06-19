import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ExpertiseAndLanguagesScreen from '../screens/Profile/ExpertiseAndLanguagesScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import ManageAccountScreen from '../screens/Profile/ManageAccountScreen';
import PersonalInformationScreen from '../screens/Profile/PersonalInformationScreen';
import AvailabilityScreen from '../screens/Profile/AvailabilityScreen';
import NotificationsScreen from '../screens/Profile/NotificationsScreen';

const Stack = createNativeStackNavigator();

const ProfileStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                freezeOnBlur: true,
                animation: 'slide_from_right',
            }}
        >
            <Stack.Screen
                name="ProfileScreen"
                component={ProfileScreen}
            />

            <Stack.Screen
                name="ManageAccountScreen"
                component={ManageAccountScreen}
            />

            <Stack.Screen
                name="PersonalInformationScreen"
                component={PersonalInformationScreen}
            />

            <Stack.Screen
                name="ExpertiseAndLanguagesScreen"
                component={ExpertiseAndLanguagesScreen}
            />

            <Stack.Screen
                name="AvailabilityScreen"
                component={AvailabilityScreen}
            />

            <Stack.Screen
                name="NotificationsScreen"
                component={NotificationsScreen}
            />
        </Stack.Navigator>
    );
};

export default ProfileStack;
