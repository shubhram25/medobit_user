import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Text, TextInput } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuth } from '@/contexts/AuthContext';
import { getItem } from '@/utils/storage';
import { useTheme } from '@/contexts/ThemeContext';

export default function HomeScreen() {
  const text = useThemeColor({}, 'text');
  const background = useThemeColor({}, 'background');
  const card = useThemeColor({}, 'card' as any);
  const border = useThemeColor({}, 'border' as any);
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const subtleText = useThemeColor({}, 'subtleText' as any);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, isAuthenticated } = useAuth();
  const { isDark } = useTheme();

  const [profileImage, setProfileImage] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample upcoming appointments data
  const upcomingAppointments = [
    {
      id: '1',
      doctorName: 'Dr. Sarah Johnson',
      specialty: 'General Physician',
      date: 'Today',
      time: '2:30 PM',
      location: 'HealthCare Center',
      distance: '0.8 km'
    },
    {
      id: '2',
      doctorName: 'Dr. Michael Chen',
      specialty: 'Cardiologist',
      date: 'Tomorrow',
      time: '10:00 AM',
      location: 'City Medical Center',
      distance: '1.5 km'
    }
  ];

  // Sample nearby pharmacies data
  const nearbyPharmacies = [
    {
      id: '1',
      name: 'HealthPlus Pharmacy',
      rating: 4.5,
      reviewCount: 120,
      distance: '0.5 km',
      deliveryTime: '15 min',
      status: 'Open 24/7',
      deliveryFee: null
    },
    {
      id: '2',
      name: 'MediCare Central',
      rating: 4.2,
      reviewCount: 89,
      distance: '1.2 km',
      deliveryTime: '25 min',
      status: null,
      deliveryFee: '₹30 delivery'
    },
    {
      id: '3',
      name: 'QuickMed Express',
      rating: 4.7,
      reviewCount: 156,
      distance: '0.8 km',
      deliveryTime: '20 min',
      status: null,
      deliveryFee: 'Express delivery'
    }
  ];

  useEffect(() => {
    const loadProfileImage = async () => {
      if (isAuthenticated && user) {
        try {
          const savedProfile = await getItem('userProfile');
          if (savedProfile) {
            const profileData = JSON.parse(savedProfile);
            if (profileData.profileImage) {
              setProfileImage(profileData.profileImage);
            }
          }
        } catch (error) {
          console.error('Error loading profile image:', error);
        }
      }
    };

    loadProfileImage();
  }, [isAuthenticated, user]);

  const handleSearchMedicines = () => {
    // Navigate to search medicines page
    console.log('Navigate to search medicines');
  };

  const handleBookDoctor = () => {
    // Navigate to book doctor page
    console.log('Navigate to book doctor');
  };

  const handleViewAppointment = (appointmentId: string) => {
    // Navigate to appointment details
    console.log('View appointment:', appointmentId);
  };

  const handlePharmacyPress = (pharmacyId: string) => {
    // Navigate to pharmacy details page (the design you created earlier)
    router.push('/pharmacy');
  };

  function HeaderTop({ profileImage }: { profileImage?: string }) {
    const headerSubtleText = useThemeColor({}, 'subtleText' as any);
    const headerCard = useThemeColor({}, 'card' as any);
    const headerBorder = useThemeColor({}, 'border' as any);
    const headerSurface = useThemeColor({}, 'surface');
    const headerPrimary = useThemeColor({}, 'primary');
    const headerText = useThemeColor({}, 'text');
    const router = useRouter();

    return (
      <View style={styles.headerTop}>
        <View style={styles.brandRow}>
          <View style={[styles.logoBox, { backgroundColor: headerPrimary }]}>
            <ThemedText style={[styles.logoText, { color: '#FFFFFF' }]}>M</ThemedText>
          </View>
          <View style={styles.brandInfo}>
            <ThemedText style={[styles.brandName, { color: headerText }]}>MediCare</ThemedText>
            <ThemedText style={[styles.brandTagline, { color: headerSubtleText }]}>Your Health Partner</ThemedText>
          </View>
        </View>
        <View style={styles.headerIcons}>
          <View style={styles.bellWrap}>
            <Ionicons name="notifications-outline" size={20} color={headerText} />
            <View style={styles.badgeDot} />
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push('/(tabs)/profile')}
          >
            {profileImage ? (
              <Image
                source={{ uri: profileImage }}
                style={styles.profileImage}
                contentFit="cover"
              />
            ) : (
              <View style={[styles.profilePlaceholder, { backgroundColor: headerCard }]}>
                <Ionicons name="person" size={18} color={headerSubtleText} />
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: background }]} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={[styles.content, { paddingTop: insets.top + 10 }]}>
        {/* Header */}
        <HeaderTop profileImage={profileImage} />
        
        {/* Main Title */}
        <ThemedText style={styles.mainTitle}>27 Medicine Shops</ThemedText>
        <ThemedText style={styles.subtitle}>Available within 10km • Get medicines delivered fast</ThemedText>
        
        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: card }]}>
          <Ionicons name="search" size={20} color={subtleText} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: text }]}
            placeholder="Search medicines..."
            placeholderTextColor={subtleText}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        {/* Location Row */}
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={18} color={subtleText} />
          <ThemedText style={[styles.locationText, { color: subtleText }]}>Delivering to:</ThemedText>
          <ThemedText style={[styles.locationValue, { color: text }]}>Downtown, City</ThemedText>
          <Ionicons name="chevron-down" size={16} color={subtleText} style={styles.chevronIcon} />
        </View>
        
        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: card }]} onPress={handleSearchMedicines}>
            <Ionicons name="search" size={20} color={primary} />
            <ThemedText style={[styles.actionButtonText, { color: text }]}>Search Medicines</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: card }]} onPress={handleBookDoctor}>
            <Ionicons name="calendar-outline" size={20} color={primary} />
            <ThemedText style={[styles.actionButtonText, { color: text }]}>Book Doctor</ThemedText>
          </TouchableOpacity>
        </View>
        
        {/* Upcoming Appointments */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Upcoming Appointments</ThemedText>
          <TouchableOpacity>
            <ThemedText style={styles.viewAllText}>View All</ThemedText>
          </TouchableOpacity>
        </View>
        
        {upcomingAppointments.map((appointment) => (
          <View key={appointment.id} style={[styles.appointmentCard, { backgroundColor: card }]}>
            <View style={[styles.appointmentDateIcon, { backgroundColor: primary }]}>
              <Ionicons name="calendar-outline" size={24} color="#FFFFFF" />
            </View>
            <View style={styles.appointmentInfo}>
              <ThemedText style={[styles.doctorName, { color: text }]}>{appointment.doctorName}</ThemedText>
              <ThemedText style={[styles.specialty, { color: subtleText }]}>{appointment.specialty}</ThemedText>
              <ThemedText style={styles.appointmentDateTime}>
                <ThemedText style={[styles.appointmentDate, { color: primary }]}>{appointment.date}</ThemedText>
                <ThemedText style={[styles.appointmentTime, { color: text }]}> • {appointment.time}</ThemedText>
              </ThemedText>
              <ThemedText style={[styles.appointmentLocation, { color: subtleText }]}>{appointment.location} • {appointment.distance}</ThemedText>
            </View>
            <TouchableOpacity style={[styles.viewButton, { borderColor: primary }]}>
              <ThemedText style={[styles.viewButtonText, { color: primary }]}>View</ThemedText>
            </TouchableOpacity>
          </View>
        ))}
        
        {/* Nearby Pharmacies */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Nearby Pharmacies</ThemedText>
          <ThemedText style={styles.showingText}>Showing 3 of 27</ThemedText>
        </View>
        
        {nearbyPharmacies.map((pharmacy) => (
          <TouchableOpacity 
            key={pharmacy.id} 
            style={[styles.pharmacyCard, { backgroundColor: card }]}
            onPress={() => handlePharmacyPress(pharmacy.id)}
          >
            <View style={[styles.pharmacyIconContainer, { backgroundColor: primary }]}>
              <Ionicons name="storefront" size={20} color="#FFFFFF" />
            </View>
            <View style={styles.pharmacyInfo}>
              <ThemedText style={[styles.pharmacyName, { color: text }]}>{pharmacy.name}</ThemedText>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#FFB800" />
                <ThemedText style={[styles.rating, { color: text }]}>{pharmacy.rating}</ThemedText>
                <ThemedText style={[styles.reviewCount, { color: subtleText }]}>({pharmacy.reviewCount} reviews)</ThemedText>
              </View>
              <View style={styles.pharmacyDetailsRow}>
                <Ionicons name="location-outline" size={12} color={subtleText} />
                <ThemedText style={[styles.distance, { color: subtleText }]}>{pharmacy.distance}</ThemedText>
                <ThemedText style={[styles.deliveryTime, { color: subtleText }]}> • {pharmacy.deliveryTime} delivery</ThemedText>
              </View>
              <View style={styles.badgesRow}>
                {pharmacy.status && (
                  <View style={[styles.statusBadge, { backgroundColor: primary }]}>
                    <ThemedText style={[styles.statusText, { color: '#FFFFFF' }]}>{pharmacy.status}</ThemedText>
                  </View>
                )}
                {pharmacy.deliveryFee && (
                  <View style={styles.deliveryBadge}>
                    <ThemedText style={styles.deliveryText}>{pharmacy.deliveryFee}</ThemedText>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  brandInfo: {
    marginLeft: 10,
  },
  brandName: {
    fontSize: 18,
    fontWeight: '700',
  },
  brandTagline: {
    fontSize: 12,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  bellWrap: {
    position: 'relative',
  },
  badgeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  profileButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profilePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 15,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationText: {
    fontSize: 14,
    marginLeft: 5,
    marginRight: 5,
  },
  locationValue: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  chevronIcon: {
    marginLeft: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  viewAllText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '500',
  },
  showingText: {
    fontSize: 14,
    color: '#888',
  },
  appointmentCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  appointmentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appointmentInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  specialty: {
    fontSize: 14,
    marginBottom: 4,
  },
  appointmentTime: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  appointmentLocation: {
    fontSize: 12,
  },
  viewButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  pharmacyCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  storeAvatar: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 8,
  },
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 8,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 0,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 0,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  descriptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 8,
    gap: 12,
  },
  actionButtonCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  actionButtonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(37, 99, 235, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  appointmentDateIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appointmentDateTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appointmentDate: {
    fontSize: 14,
    fontWeight: '600',
  },
  pharmacyIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pharmacyDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  pharmacyInfo: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    marginLeft: 4,
    marginRight: 4,
  },
  reviewCount: {
    fontSize: 12,
  },
  distance: {
    fontSize: 14,
  },
  deliveryTime: {
    fontSize: 14,
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  deliveryBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  deliveryText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});
