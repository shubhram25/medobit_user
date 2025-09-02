import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import SearchBar from '@/components/ui/SearchBar';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function PharmacyDetailScreen() {
    const params = useLocalSearchParams<{
        name?: string;
        rating?: string;
        reviews?: string;
        distance?: string;
        eta?: string;
    }>();

    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const tint = useThemeColor({}, 'tint');

    const name = params.name ?? 'HealthPlus Pharmacy';
    const rating = params.rating ?? '4.5';
    const reviews = params.reviews ?? '120';
    const distance = params.distance ?? '0.5 km';
    const eta = params.eta ?? '15-20 mins';

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16 }}>
                <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
                    <View style={[styles.logo, { backgroundColor: '#E5E7EB' }]} />
                    <View style={{ flex: 1 }}>
                        <ThemedText style={styles.title}>{name}</ThemedText>
                        <View style={styles.row}>
                            <Ionicons name="location-outline" size={16} color={subtle} />
                            <ThemedText style={{ color: subtle, marginLeft: 6 }}>123 Health Street, Downtown</ThemedText>
                        </View>
                        <View style={[styles.row, { marginTop: 6 }]}>
                            <Ionicons name="ellipse" size={10} color="#22C55E" />
                            <ThemedText style={{ color: subtle, marginLeft: 6 }}>Open until 11:00 PM</ThemedText>
                            <Dot />
                            <Ionicons name="time-outline" size={16} color={subtle} />
                            <ThemedText style={{ color: subtle, marginLeft: 6 }}>{eta} delivery</ThemedText>
                        </View>
                    </View>
                </View>

                <View style={styles.actionsRow}>
                    <Pressable style={[styles.actionBtn, { backgroundColor: card, borderColor: border }]}>
                        <Ionicons name="call-outline" size={18} color={tint} />
                        <ThemedText style={{ marginLeft: 8, fontWeight: '600' }}>Call</ThemedText>
                    </Pressable>
                    <Pressable style={[styles.primaryBtn, { backgroundColor: tint }]}>
                        <MaterialIcons name="file-upload" size={18} color="#fff" />
                        <ThemedText style={{ marginLeft: 8, color: '#fff', fontWeight: '700' }}>Upload Prescription</ThemedText>
                    </Pressable>
                </View>

                <SearchBar placeholder="Search medicines..." style={{ marginTop: 12 }} />

                <View style={{ marginTop: 16 }}>
                    <Chips />
                </View>

                <ThemedText type="subtitle" style={{ marginTop: 12 }}>Available Medicines (6)</ThemedText>

                <MedicineItem name="Paracetamol 500mg" subtitle="Acetaminophen" brand="PharmaCorp • 500mg - 10 tablets" price="$12.5" inStock />
                <MedicineItem name="Aspirin 75mg" subtitle="Acetylsalicylic Acid" brand="CardioMed • 75mg - 30 tablets" price="$8.75" inStock />
                <MedicineItem name="Vitamin D3 1000IU" subtitle="Cholecalciferol" brand="NutriHealth • 1000IU - 60 capsules" price="$22" inStock />
                <MedicineItem name="Cough Syrup" subtitle="Dextromethorphan" brand="RespiraCare • 100ml bottle" price="$9.99" inStock={false} />
            </ScrollView>
        </ThemedView>
    );
}

function Dot() {
    return <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#CBD5E1', marginHorizontal: 8 }} />;
}

function Chip({ text, active }: { text: string; active?: boolean }) {
    const tint = useThemeColor({}, 'tint');
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    return (
        <View style={[styles.chip, { backgroundColor: card, borderColor: active ? tint : border }]}>
            <ThemedText style={[active && { color: tint }]}>{text}</ThemedText>
        </View>
    );
}

function Chips() {
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <Chip text="All" active />
            <Chip text="Pain Relief" />
            <Chip text="Heart Care" />
            <Chip text="Vitamins" />
            <Chip text="Cold & Flu" />
            <Chip text="Supplements" />
            <Chip text="Diabetes" />
        </ScrollView>
    );
}

function StockBadge({ inStock }: { inStock: boolean }) {
    const bg = inStock ? '#DCFCE7' : '#F3F4F6';
    const fg = inStock ? '#16A34A' : '#6B7280';
    return (
        <View style={[styles.stockBadge, { backgroundColor: bg }]}>
            <ThemedText style={{ color: fg, fontSize: 12 }}>{inStock ? 'In Stock' : 'Out of Stock'}</ThemedText>
        </View>
    );
}

function MedicineItem({ name, subtitle, brand, price, inStock }: { name: string; subtitle: string; brand: string; price: string; inStock: boolean }) {
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const subtle = useThemeColor({}, 'subtleText' as any);
    const tint = useThemeColor({}, 'tint');
    return (
        <View style={[styles.medicineCard, { backgroundColor: card, borderColor: border }]}>
            <View style={[styles.medicineThumb, { backgroundColor: '#E5E7EB' }]} />
            <View style={{ flex: 1 }}>
                <ThemedText style={{ fontWeight: '700' }}>{name}</ThemedText>
                <ThemedText style={{ color: subtle }}>{subtitle}</ThemedText>
                <ThemedText style={{ color: subtle, marginTop: 2 }}>{brand}</ThemedText>
                <ThemedText style={{ marginTop: 10 }}>{price}</ThemedText>
            </View>
            <View style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <StockBadge inStock={inStock} />
                <Pressable style={[styles.addBtn, { backgroundColor: tint }]}>
                    <Ionicons name="add" size={18} color="#fff" />
                    <ThemedText style={{ color: '#fff', marginLeft: 6, fontWeight: '700' }}>Add</ThemedText>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        flexDirection: 'row',
        gap: 12,
    },
    logo: {
        width: 64,
        height: 64,
        borderRadius: 12,
    },
    title: {
        fontWeight: '700',
        marginBottom: 6,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionsRow: {
        flexDirection: 'row',
        marginTop: 10,
        gap: 10,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    primaryBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flex: 1,
        justifyContent: 'center',
    },
    chip: {
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginRight: 10,
    },
    medicineCard: {
        flexDirection: 'row',
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        marginTop: 12,
        gap: 12,
    },
    medicineThumb: {
        width: 64,
        height: 64,
        borderRadius: 8,
    },
    stockBadge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    addBtn: {
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
});


