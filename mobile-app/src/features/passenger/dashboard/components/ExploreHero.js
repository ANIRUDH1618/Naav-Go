import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../../../shared/theme/theme';

export default function ExploreHero() {
    return (
        <View style={styles.container}>
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?q=80&w=800&auto=format&fit=crop' }}
                style={styles.heroWrapper}
                imageStyle={styles.imageStyle}
            >
                <View style={styles.overlay}>
                    <View style={styles.pillContainer}>
                        <Text style={styles.pillText}>🔥 Trending Ghats</Text>
                    </View>
                    <Text style={styles.title}>Book your vibrant{"\n"}river journey today.</Text>
                    <View style={styles.searchCard}>
                        <MaterialIcons name="location-on" size={24} color={COLORS.secondary} style={styles.searchIcon} />
                        <TextInput
                            placeholder="Where do you want to go?"
                            placeholderTextColor={COLORS.onSurfaceVariant}
                            style={styles.input}
                        />
                        <TouchableOpacity style={styles.searchBtn}>
                            <MaterialIcons name="search" size={24} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { paddingHorizontal: 24, marginTop: 32, marginBottom: 32 },
    heroWrapper: { width: '100%', height: 260, borderRadius: 32, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.25, shadowRadius: 24, elevation: 12 },
    imageStyle: { borderRadius: 32 },
    overlay: { flex: 1, backgroundColor: 'rgba(255, 94, 0, 0.2)', borderRadius: 32, padding: 24, justifyContent: 'space-between' },
    pillContainer: { backgroundColor: COLORS.white, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
    pillText: { color: COLORS.primary, fontWeight: '800', fontSize: 12 },
    title: { color: COLORS.white, fontSize: 28, fontWeight: '900', lineHeight: 36, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: {width: 0, height: 2}, textShadowRadius: 8, marginTop: 20 },
    searchCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 20, padding: 6, marginTop: 20 },
    searchIcon: { marginLeft: 12 },
    input: { flex: 1, marginLeft: 8, fontSize: 14, color: COLORS.onSurface, fontWeight: '700', height: 48 },
    searchBtn: { backgroundColor: COLORS.primary, height: 48, width: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' }
});