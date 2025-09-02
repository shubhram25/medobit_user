import React, { useEffect, useState, useCallback } from 'react';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, View, Alert, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { userAPI } from '@/services/api';
import { firestoreService } from '@/services/firestoreService';
import { getItem, setItem } from '@/utils/storage';
import { BiometricAuthService } from '@/services/biometricAuth';
import LogoutAlert from '@/components/ui/LogoutAlert';
import CustomAlert from '@/components/ui/CustomAlert';

interface UserProfile {
    fullName: string;
    email: string;
    phone: string;
    profileImage: string;
    accountStats: {
        totalOrders: number;
        totalAppointments: number;
        totalPrescriptions: number;
        memberSince: string;
    };
}

export default function ProfileScreen() {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const primary = useThemeColor({}, 'primary');
    const surface = useThemeColor({}, 'surface');
    const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
    const { theme, isDark, changeTheme } = useTheme();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [biometricAvailable, setBiometricAvailable] = useState(false);
    const [biometricEnabled, setBiometricEnabled] = useState(false);
    const [biometricType, setBiometricType] = useState<string>('');
    const [showLogoutAlert, setShowLogoutAlert] = useState(false);
    const [alertConfig, setAlertConfig] = useState<{
        visible: boolean;
        type: 'success' | 'error' | 'warning' | 'info';
        title: string;
        message: string;
    }>({ visible: false, type: 'info', title: '', message: '' });

    const loadProfileData = async () => {
        console.log('ProfileScreen: Loading profile data - isAuthenticated:', isAuthenticated, 'user:', user);
        if (isAuthenticated && user) {
            try {
                setIsLoading(true);
                // Try to load saved profile data from local storage first
                const savedProfile = await getItem('userProfile');
                console.log('ProfileScreen: Saved profile from storage:', savedProfile ? 'exists' : 'not found');
                let profileData;

                if (savedProfile) {
                    const rawProfileData = JSON.parse(savedProfile);
                    console.log('ProfileScreen: Parsed profile data:', rawProfileData);

                    // Clean up profile data structure - remove address and other unwanted fields
                    profileData = {
                        fullName: rawProfileData.fullName || user.fullName,
                        email: rawProfileData.email || user.email,
                        phone: rawProfileData.phone || user.phone || '+1 (555) 123-4567',
                        profileImage: rawProfileData.profileImage || '',
                        accountStats: rawProfileData.accountStats || {
                            totalOrders: 0,
                            totalAppointments: 0,
                            totalPrescriptions: 0,
                            memberSince: new Date().toISOString()
                        }
                    } as UserProfile;

                    // Update email from AuthContext if it's different
                    if (profileData.email !== user.email) {
                        profileData.email = user.email;
                    }
                } else {
                    // Try to fetch from Firestore first, then API as fallback
                    try {
                        const firestoreProfile = await firestoreService.getUserProfile(user._id);
                        if (firestoreProfile.success && firestoreProfile.data) {
                            profileData = firestoreProfile.data;
                        } else {
                            // Fallback to API if Firestore doesn't have data
                            const response = await userAPI.getProfile();
                            const apiData = response.data.user;

                            // Clean API data structure
                            profileData = {
                                fullName: apiData.fullName || user.fullName,
                                email: apiData.email || user.email,
                                phone: apiData.phone || user.phone || '+1 (555) 123-4567',
                                profileImage: apiData.profileImage || '',
                                accountStats: apiData.accountStats || {
                                    totalOrders: 0,
                                    totalAppointments: 0,
                                    totalPrescriptions: 0,
                                    memberSince: new Date().toISOString()
                                }
                            };
                        }
                    } catch (apiError) {
                        console.warn('Both Firestore and API profile fetch failed, using default profile:', apiError);
                        // Create default profile from user data if both fail
                        profileData = {
                            fullName: user.fullName,
                            email: user.email,
                            phone: user.phone || '+1 (555) 123-4567',
                            profileImage: '',
                            accountStats: {
                                totalOrders: 0,
                                totalAppointments: 0,
                                totalPrescriptions: 0,
                                memberSince: new Date().toISOString()
                            }
                        };
                    }
                }

                // Ensure all required fields exist with defaults if missing
                if (!profileData.phone) profileData.phone = user.phone || '+1 (555) 123-4567';
                if (!profileData.accountStats) {
                    profileData.accountStats = {
                        totalOrders: 24,
                        totalAppointments: 8,
                        totalPrescriptions: 5,
                        memberSince: '2023-01-15T00:00:00.000Z'
                    };
                }

                console.log('ProfileScreen: Setting profile data:', profileData);
                setProfile({
                    fullName: profileData.fullName || '',
                    email: profileData.email || '',
                    phone: profileData.phone || '',
                    profileImage: profileData.profileImage || '',
                    accountStats: profileData.accountStats || {
                        totalOrders: 0,
                        totalAppointments: 0,
                        totalPrescriptions: 0,
                        memberSince: new Date().toISOString()
                    }
                });
            } catch (error) {
                console.error('ProfileScreen: Error loading profile data:', error);
                // Create default profile if everything fails
                if (user) {
                    const defaultProfile = {
                        fullName: user.fullName,
                        email: user.email,
                        phone: user.phone || '+1 (555) 123-4567',
                        profileImage: '',
                        accountStats: {
                            totalOrders: 24,
                            totalAppointments: 8,
                            totalPrescriptions: 5,
                            memberSince: '2023-01-15T00:00:00.000Z'
                        }
                    };
                    console.log('ProfileScreen: Setting default profile:', defaultProfile);
                    setProfile(defaultProfile);
                }
            } finally {
                setIsLoading(false);
            }
        } else {
            console.log('ProfileScreen: Not loading profile - isAuthenticated:', isAuthenticated, 'user exists:', !!user);
        }
    };

    useEffect(() => {
        console.log('ProfileScreen: useEffect triggered - isAuthenticated:', isAuthenticated, 'user:', user);
        if (isAuthenticated && user) {
            loadProfileData();
            checkBiometricCapability();
        }
    }, [isAuthenticated, user]);

    const checkBiometricCapability = async () => {
        const capability = await BiometricAuthService.checkBiometricCapability();
        setBiometricAvailable(capability.isAvailable && capability.isEnrolled);

        if (capability.isAvailable && capability.isEnrolled) {
            const typeName = BiometricAuthService.getBiometricTypeName(capability.supportedTypes);
            setBiometricType(typeName);

            // Check if biometric is currently enabled
            const isEnabled = await BiometricAuthService.isBiometricEnabled();
            setBiometricEnabled(isEnabled);
        }
    };

    // Reload profile data when screen comes into focus
    useFocusEffect(
        React.useCallback(() => {
            if (isAuthenticated && user) {
                loadProfileData();
            }
        }, [isAuthenticated, user])
    );

    const handleThemeToggle = async () => {
        const newTheme = isDark ? 'light' : 'dark';
        await changeTheme(newTheme);
    };

    const handleBiometricToggle = async (value: boolean) => {
        try {
            if (value) {
                // Enabling biometric login
                const authResult = await BiometricAuthService.authenticateWithBiometrics();
                if (!authResult.success) {
                    throw new Error(authResult.error || 'Authentication failed');
                }

                // Get the current auth token
                const authToken = await getItem('authToken');
                if (!authToken || !user?.email) {
                    throw new Error('No authentication token found. Please log in again.');
                }

                // Store credentials first
                const storeSuccess = await BiometricAuthService.storeBiometricCredentials(
                    user.email,
                    authToken
                );

                if (!storeSuccess) {
                    throw new Error('Failed to store biometric credentials');
                }

                // Then enable biometric login
                const enableSuccess = await BiometricAuthService.setBiometricEnabled(true);
                if (!enableSuccess) {
                    // If enabling fails, clean up the stored credentials
                    await BiometricAuthService.clearBiometricCredentials();
                    throw new Error('Failed to enable biometric login');
                }

                // Persist to Firestore
                try {
                    await firestoreService.saveUserProfile(user._id, {
                        updatedAt: new Date().toISOString(),
                    });
                } catch (e) {
                    console.warn('Failed to persist biometric enable to Firestore:', e);
                }

                // Update UI state
                setBiometricEnabled(true);
                setAlertConfig({
                    visible: true,
                    type: 'success',
                    title: 'Success',
                    message: `${biometricType} login has been enabled.`
                });
            } else {
                // Disabling biometric login
                const success = await BiometricAuthService.setBiometricEnabled(false);
                if (!success) {
                    throw new Error('Failed to disable biometric login');
                }

                // Clear stored credentials
                await BiometricAuthService.clearBiometricCredentials();

                // Persist to Firestore
                if (user) {
                    try {
                        await firestoreService.saveUserProfile(user._id, {
                            updatedAt: new Date().toISOString(),
                        });
                    } catch (e) {
                        console.warn('Failed to persist biometric disable to Firestore:', e);
                    }
                }

                // Update UI state
                setBiometricEnabled(false);
                setAlertConfig({
                    visible: true,
                    type: 'success',
                    title: 'Success',
                    message: `${biometricType} login has been disabled.`
                });
            }
        } catch (error) {
            console.error('Error in biometric toggle:', error);
            setAlertConfig({
                visible: true,
                type: 'error',
                title: 'Error',
                message: 'An unexpected error occurred. Please try again.'
            });
            // Reset to previous state on error
            setBiometricEnabled(!value);
        }
    };

    const handleLogout = async () => {
        setShowLogoutAlert(true);
    };

    const confirmLogout = async () => {
        try {
            // Preserve biometric credentials on logout so biometric login can be used later
            await logout(router);
            setProfile(null);
            // Remove manual navigation - logout function will handle it
        } catch (error) {
            console.error('Logout error:', error);
            setAlertConfig({
                visible: true,
                type: 'error',
                title: 'Logout Error',
                message: 'An error occurred while signing out. Please try again.'
            });
        }
        setShowLogoutAlert(false);
    };

    // Show loading state while checking authentication
    if (authLoading) {
        return (
            <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText>Loading...</ThemedText>
            </ThemedView>
        );
    }

    // Show login prompt if not authenticated
    if (!isAuthenticated) {
        return (
            <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                <Ionicons name="person-circle-outline" size={80} color={subtle} />
                <ThemedText type="title" style={{ marginTop: 16, textAlign: 'center' }}>
                    Welcome to MediBit
                </ThemedText>
                <ThemedText style={{ marginTop: 8, textAlign: 'center', color: subtle }}>
                    Please log in to view your profile and access all features
                </ThemedText>
                <Pressable
                    style={[styles.loginButton, { backgroundColor: primary, marginTop: 24 }]}
                    onPress={() => router.push('/login')}
                >
                    <ThemedText style={{ color: '#fff', fontWeight: '700' }}>Log In</ThemedText>
                </Pressable>
            </ThemedView>
        );
    }

    // Show loading state while loading profile
    if (isLoading) {
        return (
            <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText>Loading profile...</ThemedText>
            </ThemedView>
        );
    }

    // Show error state if profile failed to load
    if (!profile) {
        return (
            <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText>Failed to load profile</ThemedText>
                <Pressable onPress={loadProfileData} style={[styles.retryButton, { backgroundColor: primary, marginTop: 16 }]}>
                    <ThemedText style={{ color: '#fff', fontWeight: '700' }}>Retry</ThemedText>
                </Pressable>
            </ThemedView>
        );
    }

    const formatMemberSince = (dateString: string) => {
        const date = new Date(dateString);
        const month = date.toLocaleDateString('en-US', { month: 'long' });
        const year = date.getFullYear();
        return `${month} ${year}`;
    };

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: 24 }}>
                {/* Header */}
                <View style={styles.header}>
                    <Pressable onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={subtle} />
                    </Pressable>
                    <View style={styles.headerText}>
                        <ThemedText type="title" style={styles.headerTitle}>Profile</ThemedText>
                        <ThemedText style={[styles.headerSubtitle, { color: subtle }]}>
                            Manage your account and preferences
                        </ThemedText>
                    </View>
                </View>

                {/* User Info Card */}
                <View style={[styles.userCard, { backgroundColor: card, borderColor: border }]}>
                    <View style={styles.userCardContent}>
                        <View style={styles.profileImageContainer}>
                            {profile.profileImage ? (
                                <Image source={{ uri: profile.profileImage }} style={styles.profileImage} />
                            ) : (
                                <View style={[styles.profileImagePlaceholder, { backgroundColor: surface }]}>
                                    <Ionicons name="person" size={32} color={subtle} />
                                </View>
                            )}
                        </View>
                        <View style={styles.userInfo}>
                            <ThemedText type="title" style={styles.userName}>{profile.fullName}</ThemedText>
                            <View style={styles.userDetails}>
                                <View style={styles.detailRow}>
                                    <Ionicons name="mail-outline" size={16} color={subtle} />
                                    <ThemedText style={[styles.detailText, { color: subtle }]}>{profile.email}</ThemedText>
                                </View>
                                <View style={styles.detailRow}>
                                    <Ionicons name="call-outline" size={16} color={subtle} />
                                    <ThemedText style={[styles.detailText, { color: subtle }]}>{profile.phone}</ThemedText>
                                </View>
                            </View>
                        </View>
                        <TouchableOpacity
                            onPress={() => router.push('/profile/edit')}
                            style={[styles.editButton, { backgroundColor: primary }]}
                        >
                            <Ionicons name="pencil" size={16} color="#fff" />
                        </TouchableOpacity>
                    </View>
                    <View style={[styles.memberBadge, { backgroundColor: primary }]}>
                        <ThemedText style={styles.memberText}>Member since {formatMemberSince(profile.accountStats.memberSince)}</ThemedText>
                    </View>
                </View>

                {/* Stats Cards */}
                <View style={styles.statsContainer}>
                    <View style={[styles.statCard, { backgroundColor: card, borderColor: border }]}>
                        <ThemedText type="title" style={[styles.statNumber, { color: primary }]}>
                            {profile.accountStats.totalOrders}
                        </ThemedText>
                        <ThemedText style={[styles.statLabel, { color: subtle }]}>Total Orders</ThemedText>
                        <View style={[styles.statBadge, { backgroundColor: primary }]}>
                            <ThemedText style={styles.statBadgeText}>2 Active</ThemedText>
                        </View>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: card, borderColor: border }]}>
                        <ThemedText type="title" style={[styles.statNumber, { color: primary }]}>
                            {profile.accountStats.totalAppointments}
                        </ThemedText>
                        <ThemedText style={[styles.statLabel, { color: subtle }]}>Appointments</ThemedText>
                        <View style={[styles.statBadge, { backgroundColor: primary }]}>
                            <ThemedText style={styles.statBadgeText}>1 Upcoming</ThemedText>
                        </View>
                    </View>
                </View>

                {/* Account & Orders Section */}
                <View style={styles.section}>
                    <ThemedText type="subtitle" style={styles.sectionTitle}>Account & Orders</ThemedText>

                    <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]} onPress={() => router.push('/profile/orders')}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="cube-outline" size={20} color={subtle} />
                            <View style={styles.menuItemText}>
                                <ThemedText style={styles.menuItemTitle}>My Orders</ThemedText>
                                <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>Track your medicine orders</ThemedText>
                            </View>
                        </View>
                        <View style={styles.menuItemRight}>
                            <View style={[styles.menuBadge, { backgroundColor: primary }]}>
                                <ThemedText style={styles.menuBadgeText}>2</ThemedText>
                            </View>
                            <Ionicons name="chevron-forward" size={16} color={subtle} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]} onPress={() => router.push('/profile/appointments')}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="calendar-outline" size={20} color={subtle} />
                            <View style={styles.menuItemText}>
                                <ThemedText style={styles.menuItemTitle}>My Appointments</ThemedText>
                                <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>View booked doctor appointments</ThemedText>
                            </View>
                        </View>
                        <View style={styles.menuItemRight}>
                            <View style={[styles.menuBadge, { backgroundColor: primary }]}>
                                <ThemedText style={styles.menuBadgeText}>1</ThemedText>
                            </View>
                            <Ionicons name="chevron-forward" size={16} color={subtle} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]} onPress={() => router.push('/profile/prescriptions')}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="document-text-outline" size={20} color={subtle} />
                            <View style={styles.menuItemText}>
                                <ThemedText style={styles.menuItemTitle}>Saved Prescriptions</ThemedText>
                                <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>Manage family prescriptions</ThemedText>
                            </View>
                        </View>
                        <View style={styles.menuItemRight}>
                            <View style={[styles.menuBadge, { backgroundColor: '#9CA3AF' }]}>
                                <ThemedText style={styles.menuBadgeText}>5</ThemedText>
                            </View>
                            <Ionicons name="chevron-forward" size={16} color={subtle} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Settings & Support Section */}
                <View style={styles.section}>
                    <ThemedText type="subtitle" style={styles.sectionTitle}>Settings & Support</ThemedText>

                    <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]} onPress={() => { }}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="notifications-outline" size={20} color={subtle} />
                            <View style={styles.menuItemText}>
                                <ThemedText style={styles.menuItemTitle}>Notifications</ThemedText>
                                <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>Manage your notifications</ThemedText>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={16} color={subtle} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]} onPress={() => { }}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="people-outline" size={20} color={subtle} />
                            <View style={styles.menuItemText}>
                                <ThemedText style={styles.menuItemTitle}>Family Members</ThemedText>
                                <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>Manage family profiles</ThemedText>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={16} color={subtle} />
                    </TouchableOpacity>

                    {biometricAvailable && (
                        <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]}>
                            <View style={styles.menuItemLeft}>
                                <Ionicons name="finger-print-outline" size={20} color={subtle} />
                                <View style={styles.menuItemText}>
                                    <ThemedText style={styles.menuItemTitle}>{biometricType} Login</ThemedText>
                                    <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>Use {biometricType} to sign in</ThemedText>
                                </View>
                            </View>
                            <Switch
                                value={biometricEnabled}
                                onValueChange={handleBiometricToggle}
                                trackColor={{ false: border, true: primary }}
                                thumbColor={biometricEnabled ? '#fff' : '#f4f3f4'}
                            />
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity style={[styles.menuItem, { backgroundColor: card, borderColor: border }]} onPress={handleThemeToggle}>
                        <View style={styles.menuItemLeft}>
                            <Ionicons name="moon-outline" size={20} color={subtle} />
                            <View style={styles.menuItemText}>
                                <ThemedText style={styles.menuItemTitle}>Dark Mode</ThemedText>
                                <ThemedText style={[styles.menuItemSubtitle, { color: subtle }]}>Toggle dark/light theme</ThemedText>
                            </View>
                        </View>
                        <Switch
                            value={isDark}
                            onValueChange={handleThemeToggle}
                            trackColor={{ false: border, true: primary }}
                            thumbColor={isDark ? '#fff' : '#f4f3f4'}
                        />
                    </TouchableOpacity>
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.signOutButton} onPress={handleLogout}>
                    <ThemedText style={styles.signOutText}>Logout</ThemedText>
                    <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
                </TouchableOpacity>
            </ScrollView>
            
            {/* Custom Alerts */}
            <LogoutAlert
                visible={showLogoutAlert}
                onConfirm={confirmLogout}
                onCancel={() => setShowLogoutAlert(false)}
            />
            
            <CustomAlert
                visible={alertConfig.visible}
                type={alertConfig.type}
                title={alertConfig.title}
                message={alertConfig.message}
                buttons={[{ text: 'OK', style: 'default' }]}
                onClose={() => setAlertConfig(prev => ({ ...prev, visible: false }))}
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    backButton: {
        marginRight: 16,
    },
    headerText: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
    },
    headerSubtitle: {
        fontSize: 14,
        marginTop: 2,
    },
    userCard: {
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 16,
        overflow: 'hidden',
    },
    userCardContent: {
        padding: 16,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    profileImageContainer: {
        marginRight: 16,
    },
    profileImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    profileImagePlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
    },
    editButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    userDetails: {
        gap: 4,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    detailText: {
        fontSize: 14,
        flex: 1,
    },
    memberBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        alignItems: 'center',
    },
    memberText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        borderRadius: 12,
        borderWidth: 1,
        padding: 16,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        marginBottom: 8,
    },
    statBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
    },
    statBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 8,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    menuItemText: {
        marginLeft: 12,
        flex: 1,
    },
    menuItemTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    menuItemSubtitle: {
        fontSize: 12,
    },
    menuItemRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    menuBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
        minWidth: 20,
        alignItems: 'center',
    },
    menuBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    signOutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        backgroundColor: '#DC2626',
        borderWidth: 1,
        borderColor: '#DC2626',
        shadowColor: '#DC2626',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    signOutText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    loginButton: {
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 8,
    },
    retryButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
});
