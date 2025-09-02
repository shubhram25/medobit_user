import React from 'react';
import { ScrollView, StyleSheet, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import SearchBar from '@/components/ui/SearchBar';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function DoctorScreen() {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const tint = useThemeColor({}, 'tint');
    const insets = useSafeAreaInsets();

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: 24 }}>
                <ThemedText type="title">Book Doctor</ThemedText>
                <ThemedText style={{ color: subtle, marginTop: 4 }}>5 doctors available</ThemedText>

                <SearchBar placeholder="Search doctors, specialties, or chambers..." style={{ marginTop: 12 }} />

                <ThemedText style={{ marginTop: 16, fontWeight: '700' }}>Specialties</ThemedText>
                <Chips />

                <View style={[styles.row, { marginTop: 10 }]}>
                    <ThemedText style={{ color: subtle }}>Showing doctors near:</ThemedText>
                    <ThemedText style={{ marginLeft: 8, fontWeight: '600' }}>Downtown, City</ThemedText>
                </View>

                <View style={styles.kpisRow}>
                    <KPI number="5" label={"Available\nDoctors"} />
                    <KPI number="5" label="Specialties" />
                    <KPI number="4.8" label="Avg. Rating" />
                </View>

                <DoctorCard
                    name="Dr. Sarah Wilson"
                    specialty="General Medicine"
                    experience="8 years"
                    degrees="MBBS, MD"
                    clinic="City Medical Center"
                    address="123 Health Street, Downtown"
                    distance="1.2 km away"
                    availability="Available Today"
                    next="Next: 2:30 PM"
                    fee="$50"
                />

                <DoctorCard
                    name="Dr. Michael Chen"
                    specialty="Pediatrics"
                    experience="12 years"
                    degrees="MBBS, DCH"
                    clinic="Children Care Clinic"
                    address="45 Kids Ave, Midtown"
                    distance="2.0 km away"
                    availability="Available Today"
                    next="Next: 4:15 PM"
                    fee="$60"
                />

                <DoctorCard
                    name="Dr. James Kumar"
                    specialty="Orthopedics"
                    experience="10 years"
                    degrees="MBBS, MS (Orthopedics)"
                    clinic="Bone & Joint Clinic"
                    address="321 Movement Street, Central"
                    distance="1.5 km away"
                    availability="Available Today"
                    next="Next: 4:45 PM"
                    fee="$70"
                />

                <DoctorCard
                    name="Dr. Lisa Thompson"
                    specialty="Cardiology"
                    experience="15 years"
                    degrees="MBBS, DM (Cardiology)"
                    clinic="Heart Care Institute"
                    address="654 Cardiac Way, Medical District"
                    distance="2.8 km away"
                    availability="Available Tomorrow"
                    next="Next: 11:15 AM"
                    fee="$90"
                />
            </ScrollView>
        </ThemedView>
    );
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
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
            <Chip text="All" active />
            <Chip text="General Medicine" />
            <Chip text="Pediatrics" />
            <Chip text="Dermatology" />
            <Chip text="Orthopedics" />
            <Chip text="Cardiology" />
        </ScrollView>
    );
}

function KPI({ number, label }: { number: string; label: string }) {
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const subtle = useThemeColor({}, 'subtleText' as any);
    return (
        <View style={[styles.kpi, { backgroundColor: card, borderColor: border }]}>
            <ThemedText type="title">{number}</ThemedText>
            <ThemedText style={{ color: subtle, textAlign: 'center' }}>{label}</ThemedText>
        </View>
    );
}

function DoctorCard({
    name,
    specialty,
    experience,
    degrees,
    clinic,
    address,
    distance,
    availability,
    next,
    fee,
}: {
    name: string;
    specialty: string;
    experience: string;
    degrees: string;
    clinic: string;
    address: string;
    distance: string;
    availability: string;
    next: string;
    fee: string;
}) {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const tint = useThemeColor({}, 'tint');
    return (
        <View style={[styles.docCard, { backgroundColor: card, borderColor: border }]}>
            <View style={[styles.docAvatar, { backgroundColor: '#E5F4EE' }]} />
            <View style={{ flex: 1 }}>
                <View style={styles.rowBetween}>
                    <ThemedText style={{ fontWeight: '700' }}>{name}</ThemedText>
                    <View style={styles.row}>
                        <Ionicons name="star" size={14} color="#EAB308" />
                        <ThemedText style={{ marginLeft: 4 }}>4.8</ThemedText>
                        <ThemedText style={{ color: subtle, marginLeft: 4 }}>(156)</ThemedText>
                    </View>
                </View>
                <View style={[styles.row, { marginTop: 4 }]}>
                    <Ionicons name="medkit-outline" size={14} color={tint} />
                    <ThemedText style={{ marginLeft: 6, color: tint }}>{specialty}</ThemedText>
                </View>
                <View style={[styles.row, { marginTop: 8 }]}>
                    <ThemedText>{experience} experience</ThemedText>
                    <ThemedText style={{ marginHorizontal: 6 }}>•</ThemedText>
                    <ThemedText style={{ color: subtle }}>{degrees}</ThemedText>
                </View>
                <View style={[styles.infoCard, { backgroundColor: '#F4F6FA' }]}>
                    <View style={styles.row}>
                        <Ionicons name="location-outline" size={14} color={subtle} />
                        <ThemedText style={{ marginLeft: 6, fontWeight: '600' }}>{clinic}</ThemedText>
                    </View>
                    <ThemedText style={{ color: subtle, marginTop: 2 }}>{address}</ThemedText>
                    <ThemedText style={{ color: subtle, marginTop: 2 }}>{distance}</ThemedText>
                </View>
                <View style={[styles.rowBetween, { marginTop: 8 }]}>
                    <View>
                        <View style={styles.row}>
                            <Ionicons name="ellipse" size={10} color="#22C55E" />
                            <ThemedText style={{ color: '#16A34A', marginLeft: 6 }}>{availability}</ThemedText>
                        </View>
                        <View style={[styles.row, { marginTop: 4 }]}>
                            <Ionicons name="time-outline" size={14} color={subtle} />
                            <ThemedText style={{ color: subtle, marginLeft: 6 }}>{next}</ThemedText>
                        </View>
                    </View>
                    <ThemedText style={{ fontWeight: '700' }}>{fee}</ThemedText>
                </View>
                <View style={[styles.row, { marginTop: 10 }]}>
                    <Pressable style={[styles.callBtn, { backgroundColor: card, borderColor: border }]}>
                        <Ionicons name="call-outline" size={18} color={tint} />
                        <ThemedText style={{ marginLeft: 6, fontWeight: '600' }}>Call</ThemedText>
                    </Pressable>
                    <Pressable style={[styles.bookBtn, { backgroundColor: '#16A34A' }]}>
                        <Ionicons name="calendar-outline" size={18} color="#fff" />
                        <ThemedText style={{ marginLeft: 6, color: '#fff', fontWeight: '700' }}>Book Now</ThemedText>
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    chip: {
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginRight: 10,
    },
    kpisRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 12,
    },
    kpi: {
        flex: 1,
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        gap: 6,
    },
    docCard: {
        flexDirection: 'row',
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        marginTop: 12,
        gap: 12,
    },
    docAvatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
    },
    infoCard: {
        marginTop: 8,
        borderRadius: 10,
        padding: 10,
    },
    callBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginRight: 10,
    },
    bookBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        flex: 1,
        justifyContent: 'center',
    },
});


