import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../../shared/theme/theme';

export default function RegisterForm({ role, switchToLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleRegister = async () => {
        if (password !== confirmPassword) return alert("Passwords do not match!");
        try {
            const SERVER_URL = 'http://192.168.137.1:5000/api/auth/register';
            const response = await fetch(SERVER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim().toLowerCase(), password, role }),
            });
            const data = await response.json();
            if (response.ok) {
                alert('Registration Successful! Please log in.');
                switchToLogin();
            } else {
                alert(data.message || 'Registration failed');
            }
        } catch (error) {
            alert('Network error.');
        }
    };

    return (
        <View style={styles.form}>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>EMAIL ADDRESS</Text>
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
                <Text style={styles.label}>CREATE PASSWORD</Text>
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
                        <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={22} color={COLORS.onSurfaceVariant} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>CONFIRM PASSWORD</Text>
                <View style={styles.passwordWrapper}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="••••••••"
                        placeholderTextColor={COLORS.outlineVariant}
                        secureTextEntry={!showConfirm}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    />
                    <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                        <MaterialIcons name={showConfirm ? "visibility" : "visibility-off"} size={22} color={COLORS.onSurfaceVariant} />
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
                <Text style={styles.registerButtonText}>Create Account</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    form: { gap: 24 },
    inputContainer: { gap: 8 },
    label: { fontSize: 12, fontWeight: 'bold', color: COLORS.secondary, textTransform: 'uppercase', letterSpacing: 1 },
    input: { fontSize: 16, fontWeight: '600', color: COLORS.onSurface, paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: COLORS.outlineVariant },
    passwordWrapper: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 2, borderBottomColor: COLORS.outlineVariant, paddingBottom: 8 },
    passwordInput: { flex: 1, fontSize: 16, fontWeight: '600', color: COLORS.onSurface },
    registerButton: { 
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
    registerButtonText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },
});