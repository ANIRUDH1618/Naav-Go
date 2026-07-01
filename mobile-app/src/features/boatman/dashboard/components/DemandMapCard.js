import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../../../shared/theme/theme';

export default function DemandMapCard({ isOnline }) {
    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>PASSENGER DEMAND</Text>
                <View style={styles.liveIndicator}>
                    <View style={[styles.dot, { backgroundColor: isOnline ? '#10b981' : COLORS.outlineVariant }]} />
                    <Text style={styles.liveText}>Live Radar</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.mapBox} activeOpacity={0.9}>
                <ImageBackground
                    source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop' }}
                    style={styles.mapBg}
                    imageStyle={styles.mapBgImage}
                >
                    {/* Heat Map Overlay Simulation */}
                    <View style={styles.heatZone}>
                        <View style={styles.heatCore} />
                        <Text style={styles.heatText}>High Demand Zone</Text>
                    </View>

                    <TouchableOpacity style={styles.openMapBtn}>
                        <MaterialIcons name="map" size={20} color={COLORS.white} />
                        <Text style={styles.openMapText}>Open Full Map</Text>
                    </TouchableOpacity>
                </ImageBackground>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { paddingHorizontal: 24, marginBottom: 32 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    sectionTitle: { fontSize: 14, fontWeight: '900', color: COLORS.onSurfaceVariant, letterSpacing: 1 },
    liveIndicator: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.surfaceContainerLow, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    liveText: { fontSize: 10, fontWeight: '800', color: COLORS.onSurface },
    mapBox: { height: 220, borderRadius: 32, shadowColor: COLORS.onSurface, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.15, shadowRadius: 24, elevation: 10 },
    mapBg: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
    mapBgImage: { borderRadius: 32 },
    heatZone: { alignItems: 'center', justifyContent: 'center', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255, 94, 0, 0.2)', borderWidth: 1, borderColor: 'rgba(255, 94, 0, 0.5)' },
    heatCore: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 10, elevation: 5, marginBottom: 8 },
    heatText: { color: COLORS.onSurface, backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, fontSize: 10, fontWeight: '800' },
    openMapBtn: { position: 'absolute', bottom: 16, right: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.onSurface, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 20, gap: 8 },
    openMapText: { color: COLORS.white, fontWeight: '800', fontSize: 14 }
});