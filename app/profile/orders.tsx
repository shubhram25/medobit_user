import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function OrdersScreen() {
    const [tab, setTab] = useState<'latest' | 'previous'>('latest');
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const insets = useSafeAreaInsets();

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: 24 }}>
                <ThemedText type="title">My Orders</ThemedText>
                <ThemedText style={{ color: subtle }}>Track and manage your orders</ThemedText>

                <View style={styles.tabs}>
                    <TabButton text={`Latest Orders (2)`} active={tab === 'latest'} onPress={() => setTab('latest')} />
                    <TabButton text={`Previous Orders (2)`} active={tab === 'previous'} onPress={() => setTab('previous')} />
                </View>

                {tab === 'latest' && (
                    <OrderDetail status="In Transit" />
                )}

                {tab === 'previous' && (
                    <OrderDetail status="Delivered" />
                )}
            </ScrollView>
        </ThemedView>
    );
}

function TabButton({ text, active, onPress }: { text: string; active?: boolean; onPress?: () => void }) {
    return (
        <Pressable onPress={onPress} style={[styles.tab, active && { backgroundColor: '#E5F2FF' }]}>
            <ThemedText style={[active && { color: '#2563EB', fontWeight: '700' }]}>{text}</ThemedText>
        </Pressable>
    );
}

function OrderDetail({ status }: { status: string }) {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    return (
        <View style={[styles.orderCard, { borderColor: '#BAE6FD' }]}>
            <ThemedText style={{ fontWeight: '700' }}>Order #ORD-2024-001</ThemedText>
            <ThemedText style={{ color: subtle, marginTop: 2 }}>15/01/2024</ThemedText>

            <View style={[styles.infoCard, { backgroundColor: card, borderColor: border }]}>
                <ThemedText style={{ fontWeight: '700' }}>Items (3)</ThemedText>
                <View style={styles.rowBetween}><ThemedText>Paracetamol 500mg x2</ThemedText><ThemedText>$25.00</ThemedText></View>
                <View style={styles.rowBetween}><ThemedText>Vitamin D3 1000IU x1</ThemedText><ThemedText>$22.00</ThemedText></View>
                <View style={styles.rowBetween}><ThemedText>Omega-3 Fish Oil x1</ThemedText><ThemedText>$20.50</ThemedText></View>
                <View style={[styles.rowBetween, { marginTop: 6 }]}><ThemedText style={{ fontWeight: '700' }}>Total</ThemedText><ThemedText style={{ fontWeight: '700' }}>$67.50</ThemedText></View>
            </View>

            <View style={[styles.infoCard, { backgroundColor: card, borderColor: border }]}>
                <ThemedText style={{ fontWeight: '700' }}>Pharmacy</ThemedText>
                <ThemedText>HealthPlus Pharmacy</ThemedText>
                <View style={styles.row}><Ionicons name="location-outline" size={14} color={subtle} /><ThemedText style={{ color: subtle, marginLeft: 6 }}>123 Health Street, Downtown</ThemedText></View>
                <View style={styles.row}><Ionicons name="call-outline" size={14} color={subtle} /><ThemedText style={{ color: subtle, marginLeft: 6 }}>+1-555-0101</ThemedText></View>
            </View>

            <ThemedText style={{ fontWeight: '700', marginTop: 6 }}>Order Status</ThemedText>
            <StatusStep label="Order Confirmed" time="10:30 AM" active />
            <StatusStep label="Preparing Order" time="11:15 AM" active />
            <StatusStep label="Out for Delivery" time="2:45 PM" />
            <StatusStep label="Delivered" time="Est. 3:30 PM" />

            <View style={[styles.infoCard, { backgroundColor: '#E8F0FE', borderColor: '#E8F0FE' }]}>
                <View style={styles.row}><Ionicons name="cube-outline" size={16} color="#2563EB" /><ThemedText style={{ marginLeft: 6, color: '#2563EB' }}>Estimated Delivery: Today, 3:30 PM</ThemedText></View>
            </View>

            <View style={styles.row}>
                <Pressable style={[styles.outlineBtn]}><ThemedText>Change Address</ThemedText></Pressable>
                <Pressable style={[styles.outlineBtn]}><ThemedText>Cancel Order</ThemedText></Pressable>
            </View>
        </View>
    );
}

function StatusStep({ label, time, active }: { label: string; time: string; active?: boolean }) {
    const subtle = useThemeColor({}, 'subtleText' as any);
    return (
        <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: active ? '#22C55E' : '#E5E7EB' }]} />
            <View>
                <ThemedText style={{ fontWeight: active ? '700' : '400' }}>{label}</ThemedText>
                <ThemedText style={{ color: subtle }}>{time}</ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    tabs: { flexDirection: 'row', gap: 10, marginTop: 12 },
    tab: { borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#E5E7EB' },
    orderCard: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 12 },
    infoCard: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 12 },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
    row: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
    statusRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
    statusDot: { width: 14, height: 14, borderRadius: 7 },
    outlineBtn: { borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginTop: 10, marginRight: 10 },
});


