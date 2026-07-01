import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../../../shared/theme/theme';

export default function BoatmanHeader({ isOnline, onToggle }) {
    const insets = useSafeAreaInsets();
    
    return (
        <View style={[styles.headerContainer, { paddingTop: insets.top + 16 }]}>
            <View>
                <Text style={styles.brandText}>Naav-Go <Text style={styles.partnerText}>Partner</Text></Text>
                <View style={styles.locationRow}>
                    <MaterialIcons name="my-location" size={14} color={COLORS.secondary} />
                    <Text style={styles.locationText}>Current: Dashashwamedh Ghat</Text>
                </View>
            </View>
            
            <View style={styles.toggleWrapper}>
                <Text style={[styles.statusText, { color: isOnline ? '#10b981' : COLORS.onSurfaceVariant }]}>
                    {isOnline ? 'ONLINE' : 'OFFLINE'}
                </Text>
                <Switch 
                    value={isOnline} 
                    onValueChange={onToggle}
                    trackColor={{ false: COLORS.surfaceContainerLow, true: '#10b981' }}
                    thumbColor={COLORS.white}
                    ios_backgroundColor={COLORS.surfaceContainerLow}
                />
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
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 10,
        zIndex: 10,
    },
    brandText: { fontSize: 28, fontWeight: '900', color: COLORS.onSurface, letterSpacing: -0.5 },
    partnerText: { color: COLORS.primary, fontWeight: '900' },
    locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
    locationText: { fontSize: 12, fontWeight: '700', color: COLORS.onSurfaceVariant },
    toggleWrapper: { alignItems: 'center' },
    statusText: { fontSize: 10, fontWeight: '900', marginBottom: 4, letterSpacing: 1 }
});