import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../../../shared/theme/theme';

export default function RequestCard({ request, onAccept, onDecline }) {
    if (!request) return null;

    return (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <View style={styles.pulseIndicator}>
                    <MaterialIcons name="radar" size={16} color={COLORS.white} />
                    <Text style={styles.urgentTitle}>New Ride Request</Text>
                </View>
                <Text style={styles.timer}>{request.timeLeft}s</Text>
            </View>

            <View style={styles.profileRow}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop' }} style={styles.avatar} />
                <View style={styles.infoCol}>
                    <Text style={styles.name}>{request.name}</Text>
                    <Text style={styles.pax}>👥 {request.passengers} Passengers</Text>
                </View>
                <View style={styles.fareCol}>
                    <Text style={styles.fareLabel}>EST. FARE</Text>
                    <Text style={styles.fareValue}>₹{request.fare}</Text>
                </View>
            </View>

            <View style={styles.routeBox}>
                <View style={styles.routePoint}>
                    <MaterialIcons name="sailing" size={16} color={COLORS.primary} />
                    <Text style={styles.routeData}>{request.type}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.routePoint}>
                    <MaterialIcons name="location-on" size={16} color={COLORS.secondary} />
                    <Text style={styles.routeData}>{request.pickup}</Text>
                </View>
            </View>

            <View style={styles.actionRow}>
                <TouchableOpacity style={styles.declineBtn} onPress={onDecline}>
                    <Text style={styles.declineText}>Decline</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.acceptBtn} onPress={onAccept}>
                    <Text style={styles.acceptText}>Accept Ride</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: COLORS.surface, borderRadius: 32, padding: 20, borderWidth: 2, borderColor: COLORS.primary, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.2, shadowRadius: 24, elevation: 12, marginBottom: 32, marginHorizontal: 24 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    pulseIndicator: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, gap: 6 },
    urgentTitle: { fontSize: 12, fontWeight: '900', color: COLORS.white, textTransform: 'uppercase' },
    timer: { fontSize: 16, fontWeight: '900', color: COLORS.error },
    profileRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
    avatar: { width: 56, height: 56, borderRadius: 16 },
    infoCol: { flex: 1 },
    name: { fontSize: 20, fontWeight: '900', color: COLORS.onSurface },
    pax: { fontSize: 14, fontWeight: '700', color: COLORS.onSurfaceVariant },
    fareCol: { alignItems: 'flex-end' },
    fareLabel: { fontSize: 10, fontWeight: '900', color: COLORS.onSurfaceVariant, letterSpacing: 0.5 },
    fareValue: { fontSize: 28, fontWeight: '900', color: COLORS.primary },
    routeBox: { backgroundColor: COLORS.background, borderRadius: 20, padding: 16, marginBottom: 24, gap: 12 },
    routePoint: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    divider: { height: 1, backgroundColor: COLORS.surfaceContainerLow, marginLeft: 28 },
    routeData: { fontSize: 16, fontWeight: '800', color: COLORS.onSurface },
    actionRow: { flexDirection: 'row', gap: 12 },
    declineBtn: { flex: 1, paddingVertical: 18, borderRadius: 20, backgroundColor: COLORS.surfaceContainerLow, alignItems: 'center' },
    declineText: { fontSize: 16, fontWeight: '900', color: COLORS.onSurfaceVariant },
    acceptBtn: { flex: 2, paddingVertical: 18, borderRadius: 20, backgroundColor: COLORS.primary, alignItems: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
    acceptText: { fontSize: 16, fontWeight: '900', color: COLORS.white }
});