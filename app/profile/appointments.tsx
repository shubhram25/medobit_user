import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function AppointmentsScreen() {
    const [tab, setTab] = useState<'upcoming' | 'previous'>('upcoming');
    const subtle = useThemeColor({}, 'subtleText' as any);
    const insets = useSafeAreaInsets();

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: 24 }}>
                <ThemedText type="title">My Appointments</ThemedText>
                <ThemedText style={{ color: subtle }}>Manage your doctor appointments</ThemedText>

                <View style={styles.tabs}>
                    <TabButton text={`Upcoming (2)`} active={tab === 'upcoming'} onPress={() => setTab('upcoming')} />
                    <TabButton text={`Previous (2)`} active={tab === 'previous'} onPress={() => setTab('previous')} />
                </View>

                <AppointmentCard name="Dr. Sarah Wilson" specialty="General Medicine" fee="$50" date="16/01/2024 at 2:30 PM" clinic="City Medical Center" address="123 Health Street, Downtown" phone="+1-555-0101" queue={{ yours: 15, current: 12, wait: '15-20 minutes', ahead: 3 }} />
                <AppointmentCard name="Dr. Michael Chen" specialty="Pediatrics" fee="$60" date="18/01/2024 at 10:30 AM" clinic="Children's Health Clinic" address="456 Care Avenue, Midtown" phone="+1-555-0102" queue={{ yours: 8, current: 3, wait: '30-40 minutes', ahead: 5 }} />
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

function AppointmentCard({ name, specialty, fee, date, clinic, address, phone, queue }: { name: string; specialty: string; fee: string; date: string; clinic: string; address: string; phone: string; queue: { yours: number; current: number; wait: string; ahead: number } }) {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    return (
        <View style={[styles.appCard, { backgroundColor: card, borderColor: border }]}>
            <View style={styles.rowBetween}>
                <View style={styles.row}><View style={[styles.docAvatar, { backgroundColor: '#E5F4EE' }]} /><View style={{ marginLeft: 10 }}><ThemedText style={{ fontWeight: '700' }}>{name}</ThemedText><ThemedText style={{ color: '#059669' }}>{specialty}</ThemedText></View></View>
                <ThemedText style={{ fontWeight: '700' }}>{fee}</ThemedText>
            </View>
            <View style={styles.row}><ThemedText style={{ color: subtle }}>{date}</ThemedText></View>
            <View style={[styles.infoCard, { backgroundColor: '#F4F6FA' }]}>
                <View style={styles.row}><ThemedText style={{ fontWeight: '600' }}>{clinic}</ThemedText></View>
                <View style={styles.row}><Ionicons name="location-outline" size={14} color={subtle} /><ThemedText style={{ color: subtle, marginLeft: 6 }}>{address}</ThemedText></View>
                <View style={styles.row}><Ionicons name="call-outline" size={14} color={subtle} /><ThemedText style={{ color: subtle, marginLeft: 6 }}>{phone}</ThemedText></View>
            </View>
            <View style={[styles.queueCard]}>
                <ThemedText style={{ fontWeight: '700' }}>Queue Status</ThemedText>
                <View style={styles.queueRow}>
                    <KPIBlock label="Your Token" value={String(queue.yours)} />
                    <KPIBlock label="Current Token" value={String(queue.current)} />
                    <KPIBlock label="Est. Wait Time" value={queue.wait} />
                </View>
                <View style={styles.row}><Ionicons name="information-circle-outline" size={16} color="#2563EB" /><ThemedText style={{ color: '#2563EB', marginLeft: 6 }}>{queue.ahead} patients ahead of you</ThemedText></View>
            </View>
            <View style={[styles.row, { marginTop: 10 }]}>
                <Pressable style={[styles.outlineBtn]}><ThemedText>Change Slot</ThemedText></Pressable>
                <Pressable style={[styles.outlineBtn]}><ThemedText>Cancel</ThemedText></Pressable>
                <Pressable style={[styles.primaryBtn]}><ThemedText style={{ color: '#fff' }}>Call Chamber</ThemedText></Pressable>
            </View>
        </View>
    );
}

function KPIBlock({ label, value }: { label: string; value: string }) {
    const subtle = useThemeColor({}, 'subtleText' as any);
    return (
        <View style={styles.kpiBlock}>
            <ThemedText type="title">{value}</ThemedText>
            <ThemedText style={{ color: subtle, textAlign: 'center' }}>{label}</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    tabs: { flexDirection: 'row', gap: 10, marginTop: 12 },
    tab: { borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#E5E7EB' },
    appCard: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 12 },
    row: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
    rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    infoCard: { marginTop: 8, borderRadius: 10, padding: 10 },
    queueCard: { marginTop: 10, borderRadius: 12, padding: 12, backgroundColor: '#EAF2FF' },
    queueRow: { flexDirection: 'row', gap: 12, marginTop: 8, marginBottom: 8 },
    kpiBlock: { flex: 1, alignItems: 'center' },
    docAvatar: { width: 36, height: 36, borderRadius: 18 },
    outlineBtn: { borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginRight: 10 },
    primaryBtn: { backgroundColor: '#16A34A', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8 },
});


