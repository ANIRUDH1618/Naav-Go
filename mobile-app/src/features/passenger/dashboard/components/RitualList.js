import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../../../shared/theme/theme';

const RITUALS = [
    { id: 1, title: 'Grand Aarti', rating: '4.9', price: '₹450', image: 'https://images.unsplash.com/photo-1626025440237-7cb57edba499?q=80&w=500&auto=format&fit=crop' },
    { id: 2, title: 'Golden Sunrise', rating: '4.8', price: '₹600', image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=500&auto=format&fit=crop' },
    { id: 3, title: 'Mystic Evening', rating: '4.7', price: '₹350', image: 'https://images.unsplash.com/photo-1565354785692-8dbcbce1f609?q=80&w=500&auto=format&fit=crop' }
];

export default function RitualList() {
    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.sectionTitle}>POPULAR EXPERIENCES</Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {RITUALS.map((ritual) => (
                    <TouchableOpacity key={ritual.id} style={styles.card} activeOpacity={0.85}>
                        <ImageBackground source={{ uri: ritual.image }} style={styles.imageBox} imageStyle={styles.imageStyle}>
                            <View style={styles.ratingPill}>
                                <MaterialIcons name="star" size={14} color="#FFD700" />
                                <Text style={styles.ratingText}>{ritual.rating}</Text>
                            </View>
                        </ImageBackground>
                        <View style={styles.infoBox}>
                            <Text style={styles.cardTitle}>{ritual.title}</Text>
                            <View style={styles.priceRow}>
                                <Text style={styles.priceText}>{ritual.price}</Text>
                                <TouchableOpacity style={styles.bookBtn}>
                                    <Text style={styles.bookText}>Book</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginBottom: 40 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 20 },
    sectionTitle: { fontSize: 16, fontWeight: '900', color: COLORS.onSurface, letterSpacing: 0.5 },
    scrollContent: { paddingHorizontal: 20 },
    card: { width: 240, marginLeft: 4, marginRight: 20, backgroundColor: COLORS.surface, borderRadius: 28, shadowColor: COLORS.onSurfaceVariant, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.1, shadowRadius: 24, elevation: 8 },
    imageBox: { height: 160, width: '100%', justifyContent: 'flex-start', alignItems: 'flex-end', padding: 16 },
    imageStyle: { borderTopLeftRadius: 28, borderTopRightRadius: 28 },
    ratingPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, gap: 4 },
    ratingText: { color: COLORS.onSurface, fontWeight: '900', fontSize: 12 },
    infoBox: { padding: 20 },
    cardTitle: { fontSize: 18, fontWeight: '900', color: COLORS.onSurface, marginBottom: 12 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    priceText: { fontSize: 20, fontWeight: '900', color: COLORS.primary },
    bookBtn: { backgroundColor: COLORS.secondary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
    bookText: { color: COLORS.white, fontWeight: '800', fontSize: 14 }
});