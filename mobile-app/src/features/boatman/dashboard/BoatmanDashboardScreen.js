import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../../../shared/theme/theme';
import BoatmanHeader from './components/BoatmanHeader';
import RequestCard from './components/RequestCard';
import DemandMapCard from './components/DemandMapCard';

export default function BoatmanDashboardScreen() {
    const [isOnline, setIsOnline] = useState(true);
    
    // Mock incoming request
    const [request, setRequest] = useState({
        name: 'Aryan Rawat',
        passengers: 2,
        fare: 350,
        type: 'Grand Aarti Tour',
        pickup: 'Dashashwamedh Ghat',
        timeLeft: 15
    });

    // Timer logic for the mock request
    useEffect(() => {
        let timer;
        if (isOnline && request) {
            timer = setInterval(() => {
                setRequest(prev => {
                    if (!prev || prev.timeLeft <= 1) {
                        clearInterval(timer);
                        return null;
                    }
                    return { ...prev, timeLeft: prev.timeLeft - 1 };
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [isOnline, request]);

    return (
        <View style={styles.container}>
            <StatusBar style="dark" backgroundColor={COLORS.surface} />
            <BoatmanHeader isOnline={isOnline} onToggle={setIsOnline} />
            
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {isOnline && request ? (
                    <RequestCard 
                        request={request} 
                        onAccept={() => setRequest(null)} 
                        onDecline={() => setRequest(null)} 
                    />
                ) : null}
                
                <DemandMapCard isOnline={isOnline} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    scrollContent: { paddingBottom: 120, paddingTop: 24 }
});