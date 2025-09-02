import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Pressable, Animated, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuth } from '@/contexts/AuthContext';

const { width, height } = Dimensions.get('window');

const testimonials = [
  {
    id: 1,
    text: "The doctor consultation feature is amazing. Very convenient!",
    author: "Mike Chen",
    location: "Uptown",
    rating: 5
  },
  {
    id: 2,
    text: "Best medicine delivery app. Fast, reliable, and affordable.",
    author: "Emily Davis",
    location: "Midtown",
    rating: 5
  }
];

export default function WelcomeScreen() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isComponentMounted, setIsComponentMounted] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isLoading: authLoading } = useAuth();

  const primary = useThemeColor({}, 'primary');
  const card = useThemeColor({}, 'card' as any);
  const border = useThemeColor({}, 'border' as any);
  const subtle = useThemeColor({}, 'subtleText' as any);
  const text = useThemeColor({}, 'text' as any);

  // Animation values - use useRef to create only once
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // Ensure component stays mounted
  useEffect(() => {
    console.log('Welcome: Component mounting');
    setIsComponentMounted(true);
    return () => {
      console.log('Welcome: Component unmounting');
      setIsComponentMounted(false);
    };
  }, []);

  useEffect(() => {
    if (!isComponentMounted) {
      console.log('Welcome: Component not mounted, skipping animations');
      return;
    }

    console.log('Welcome: Starting animations');
    // Initial animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-rotate testimonials
    const interval = setInterval(() => {
      if (isComponentMounted) {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }
    }, 4000);

    return () => {
      console.log('Welcome: Clearing animation interval');
      clearInterval(interval);
    };
  }, [isComponentMounted, fadeAnim, slideAnim, scaleAnim]);

  const handleGetStarted = () => {
    console.log('Welcome: Get Started pressed');
    if (isComponentMounted) {
      console.log('Welcome: Navigating to login');
      router.push('/login');
    }
  };

  const handleWatchVideo = () => {
    // Handle video play functionality
    console.log('Play video');
  };

  console.log('Welcome: Render - isComponentMounted:', isComponentMounted, 'authLoading:', authLoading);

  // Don't render if component is not mounted
  if (!isComponentMounted) {
    console.log('Welcome: Showing loading screen - component not mounted');
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>Loading...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  // Show auth loading state separately
  if (authLoading) {
    console.log('Welcome: Auth still loading, showing auth loading screen');
    return (
      <ThemedView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>Checking authentication...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  console.log('Welcome: Rendering main content');
  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }
        ]}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          {/* Logo and Branding */}
          <Animated.View
            style={[
              styles.logoSection,
              { transform: [{ scale: scaleAnim }] }
            ]}
          >
            <View style={[styles.logoContainer, { backgroundColor: primary }]}>
              <Ionicons name="heart" size={32} color="#fff" />
            </View>
            <ThemedText style={[styles.brandName, { color: text }]}>MedoBit</ThemedText>
            <View style={styles.taglineContainer}>
              <Ionicons name="sparkles" size={12} color={primary} />
              <ThemedText style={[styles.tagline, { color: subtle }]}>
                Your health, delivered fast
              </ThemedText>
              <Ionicons name="sparkles" size={12} color={primary} />
            </View>
          </Animated.View>

          {/* Main Message */}
          <View style={styles.messageSection}>
            <ThemedText style={[styles.brandName, { color: text }]}>
              <ThemedText style={[styles.headline, { color: text }]}>Medicine delivery</ThemedText>
              {'\n'}
              <ThemedText style={[styles.headline, { color: primary }]}>made simple</ThemedText>
            </ThemedText>

            <ThemedText style={[styles.description, { color: subtle }]}>
              Get your medicines delivered from nearby pharmacies in minutes. Book doctor appointments with ease.
            </ThemedText>

            <Pressable style={styles.videoicon} onPress={handleWatchVideo}>
              <View style={styles.videoButton}>
                <Ionicons name="play" size={30} color={primary} />
              </View>
            </Pressable>
            <ThemedText style={[styles.videoText, { color: subtle }]}>
              Watch how it works
            </ThemedText>
          </View>

          {/* Feature Cards */}
          <View style={styles.featureCards}>
            <View style={[styles.featureCard, { backgroundColor: card, borderColor: border }]}>
              <View style={[styles.featureIcon, { backgroundColor: '#F97316' }]}>
                <Ionicons name="flash" size={20} color="#fff" />
              </View>
              <View style={styles.featureContent}>
                <ThemedText style={[styles.featureTitle, { color: text }]}>Lightning Fast</ThemedText>
                <ThemedText style={[styles.featureDescription, { color: subtle }]}>
                  Get medicines delivered in 15-30 minutes
                </ThemedText>
                <View style={styles.availableBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={primary} />
                  <ThemedText style={[styles.availableText, { color: primary }]}>Available now</ThemedText>
                </View>
              </View>
            </View>

            <View style={[styles.featureCard, { backgroundColor: card, borderColor: border }]}>
              <View style={[styles.featureIcon, { backgroundColor: '#3B82F6' }]}>
                <Ionicons name="shield-checkmark" size={20} color="#fff" />
              </View>
              <View style={styles.featureContent}>
                <ThemedText style={[styles.featureTitle, { color: text }]}>100% Authentic</ThemedText>
                <ThemedText style={[styles.featureDescription, { color: subtle }]}>
                  Only genuine medicines from licensed pharmacies
                </ThemedText>
                <View style={styles.availableBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={primary} />
                  <ThemedText style={[styles.availableText, { color: primary }]}>Available now</ThemedText>
                </View>
              </View>
            </View>

            <View style={[styles.featureCard, { backgroundColor: card, borderColor: border }]}>
              <View style={[styles.featureIcon, { backgroundColor: '#EC4899' }]}>
                <Ionicons name="heart" size={20} color="#fff" />
              </View>
              <View style={styles.featureContent}>
                <ThemedText style={[styles.featureTitle, { color: text }]}>Expert Care</ThemedText>
                <ThemedText style={[styles.featureDescription, { color: subtle }]}>
                  Consult with qualified doctors anytime
                </ThemedText>
                <View style={styles.availableBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={primary} />
                  <ThemedText style={[styles.availableText, { color: primary }]}>Available now</ThemedText>
                </View>
              </View>
            </View>
          </View>

          {/* Testimonials Section */}
          <View style={styles.testimonialsSection}>
            <ThemedText style={[styles.testimonialsTitle, { color: text }]}>Loved by thousands</ThemedText>

            <View style={[styles.testimonialCard, { backgroundColor: card, borderColor: border }]}>
              <View style={styles.starsContainer}>
                {[...Array(5)].map((_, index) => (
                  <Ionicons key={index} name="star" size={20} color="#FBBF24" />
                ))}
              </View>

              <ThemedText style={[styles.testimonialText, { color: text }]}>
                "{testimonials[currentTestimonial].text}"
              </ThemedText>

              <ThemedText style={[styles.testimonialAuthor, { color: text }]}>
                {testimonials[currentTestimonial].author}
              </ThemedText>

              <ThemedText style={[styles.testimonialLocation, { color: subtle }]}>
                {testimonials[currentTestimonial].location}
              </ThemedText>

              <View style={styles.testimonialIndicators}>
                {testimonials.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.indicator,
                      { backgroundColor: index === currentTestimonial ? primary : '#D1D5DB' }
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* Statistics Card */}
          <View style={[styles.statsCard, { backgroundColor: primary }]}>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <View style={styles.statIcon}>
                  <Ionicons name="people" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.statNumber}>50K+</ThemedText>
                <ThemedText style={styles.statLabel}>Happy Customers</ThemedText>
              </View>

              <View style={styles.statItem}>
                <View style={styles.statIcon}>
                  <Ionicons name="location" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.statNumber}>200+</ThemedText>
                <ThemedText style={styles.statLabel}>Partner Pharmacies</ThemedText>
              </View>

              <View style={styles.statItem}>
                <View style={styles.statIcon}>
                  <Ionicons name="time" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.statNumber}>15 min</ThemedText>
                <ThemedText style={styles.statLabel}>Average Delivery</ThemedText>
              </View>

              <View style={styles.statItem}>
                <View style={styles.statIcon}>
                  <Ionicons name="star" size={24} color="#fff" />
                </View>
                <ThemedText style={styles.statNumber}>4.9★</ThemedText>
                <ThemedText style={styles.statLabel}>User Rating</ThemedText>
              </View>
            </View>
          </View>

          {/* Get Started Button */}
          <Pressable
            style={({ pressed }) => [
              styles.getStartedButton,
              { backgroundColor: pressed ? '#059669' : primary }
            ]}
            onPress={handleGetStarted}
          >
            <ThemedText style={styles.getStartedButtonText}>Get Started Now</ThemedText>
          </Pressable>

          {/* Footer */}
          <View style={styles.footer}>
            <ThemedText style={[styles.footerText, { color: subtle }]}>
              © 2024 MediBit. All rights reserved.
            </ThemedText>
          </View>
        </Animated.View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 8,
  },
  taglineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tagline: {
    fontSize: 14,
  },
  messageSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headline: {
    fontSize: 40,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 48,
  },
  headlinePrimary: {
    color: '#1F2937',
  },
  headlineSecondary: {
    color: '#10B981',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  videoicon: {
    alignItems: 'center',
    marginBottom: 8,
  },
  videoButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 8,
  },
  playIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoText: {
    fontSize: 14,
  },
  featureCards: {
    width: '100%',
    marginBottom: 40,
    gap: 16,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  availableBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  availableText: {
    fontSize: 12,
    fontWeight: '600',
  },

  testimonialsSection: {
    marginBottom: 32,
  },
  testimonialsTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 24,
  },
  testimonialCard: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 4,
  },
  testimonialText: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  testimonialAuthor: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  testimonialLocation: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  testimonialIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statsCard: {
    width: '100%',
    padding: 24,
    borderRadius: 16,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 20,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
  },
  getStartedButton: {
    width: '100%',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  getStartedButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
  },
});

