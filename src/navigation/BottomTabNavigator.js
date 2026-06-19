import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AnimationPlayground from '../components/animations/AnimationPlayground';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import RequestsScreen from '../screens/Requests/RequestsScreen';
import HistoryScreen from '../screens/History/HistoryScreen';
import EarningsScreen from '../screens/Earnings/EarningsScreen';
import ProfileStack from './ProfileStack';
import LoginScreen from "../screens/Login/LoginScreen"

import {
    Home,
    MessageCircle,
    Clock3,
    BadgeIndianRupee,
    UserRound,
} from 'lucide-react-native';

import BottomTabBar from '../components/navigation/BottomTabBar';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                lazy: true,
                freezeOnBlur: true,
                detachInactiveScreens: true,
            }}
            tabBar={(props) => <BottomTabBar {...props} />}
        >
            <Tab.Screen
                name="Dashboard"
                component={LoginScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <Home
                            size={24}
                            color={
                                focused
                                    ? colors.background
                                    : colors.background
                            }
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Requests"
                component={RequestsScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <MessageCircle
                            size={24}
                            color={
                                focused
                                    ? colors.background
                                    : colors.background
                            }
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="History"
                component={HistoryScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <Clock3
                            size={24}
                            color={
                                focused
                                    ? colors.background
                                    : colors.background
                            }
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Earnings"
                component={EarningsScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <BadgeIndianRupee
                            size={24}
                            color={
                                focused
                                    ? colors.background
                                    : colors.background
                            }
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileStack}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <UserRound
                            size={24}
                            color={
                                focused
                                    ? colors.background
                                    : colors.background
                            }
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default BottomTabNavigator;
