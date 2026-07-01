import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../../../shared/theme/theme';

export default function RoleToggle({ role, setRole }) {
    return (
        <View style={styles.container}>
            <TouchableOpacity 
                style={[styles.button, role === 'passenger' && styles.activeButton]}
                onPress={() => setRole('passenger')}
            >
                <Text style={[styles.text, role === 'passenger' && styles.activeText]}>Passenger</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                style={[styles.button, role === 'boatman' && styles.activeButton]}
                onPress={() => setRole('boatman')}
            >
                <Text style={[styles.text, role === 'boatman' && styles.activeText]}>Partner (Boatman)</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: COLORS.surfaceContainerLow,
        borderRadius: SIZES.radiusFull,
        padding: 6,
        marginBottom: 32,
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        alignItems: 'center',
        borderRadius: SIZES.radiusFull,
    },
    activeButton: {
        backgroundColor: COLORS.surfaceContainerLowest,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2, // For Android shadow
    },
    text: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.onSurfaceVariant,
    },
    activeText: {
        color: COLORS.onSurface,
        fontWeight: '700',
    }
});