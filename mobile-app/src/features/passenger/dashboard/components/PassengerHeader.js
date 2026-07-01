import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../../../shared/theme/theme';

export default function PassengerHeader() {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    return (
        <View style={[styles.headerContainer, { paddingTop: insets.top + 16 }]}>
            <Text style={styles.brandText}>Naav-Go</Text>
            
            <View style={styles.rightActions}>
                <TouchableOpacity style={styles.iconBtn}>
                    <MaterialIcons name="notifications-active" size={24} color={COLORS.primary} />
                    <View style={styles.badge} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop' }}
                        style={styles.avatar}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        paddingHorizontal: 24,
        paddingBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 10,
        zIndex: 10,
    },
    brandText: { fontSize: 28, fontWeight: '900', color: COLORS.primary, letterSpacing: -0.5 },
    rightActions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    iconBtn: { backgroundColor: COLORS.primaryContainer, padding: 10, borderRadius: 16, position: 'relative' },
    badge: { position: 'absolute', top: 8, right: 10, width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.error, borderWidth: 2, borderColor: COLORS.primaryContainer },
    avatar: { width: 48, height: 48, borderRadius: 18, borderWidth: 2, borderColor: COLORS.secondary }
});