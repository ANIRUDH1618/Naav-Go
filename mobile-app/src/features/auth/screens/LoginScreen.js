import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../../shared/theme/theme';
import RoleToggle from '../components/RoleToggle';
import LoginForm from '../components/LoginForm';

export default function LoginScreen({ switchToRegister }) {
    const [role, setRole] = useState('passenger');

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    
                    <View style={styles.header}>
                        <Text style={styles.brandText}>NAAV-GO <Text style={styles.brandRole}>{role === 'boatman' ? 'Partner' : 'Passenger'}</Text></Text>
                        <TouchableOpacity style={styles.supportBtn}>
                            <MaterialIcons name="help-center" size={20} color={COLORS.secondary} />
                            <Text style={styles.supportText}>Support</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.titleSection}>
                        <Text style={styles.title}>{role === 'boatman' ? 'Partner' : 'Passenger'} Login</Text>
                        <Text style={styles.subtitle}>Choose your preferred way to start your session.</Text>
                    </View>

                    <RoleToggle role={role} setRole={setRole} />
                    <LoginForm role={role} />
                    
                    <View style={styles.footer}>
                        <Text style={styles.footerText}>New to Naav-Go?</Text>
                        <TouchableOpacity style={styles.ghostButton} onPress={switchToRegister}>
                            <Text style={styles.ghostButtonText}>Register as a {role === 'boatman' ? 'Partner' : 'Passenger'}</Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: COLORS.surface },
    container: { flex: 1 },
    scrollContent: { padding: SIZES.padding, paddingBottom: 40 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 40 },
    brandText: { fontSize: 20, fontWeight: '900', color: COLORS.primary, letterSpacing: 2 },
    brandRole: { color: COLORS.secondary, fontWeight: '700', letterSpacing: 0 },
    supportBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    supportText: { color: COLORS.secondary, fontWeight: '600', fontSize: 14 },
    titleSection: { marginBottom: 32 },
    title: { fontSize: 36, fontWeight: '800', color: COLORS.onSurface, marginBottom: 8 },
    subtitle: { fontSize: 16, color: COLORS.onSurfaceVariant, lineHeight: 24 },
    footer: { marginTop: 40, alignItems: 'center', borderTopWidth: 1, borderTopColor: COLORS.surfaceContainerLow, paddingTop: 32 },
    footerText: { fontSize: 14, color: COLORS.onSurfaceVariant, marginBottom: 16 },
    ghostButton: { width: '100%', paddingVertical: 16, borderRadius: SIZES.radiusFull, borderWidth: 1, borderColor: COLORS.outlineVariant, alignItems: 'center' },
    ghostButtonText: { color: COLORS.onSurface, fontWeight: '700', fontSize: 16 }
});