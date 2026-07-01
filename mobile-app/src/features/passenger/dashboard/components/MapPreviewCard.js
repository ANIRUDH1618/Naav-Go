import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../../../shared/theme/theme';

export default function MapPreviewCard() {
    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>EXPLORE LIVE MAP</Text>
                <TouchableOpacity style={styles.actionPill}>
                    <Text style={styles.actionText}>Open Map</Text>
                    <MaterialIcons name="arrow-forward-ios" size={12} color={COLORS.secondary} />
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.mapBox} activeOpacity={0.8}>
                <ImageBackground
                    source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop' }}
                    style={styles.mapBg}
                    imageStyle={styles.mapBgImage}
                >
                    <View style={styles.mapOverlay}>
                        <View style={styles.radarRing}>
                            <View style={styles.pinContainer}>
                                <MaterialIcons name="sailing" size={32} color={COLORS.white} />
                            </View>
                        </View>
                        <Text style={styles.mapText}>42 Boats Nearby</Text>
                    </View>
                </ImageBackground>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { paddingHorizontal: 24, marginBottom: 40 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    sectionTitle: { fontSize: 16, fontWeight: '900', color: COLORS.onSurface, letterSpacing: 0.5 },
    actionPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surfaceContainerLow, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, gap: 4 },
    actionText: { fontSize: 12, fontWeight: '800', color: COLORS.secondary },
    mapBox: { height: 180, borderRadius: 32, shadowColor: COLORS.secondary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 10 },
    mapBg: { width: '100%', height: '100%' },
    mapBgImage: { borderRadius: 32 },
    mapOverlay: { flex: 1, backgroundColor: 'rgba(0, 132, 255, 0.4)', borderRadius: 32, justifyContent: 'center', alignItems: 'center' },
    radarRing: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
    pinContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 },
    mapText: { fontSize: 18, fontWeight: '900', color: COLORS.white, textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: {width: 0, height: 2}, textShadowRadius: 4 }
});