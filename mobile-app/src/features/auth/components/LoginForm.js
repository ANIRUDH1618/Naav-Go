import React, { useState, useContext } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { AuthContext } from '../../../shared/context/AuthContext';
import { COLORS, SIZES } from '../../../shared/theme/theme';

export default function LoginForm({ role }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        try {
            const SERVER_URL = 'http://192.168.137.1:5000/api/auth/login';
            const response = await fetch(SERVER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim().toLowerCase(), password, role }),
            });
            const data = await response.json();
            if (response.ok) {
                login(data.accessToken, data.refreshToken, data.role);
            } else {
                alert(data.message || 'Login failed');
            }
        } catch (error) {
            alert('Network error. Ensure server is running.');
        }
    };

    return (
        <View style={styles.form}>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>REGISTERED EMAIL</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter email address"
                    placeholderTextColor={COLORS.outlineVariant}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>PASSWORD</Text>
                <View style={styles.passwordWrapper}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="••••••••"
                        placeholderTextColor={COLORS.outlineVariant}
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <MaterialIcons 
                            name={showPassword ? "visibility" : "visibility-off"} 
                            size={22} 
                            color={COLORS.onSurfaceVariant} 
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.loginButtonText}>
                    {role === 'boatman' ? 'Go Online ⚡' : 'Sign In'}
                </Text>
            </TouchableOpacity>

            <View style={styles.utilityRow}>
                <Text style={styles.keepSignedIn}>Keep me signed in</Text>
                <TouchableOpacity>
                    <Text style={styles.forgotPassword}>Forgot Password?</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    form: { gap: 24 },
    inputContainer: { gap: 8 },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.secondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    input: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.onSurface,
        paddingBottom: 8,
        borderBottomWidth: 2,
        borderBottomColor: COLORS.outlineVariant,
    },
    passwordWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: COLORS.outlineVariant,
        paddingBottom: 8,
    },
    passwordInput: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.onSurface,
    },
    loginButton: {
        backgroundColor: COLORS.primary, 
        paddingVertical: 18,
        borderRadius: SIZES.radiusFull,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    loginButtonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    utilityRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    keepSignedIn: {
        color: COLORS.onSurfaceVariant,
        fontSize: 14,
        fontWeight: '500',
    },
    forgotPassword: {
        color: COLORS.secondary,
        fontSize: 14,
        fontWeight: '700',
    }
});