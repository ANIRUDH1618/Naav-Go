import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../../shared/context/AuthContext';
import { COLORS } from '../../../shared/theme/theme';

export default function PassengerProfile() {
    const { logout } = useContext(AuthContext);

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <MaterialIcons name="waves" size={24} color={COLORS.secondaryContainer} />
                    <Text style={styles.headerTitle}>Naav-Go</Text>
                </View>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                
                <View style={styles.profileSection}>
                    <View style={styles.avatarWrapper}>
                        <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.avatar} />
                        <View style={styles.verifiedBadge}>
                            <MaterialIcons name="verified" size={14} color={COLORS.white} />
                        </View>
                    </View>
                    <Text style={styles.greetingText}>Namaste, Aryan</Text>
                    <Text style={styles.subGreetingText}>May your journey through the sacred waters bring you peace and clarity.</Text>
                </View>

                <View style={styles.tripCard}>
                    <View style={styles.badgeRow}>
                        <Text style={styles.badgeText}>UPCOMING JOURNEY</Text>
                    </View>
                    <View style={styles.tripCardBottom}>
                        <View>
                            <Text style={styles.tripTitle}>Evening Aarti Cruise</Text>
                            <Text style={styles.tripSub}>Tomorrow • 17:45 • Dashashwamedh</Text>
                        </View>
                        <TouchableOpacity style={styles.viewPassBtn}>
                            <Text style={styles.viewPassText}>View Pass</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.menuSection}>
                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.menuLeft}>
                            <MaterialIcons name="account-circle" size={24} color={COLORS.onSurfaceVariant} />
                            <Text style={styles.menuText}>Personal Information</Text>
                        </View>
                        <MaterialIcons name="chevron-right" size={24} color={COLORS.onSurfaceVariant} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.menuLeft}>
                            <MaterialIcons name="notifications" size={24} color={COLORS.onSurfaceVariant} />
                            <Text style={styles.menuText}>Notification Preferences</Text>
                        </View>
                        <MaterialIcons name="chevron-right" size={24} color={COLORS.onSurfaceVariant} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.menuItem}>
                        <View style={styles.menuLeft}>
                            <MaterialIcons name="help" size={24} color={COLORS.onSurfaceVariant} />
                            <Text style={styles.menuText}>Help & Spiritual Guidance</Text>
                        </View>
                        <MaterialIcons name="chevron-right" size={24} color={COLORS.onSurfaceVariant} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                        <MaterialIcons name="logout" size={20} color={COLORS.error} />
                        <Text style={styles.logoutText}>LOG OUT</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: COLORS.surface },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: COLORS.surface },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    headerTitle: { color: COLORS.primary, fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
    
    container: { flex: 1, backgroundColor: COLORS.surface },
    scrollContent: { padding: 24, paddingBottom: 100 },
    
    profileSection: { alignItems: 'center', marginBottom: 40, marginTop: 10 },
    avatarWrapper: { position: 'relative', marginBottom: 20 },
    avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 4, borderColor: COLORS.secondaryContainer },
    verifiedBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: COLORS.secondaryDark, padding: 4, borderRadius: 12, borderWidth: 2, borderColor: COLORS.surface },
    greetingText: { fontSize: 28, fontWeight: '900', color: COLORS.primary, marginBottom: 8 },
    subGreetingText: { fontSize: 14, fontWeight: '500', color: COLORS.onSurfaceVariant, textAlign: 'center', paddingHorizontal: 20 },

    tripCard: { backgroundColor: COLORS.primaryContainer, borderRadius: 24, padding: 24, marginBottom: 40, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 20 },
    badgeRow: { backgroundColor: COLORS.secondaryContainer, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginBottom: 16 },
    badgeText: { color: COLORS.primaryContainer, fontSize: 10, fontWeight: '900', letterSpacing: 1 },
    tripCardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
    tripTitle: { fontSize: 20, fontWeight: '800', color: COLORS.white, marginBottom: 4 },
    tripSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '600' },
    viewPassBtn: { backgroundColor: COLORS.white, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
    viewPassText: { color: COLORS.primaryContainer, fontWeight: '800', fontSize: 12 },

    menuSection: { gap: 12 },
    menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: COLORS.surfaceContainerLow, padding: 16, borderRadius: 16 },
    menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    menuText: { fontSize: 14, fontWeight: '700', color: COLORS.onSurface },
    
    logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 8, marginTop: 10 },
    logoutText: { color: COLORS.error, fontSize: 12, fontWeight: '900', letterSpacing: 2 }
});