import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../../../shared/theme/theme';
import PassengerHeader from './components/PassengerHeader';
import ExploreHero from './components/ExploreHero';
import MapPreviewCard from './components/MapPreviewCard';
import RitualList from './components/RitualList';

export default function PassengerDashboardScreen() {
    return (
        <View style={styles.container}>
            <StatusBar style="dark" backgroundColor={COLORS.surface} />
            <PassengerHeader />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <ExploreHero />
                <MapPreviewCard />
                <RitualList />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background
    },
    scrollContent: {
        paddingBottom: 120
    },
});