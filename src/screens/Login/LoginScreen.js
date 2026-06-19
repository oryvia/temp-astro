import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

import Button from '../../components/ui/Buttons/Button';
import { ScrollView } from 'react-native-gesture-handler';

const LoginScreen = () => {
    const navigation = useNavigation();

    const [employeeId, setEmployeeId] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!employeeId.trim() || !password.trim()) {
            setError('Enter username and password');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch(
    'https://astro-nine-beige.vercel.app/api/auth/callback/pandit-credentials',
    {
        method: 'POST',
        headers: {
            'Content-Type':
                'application/x-www-form-urlencoded',
            Accept: 'application/json',
        },
        body:
            `username=${encodeURIComponent(
                employeeId.trim()
            )}&password=${encodeURIComponent(
                password.trim()
            )}`,
    }
);

            if (!response.ok) {
                setError(
                    'Invalid username or password'
                );
                return;
            }

            navigation.replace('Dashboard');
        } catch (err) {
            console.log(err);

            setError(
                'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.content}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : undefined
                }>
                <View style={styles.header}>
                    <Text style={styles.title}>
                        Login
                    </Text>

                    <Text style={styles.subtitle}>
                        Connect with users
                    </Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>
                            Employee Id
                        </Text>

                        <TextInput
                            value={employeeId}
                            onChangeText={text => {
                                setError('');
                                setEmployeeId(text);
                            }}
                            placeholder="Enter your employee id"
                            placeholderTextColor="#8A7C88"
                            autoCapitalize="none"
                            style={styles.input}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>
                            Password
                        </Text>

                        <TextInput
                            value={password}
                            onChangeText={text => {
                                setError('');
                                setPassword(text);
                            }}
                            placeholder="Enter your password"
                            placeholderTextColor="#8A7C88"
                            secureTextEntry
                            style={styles.input}
                        />

                        {error ? (
                            <Text
                                style={
                                    styles.errorText
                                }>
                                {error}
                            </Text>
                        ) : null}
                    </View>
                </View>

                <View style={styles.buttonContainer}>
                    <Button
                        title={
                            loading
                                ? 'Signing in...'
                                : 'Login'
                        }
                        variant="CTA"
                        onPress={handleLogin}
                    />
                </View>
            </KeyboardAvoidingView>
        </ScrollView>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5EBE4',
    },

    content: {
        flex: 1,
        paddingHorizontal: 32,
        paddingTop: 24,
        paddingBottom: 40,
    },

    header: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        fontSize: 64,
        fontWeight: '700',
        color: '#1E1321',
        letterSpacing: -1,
    },

    subtitle: {
        marginTop: 8,
        fontSize: 18,
        color: '#1E1321',
    },

    form: {
        gap: 28,
    },

    inputGroup: {
        gap: 14,
    },

    label: {
        fontSize: 20,
        fontWeight: '500',
        color: '#1E1321',
        marginLeft: 16,
    },

    input: {
        height: 84,

        backgroundColor: '#F0E1D7',

        borderWidth: 1,
        borderColor: '#E7D2C4',

        borderRadius: 42,

        paddingHorizontal: 38,

        fontSize: 18,
        color: '#1E1321',
    },

    errorText: {
        color: '#DC2626',
        fontSize: 14,
        marginLeft: 16,
    },

    buttonContainer: {
        marginTop: 40,
    },
});
