import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Text, TextInput, Alert, Linking } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useTheme } from '@/contexts/ThemeContext';

export default function PharmacyScreen() {
  const text = useThemeColor({}, 'text');
  const background = useThemeColor({}, 'background');
  const card = useThemeColor({}, 'card' as any);
  const border = useThemeColor({}, 'border' as any);
  const primary = useThemeColor({}, 'primary');
  const subtleText = useThemeColor({}, 'subtleText' as any);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Pain Relief', 'Heart Care', 'Vitamins', 'Cold & Flu', 'Supplements', 'Diabetes'];

  const medicines = [
    {
      id: '1',
      name: 'Paracetamol 500mg',
      subtitle: 'Acetaminophen',
      description: 'Pain Relief • Strong • 10 tablets',
      price: 12.5,
      originalPrice: 15,
      image: null,
      inStock: true
    },
    {
      id: '2',
      name: 'Aspirin 75mg',
      subtitle: 'Acetylsalicylic Acid',
      description: 'Cardio/Med • 75mg • 30 tablets',
      price: 8.75,
      image: null,
      inStock: true
    },
    {
      id: '3',
      name: 'Vitamin D3 1000IU',
      subtitle: 'Cholecalciferol',
      description: 'NutriHealth • 1000IU • 60 capsules',
      price: 22,
      image: null,
      inStock: true
    },
    {
      id: '4',
      name: 'Cough Syrup',
      subtitle: 'Dextromethorphan',
      description: 'Respiratory • 100ml bottle',
      price: 18.25,
      image: null,
      inStock: false
    },
    {
      id: '5',
      name: 'Omega-3 Fish Oil',
      subtitle: 'EPA/DHA',
      description: 'Ocean Health • 1000mg • 90 softgels',
      price: 35.5,
      originalPrice: 42,
      image: null,
      inStock: true
    },
    {
      id: '6',
      name: 'Insulin Glargine',
      subtitle: 'Long-acting Insulin',
      description: 'Diabetes care • 10ml vial',
      price: 125,
      image: null,
      inStock: true
    }
  ];

  const handleCall = () => {
    Alert.alert(
      'Call Pharmacy',
      'Would you like to call HealthPlus Pharmacy?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => Linking.openURL('tel:+1234567890') }
      ]
    );
  };

  const handleUploadPrescription = () => {
    Alert.alert('Upload Prescription', 'Upload prescription feature coming soon!');
  };

  const handleAddMedicine = (medicineName: string) => {
    Alert.alert('Added to Cart', `${medicineName} has been added to your cart.`);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: background }]} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={[styles.content, { paddingTop: insets.top + 10 }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={[styles.backButton, { backgroundColor: card }]} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={text} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <ThemedText style={[styles.pharmacyName, { color: text }]}>HealthPlus Pharmacy</ThemedText>
            <ThemedText style={[styles.pharmacyDistance, { color: subtleText }]}>0.5 km • 15-20 mins</ThemedText>
          </View>
        </View>

        {/* Pharmacy Card */}
        <View style={[styles.pharmacyCard, { backgroundColor: card }]}>
          <View style={[styles.pharmacyImagePlaceholder, { backgroundColor: primary }]}>
            <Ionicons name="storefront-outline" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.pharmacyInfo}>
            <View style={styles.pharmacyNameRow}>
              <ThemedText style={[styles.pharmacyMainName, { color: text }]}>HealthPlus Pharmacy</ThemedText>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={14} color="#FFB800" />
                <ThemedText style={[styles.rating, { color: text }]}>4.5</ThemedText>
                <ThemedText style={[styles.reviewCount, { color: subtleText }]}>(120)</ThemedText>
              </View>
            </View>
            <View style={styles.addressRow}>
              <Ionicons name="location-outline" size={14} color={subtleText} />
              <ThemedText style={[styles.address, { color: subtleText }]}>123 Health Street, Downtown</ThemedText>
            </View>
            <View style={styles.statusRow}>
              <View style={[styles.statusBadge, { backgroundColor: primary }]}>
                <View style={styles.statusDot} />
                <ThemedText style={styles.statusText}>Open until 11:00</ThemedText>
              </View>
              <ThemedText style={[styles.deliveryTime, { color: subtleText }]}>15-20 mins delivery</ThemedText>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.callButton, { backgroundColor: primary }]} onPress={handleCall}>
            <Ionicons name="call-outline" size={18} color="#FFFFFF" />
            <ThemedText style={styles.callButtonText}>Call</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.uploadButton, { backgroundColor: card, borderColor: border }]} onPress={handleUploadPrescription}>
            <Ionicons name="cloud-upload-outline" size={18} color={text} />
            <ThemedText style={[styles.uploadButtonText, { color: text }]}>Upload Prescription</ThemedText>
          </TouchableOpacity>
        </View>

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

        {/* Categories */}
        <ThemedText style={[styles.categoriesTitle, { color: text }]}>Categories</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryPill,
                { backgroundColor: card, borderColor: border },
                selectedCategory === category && { backgroundColor: primary, borderColor: primary }
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <ThemedText style={[
                styles.categoryText,
                { color: subtleText },
                selectedCategory === category && { color: '#FFFFFF' }
              ]}>
                {category}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Available Medicines */}
        <ThemedText style={[styles.medicinesTitle, { color: text }]}>Available Medicines (6)</ThemedText>
        
        {/* Medicine Cards */}
        {medicines.map((medicine) => (
          <View key={medicine.id} style={[styles.medicineCard, { backgroundColor: card }]}>
            <View style={styles.medicineImageContainer}>
              {medicine.image ? (
                <Image source={medicine.image} style={styles.medicineImage} />
              ) : (
                <View style={[styles.medicineImagePlaceholder, { backgroundColor: primary }]}>
                  <Ionicons name="medical-outline" size={24} color="#FFFFFF" />
                </View>
              )}
            </View>
            <View style={styles.medicineInfo}>
              <ThemedText style={[styles.medicineName, { color: text }]}>{medicine.name}</ThemedText>
              <ThemedText style={[styles.medicineSubtitle, { color: subtleText }]}>{medicine.subtitle}</ThemedText>
              <ThemedText style={[styles.medicineDescription, { color: subtleText }]}>{medicine.description}</ThemedText>
              <View style={styles.priceRow}>
                <ThemedText style={[styles.price, { color: primary }]}>${medicine.price}</ThemedText>
                {medicine.originalPrice && (
                  <ThemedText style={[styles.originalPrice, { color: subtleText }]}>${medicine.originalPrice}</ThemedText>
                )}
              </View>
            </View>
            <View style={styles.medicineActions}>
              {medicine.inStock ? (
                <View style={[styles.stockBadge, { backgroundColor: '#3B82F6' }]}>
                  <ThemedText style={styles.stockText}>In Stock</ThemedText>
                </View>
              ) : (
                <View style={styles.outOfStockBadge}>
                  <ThemedText style={styles.outOfStockText}>Out of stock</ThemedText>
                </View>
              )}
              {medicine.inStock && (
                <TouchableOpacity 
                  style={[styles.addButton, { backgroundColor: primary }]}
                  onPress={() => handleAddMedicine(medicine.name)}
                >
                  <Ionicons name="add" size={16} color="#FFFFFF" />
                  <ThemedText style={styles.addButtonText}>Add</ThemedText>
                </TouchableOpacity>
              )}
            </View>
          </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  headerContent: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 18,
    fontWeight: '600',
  },
  pharmacyDistance: {
    fontSize: 14,
    marginTop: 2,
  },
  pharmacyCard: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    flexDirection: 'row',
  },
  pharmacyImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pharmacyInfo: {
    flex: 1,
  },
  pharmacyNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  pharmacyMainName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    marginLeft: 4,
    marginRight: 4,
  },
  reviewCount: {
    fontSize: 12,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  address: {
    fontSize: 14,
    marginLeft: 4,
    flex: 1,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginRight: 4,
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  deliveryTime: {
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 15,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  callButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  uploadButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
    borderWidth: 1,
  },
  uploadButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 15,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  categoriesTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  medicinesTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  medicineCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
  },
  medicineImageContainer: {
    marginRight: 12,
  },
  medicineImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  medicineImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  medicineInfo: {
    flex: 1,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  medicineSubtitle: {
    fontSize: 14,
    marginBottom: 4,
  },
  medicineDescription: {
    fontSize: 12,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
  },
  medicineActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: '#3B82F6',
  },
  stockText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  outOfStockBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  outOfStockText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
