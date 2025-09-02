import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function PrescriptionsScreen() {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const insets = useSafeAreaInsets();

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: 24 }}>
                <ThemedText type="title">Saved Prescriptions</ThemedText>
                <ThemedText style={{ color: subtle }}>Manage family prescriptions</ThemedText>

                <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
                    <View style={styles.rowBetween}>
                        <ThemedText style={{ fontWeight: '700' }}>Family Members</ThemedText>
                        <Pressable style={styles.addBtn}><Ionicons name="add" size={18} color="#059669" /><ThemedText style={{ color: '#059669', marginLeft: 6 }}>Add Member</ThemedText></Pressable>
                    </View>
                    <View style={styles.familyRow}>
                        <MemberCard name="John Smith (You)" count="2 prescriptions" active />
                        <MemberCard name="Maria Smith" count="1 prescriptions" />
                        <MemberCard name="Alex Smith" count="1 prescriptions" />
                    </View>
                </View>

                <View style={[styles.card, { backgroundColor: card, borderColor: border, marginTop: 12 }]}>
                    <ThemedText style={{ fontWeight: '700' }}>Upload New Prescription</ThemedText>
                    <ThemedText style={{ color: subtle, marginTop: 4 }}>Add a new prescription for John Smith (You)</ThemedText>
                    <View style={styles.uploadBox}>
                        <Ionicons name="cloud-upload-outline" size={28} color={subtle} />
                        <ThemedText style={{ color: subtle, marginTop: 6 }}>Upload prescription image</ThemedText>
                        <ThemedText style={{ color: subtle }}>PNG, JPG up to 5MB</ThemedText>
                        <Pressable style={styles.chooseBtn}><ThemedText>Choose File</ThemedText></Pressable>
                    </View>
                </View>

                <ThemedText style={{ fontWeight: '700', marginTop: 12 }}>Prescriptions for John Smith (You) (2)</ThemedText>
                <PrescriptionCard id="PX-001" doctor="Dr. Sarah Wilson" tag="General Medicine" notes="Take after meals. Complete the full course." />
                <PrescriptionCard id="PX-002" doctor="Dr. Michael Chen" tag="Cardiology" notes="Long-term medication for heart health." />
            </ScrollView>
        </ThemedView>
    );
}

function MemberCard({ name, count, active }: { name: string; count: string; active?: boolean }) {
    const tint = useThemeColor({}, 'tint');
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const subtle = useThemeColor({}, 'subtleText' as any);
    return (
        <View style={[styles.memberCard, { backgroundColor: card, borderColor: active ? tint : border }]}>
            <ThemedText style={{ fontWeight: '600' }}>{name}</ThemedText>
            <ThemedText style={{ color: subtle }}>{count}</ThemedText>
        </View>
    );
}

function PrescriptionCard({ id, doctor, tag, notes }: { id: string; doctor: string; tag: string; notes: string }) {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    return (
        <View style={[styles.card, { backgroundColor: card, borderColor: border, marginTop: 12 }]}>
            <View style={styles.rowBetween}>
                <View>
                    <ThemedText style={{ fontWeight: '700' }}>Prescription #{id}</ThemedText>
                    <ThemedText style={{ color: subtle, marginTop: 2 }}>10/01/2024 by {doctor}</ThemedText>
                </View>
                <View style={styles.tag}><ThemedText> {tag} </ThemedText></View>
            </View>
            <ThemedText style={{ fontWeight: '700', marginTop: 10 }}>Prescription Image</ThemedText>
            <View style={[styles.imgPlaceholder]} />
            <ThemedText style={{ fontWeight: '700', marginTop: 10 }}>Doctor's Notes</ThemedText>
            <View style={[styles.note]}><ThemedText style={{ color: '#1F2937' }}>{notes}</ThemedText></View>
            <View style={[styles.row, { marginTop: 10 }]}>
                <Pressable style={[styles.primaryBtn]}><Ionicons name="link-outline" size={18} color="#fff" /><ThemedText style={{ color: '#fff', marginLeft: 6 }}>Reorder Medicines</ThemedText></Pressable>
                <Pressable style={[styles.outlineBtn]}><ThemedText>View</ThemedText></Pressable>
                <Pressable style={[styles.outlineBtn]}><ThemedText>Delete</ThemedText></Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    row: { flexDirection: 'row', alignItems: 'center' },
    card: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 12 },
    addBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EAF7F2', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
    familyRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
    memberCard: { borderWidth: 1, borderRadius: 12, padding: 12, width: 200 },
    uploadBox: { borderWidth: 1, borderColor: '#CBD5E1', borderStyle: 'dashed', borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 16, marginTop: 12 },
    chooseBtn: { borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginTop: 8 },
    tag: { backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
    imgPlaceholder: { marginTop: 8, height: 160, borderRadius: 12, backgroundColor: '#E5E7EB' },
    note: { backgroundColor: '#EAF2FF', padding: 10, borderRadius: 8, marginTop: 6 },
    primaryBtn: { backgroundColor: '#16A34A', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8, flexDirection: 'row', alignItems: 'center' },
    outlineBtn: { borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginLeft: 10 },
});


