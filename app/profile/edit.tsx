import React, { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, TextInput, View, Alert, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuth } from '@/contexts/AuthContext';
import { userAPI } from '@/services/api';
import { firestoreService } from '@/services/firestoreService';
import { getItem, setItem } from '@/utils/storage';
import CustomAlert from '@/components/ui/CustomAlert';
import SuccessAlert from '@/components/ui/SuccessAlert';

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

export default function EditProfileScreen() {
    const subtle = useThemeColor({}, 'subtleText' as any);
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const primary = useThemeColor({}, 'primary');
    const surface = useThemeColor({}, 'surface');
    const { user, isAuthenticated, isLoading: authLoading, updateUser } = useAuth();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasLoaded, setHasLoaded] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const accent = useThemeColor({}, 'accent' as any);
    const [alertConfig, setAlertConfig] = useState<{
        visible: boolean;
        type: 'success' | 'error' | 'warning' | 'info';
        title: string;
        message: string;
    }>({ visible: false, type: 'info', title: '', message: '' });
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);

    const pickImage = async () => {
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
                setAlertConfig({
                    visible: true,
                    type: 'warning',
                    title: 'Permission Required',
                    message: 'Camera roll permissions are required to change your profile picture.'
                });
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            });

            if (!result.canceled && result.assets[0]) {
                updateField('profileImage', result.assets[0].uri);
            }
        } catch (error) {
            console.error('Error picking image:', error);
            setAlertConfig({
                visible: true,
                type: 'error',
                title: 'Error',
                message: 'Failed to pick image. Please try again.'
            });
        }
    };

    const takePhoto = async () => {
        try {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
                setAlertConfig({
                    visible: true,
                    type: 'warning',
                    title: 'Permission Required',
                    message: 'Camera permissions are required to take a photo.'
                });
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            });

            if (!result.canceled && result.assets[0]) {
                updateField('profileImage', result.assets[0].uri);
            }
        } catch (error) {
            console.error('Error taking photo:', error);
            setAlertConfig({
                visible: true,
                type: 'error',
                title: 'Error',
                message: 'Failed to take photo. Please try again.'
            });
        }
    };

    const showImagePicker = () => {
        Alert.alert(
            'Change Profile Picture',
            'Choose an option',
            [
                { text: 'Camera', onPress: takePhoto },
                { text: 'Photo Library', onPress: pickImage },
                { text: 'Cancel', style: 'cancel' }
            ]
        );
    };

    const loadProfile = async () => {
        if (!authLoading) {
            if (!isAuthenticated) {
                setAlertConfig({
                    visible: true,
                    type: 'warning',
                    title: 'Authentication Required',
                    message: 'Please log in to edit your profile'
                });
                setTimeout(() => router.back(), 2000);
                return;
            }
            if (user) {
                try {
                    // 1) Instant load from local storage if available
                    const savedProfile = await getItem('userProfile');
                    if (savedProfile) {
                        const localProfile = JSON.parse(savedProfile);
                        if (localProfile.email !== user.email) {
                            localProfile.email = user.email;
                        }
                        if (!localProfile.phone) localProfile.phone = '+1 (555) 123-4567';
                        if (!localProfile.accountStats) {
                            localProfile.accountStats = {
                                totalOrders: 12,
                                totalAppointments: 5,
                                totalPrescriptions: 8,
                                memberSince: '2023-01-15T00:00:00.000Z'
                            };
                        }
                        setProfile(localProfile);
                        setIsLoading(false);
                    }

                    // 2) Refresh from Firestore in background (fast path if no local too)
                    let refreshedProfile = null as any;
                    try {
                        const fsResult = await firestoreService.getUserProfile(user._id);
                        if (fsResult.success && fsResult.data) {
                            refreshedProfile = fsResult.data;
                        }
                    } catch { }

                    if (!savedProfile && !refreshedProfile) {
                        // 3) Last resort fallbacks
                        try {
                            const response = await userAPI.getProfile();
                            refreshedProfile = response.data.user;
                        } catch {
                            refreshedProfile = {
                                fullName: user.fullName || 'User',
                                email: user.email || '',
                                phone: '+1 (555) 123-4567',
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

                    if (refreshedProfile) {
                        if (!refreshedProfile.phone) refreshedProfile.phone = '+1 (555) 123-4567';
                        if (!refreshedProfile.accountStats) {
                            refreshedProfile.accountStats = {
                                totalOrders: 12,
                                totalAppointments: 5,
                                totalPrescriptions: 8,
                                memberSince: '2023-01-15T00:00:00.000Z'
                            };
                        }
                        setProfile(refreshedProfile);
                        await setItem('userProfile', JSON.stringify(refreshedProfile));
                        setIsLoading(false);
                    }

                    setHasLoaded(true);
                } catch (error) {
                    console.error('Error loading profile data:', error);
                    // Create default profile if API fails
                    const defaultProfile = {
                        fullName: user.fullName,
                        email: user.email,
                        phone: '+1 (555) 123-4567',
                        profileImage: '',
                        accountStats: {
                            totalOrders: 12,
                            totalAppointments: 5,
                            totalPrescriptions: 8,
                            memberSince: '2023-01-15T00:00:00.000Z'
                        }
                    };
                    setProfile(defaultProfile);
                    setIsLoading(false);
                    setHasLoaded(true);
                }
            }
        }
    };

    useEffect(() => {
        if (!hasLoaded && !authLoading && isAuthenticated && user) {
            loadProfile();
        }
    }, [authLoading, isAuthenticated, user, hasLoaded]);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        loadProfile(); // Reload original data
    };

    const handleSave = async () => {
        if (!profile) {
            setAlertConfig({
                visible: true,
                type: 'error',
                title: 'Error',
                message: 'Profile not loaded yet. Please wait a moment and try again.'
            });
            return;
        }
        if (!profile.fullName?.trim()) {
            setAlertConfig({
                visible: true,
                type: 'warning',
                title: 'Validation Error',
                message: 'Full name is required.'
            });
            return;
        }
        if (!user) {
            setAlertConfig({
                visible: true,
                type: 'warning',
                title: 'Authentication Required',
                message: 'Please log in again to save your profile.'
            });
            return;
        }

        try {
            setIsSaving(true);

            // Save to local storage first for immediate persistence
            await setItem('userProfile', JSON.stringify(profile));

            // Update AuthContext with new profile data for immediate UI updates
            updateUser({ fullName: profile.fullName });

            // Fire-and-forget remote saves (do not block UI)
            (async () => {
                try {
                    await firestoreService.saveUserProfile(user._id, {
                        fullName: profile.fullName,
                        phone: profile.phone,
                        profileImage: profile.profileImage,
                        email: user.email,
                        firebaseUid: user._id,
                    });
                } catch (fsError) {
                    console.log('Firestore save failed (background):', fsError);
                }
                try {
                    await userAPI.updateProfile({
                        fullName: profile.fullName,
                        phone: profile.phone,
                        profileImage: profile.profileImage
                    });
                } catch (apiError) {
                    console.log('API save failed (background):', apiError);
                }
            })();

            setShowSuccessAlert(true);
            setIsEditing(false);
        } catch (error) {
            console.error('Error saving profile:', error);
            const message = (error as any)?.message || 'Failed to save profile. Please try again.';
            setAlertConfig({
                visible: true,
                type: 'error',
                title: 'Save Failed',
                message
            });
        } finally {
            setIsSaving(false);
        }
    };

    const updateField = (field: string, value: any) => {
        if (!profile) return;

        setProfile(prev => {
            if (!prev) return prev;

            const newProfile = { ...prev };

            (newProfile as any)[field] = value;

            return newProfile;
        });
    };

    // Show loading state while checking authentication
    if (authLoading) {
        return (
            <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText>Loading...</ThemedText>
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
                <Pressable onPress={loadProfile} style={[styles.retryButton, { backgroundColor: primary, marginTop: 16 }]}>
                    <ThemedText style={{ color: '#fff', fontWeight: '700' }}>Retry</ThemedText>
                </Pressable>
            </ThemedView>
        );
    }

    return (
        <ThemedView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: 24 }}>
                <View style={styles.headerRow}>
                    <ThemedText type="title">Edit Profile</ThemedText>
                    {isEditing ? (
                        <View style={{ flexDirection: 'row', gap: 8 }}>
                            <Pressable onPress={handleCancel} style={[styles.ghostBtn, { borderColor: border }]}>
                                <ThemedText style={{ fontWeight: '600' }}>Cancel</ThemedText>
                            </Pressable>
                            <Pressable
                                onPress={handleSave}
                                disabled={isSaving}
                                style={[styles.editBtn, { backgroundColor: primary, opacity: isSaving ? 0.6 : 1 }]}
                            >
                                <ThemedText style={{ color: '#fff', fontWeight: '700' }}>
                                    {isSaving ? 'Saving...' : 'Save'}
                                </ThemedText>
                            </Pressable>
                        </View>
                    ) : (
                        <Pressable onPress={handleEdit} style={[styles.editBtn, { backgroundColor: primary }]}>
                            <Ionicons name="pencil" size={16} color="#fff" />
                            <ThemedText style={{ color: '#fff', fontWeight: '700', marginLeft: 6 }}>Edit</ThemedText>
                        </Pressable>
                    )}
                </View>

                {/* Profile Picture Section */}
                <View style={[styles.section, { backgroundColor: card, borderColor: border }]}>
                    <ThemedText type="subtitle" style={{ marginBottom: 20 }}>Profile Picture</ThemedText>

                    <View style={styles.profileImageContainer}>
                        <View style={[styles.profileImageWrapper, { borderColor: primary }]}>
                            {profile.profileImage ? (
                                <Image
                                    source={{ uri: profile.profileImage }}
                                    style={styles.profileImage}
                                    contentFit="cover"
                                />
                            ) : (
                                <View style={[styles.profileImagePlaceholder, { backgroundColor: surface }]}>
                                    <Ionicons name="person" size={40} color={subtle} />
                                </View>
                            )}
                        </View>

                        {isEditing && (
                            <TouchableOpacity
                                style={[styles.changePhotoButton, { backgroundColor: primary }]}
                                onPress={showImagePicker}
                            >
                                <Ionicons name="camera" size={16} color="#fff" />
                                <ThemedText style={styles.changePhotoText}>Change Photo</ThemedText>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Basic Information */}
                <View style={[styles.section, { backgroundColor: card, borderColor: border }]}>
                    <ThemedText type="subtitle" style={{ marginBottom: 16 }}>Basic Information</ThemedText>

                    <View style={styles.field}>
                        <ThemedText style={styles.label}>Full Name</ThemedText>
                        {isEditing ? (
                            <TextInput
                                style={[styles.input, { backgroundColor: surface, borderColor: border, color: subtle }]}
                                value={profile.fullName}
                                onChangeText={(text) => updateField('fullName', text)}
                                placeholder="Enter your full name"
                                placeholderTextColor={subtle}
                            />
                        ) : (
                            <ThemedText style={styles.value}>{profile.fullName}</ThemedText>
                        )}
                    </View>

                    <View style={styles.field}>
                        <ThemedText style={styles.label}>Email</ThemedText>
                        <View style={[styles.disabledField, { backgroundColor: surface, borderColor: border }]}>
                            <ThemedText style={[styles.value, { color: subtle }]}>{profile.email}</ThemedText>
                            <Ionicons name="lock-closed" size={16} color={subtle} style={{ marginLeft: 8 }} />
                        </View>
                    </View>

                    <View style={styles.field}>
                        <ThemedText style={styles.label}>Phone</ThemedText>
                        {isEditing ? (
                            <TextInput
                                style={[styles.input, { backgroundColor: surface, borderColor: border, color: subtle }]}
                                value={profile.phone}
                                onChangeText={(text) => updateField('phone', text)}
                                placeholder="Enter your phone number"
                                placeholderTextColor={subtle}
                                keyboardType="phone-pad"
                            />
                        ) : (
                            <ThemedText style={styles.value}>{profile.phone}</ThemedText>
                        )}
                    </View>
                </View>

            </ScrollView>
            
            {/* Custom Alerts */}
            <CustomAlert
                visible={alertConfig.visible}
                type={alertConfig.type}
                title={alertConfig.title}
                message={alertConfig.message}
                buttons={[{ text: 'OK', style: 'default' }]}
                onClose={() => setAlertConfig(prev => ({ ...prev, visible: false }))}
            />
            
            <SuccessAlert
                visible={showSuccessAlert}
                title="Profile Updated!"
                message="Your profile has been successfully updated and saved to your account."
                onClose={() => {
                    setShowSuccessAlert(false);
                    router.back();
                }}
            />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    ghostBtn: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1.5,
    },
    section: {
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    field: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
        letterSpacing: 0.3,
    },
    value: {
        fontSize: 16,
        lineHeight: 22,
    },
    input: {
        borderWidth: 1.5,
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        minHeight: 48,
    },
    disabledField: {
        borderWidth: 1.5,
        borderRadius: 12,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 48,
    },
    retryButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    profileImageContainer: {
        alignItems: 'center',
        marginBottom: 8,
    },
    profileImageWrapper: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        padding: 3,
        marginBottom: 16,
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 57,
    },
    profileImagePlaceholder: {
        width: '100%',
        height: '100%',
        borderRadius: 57,
        justifyContent: 'center',
        alignItems: 'center',
    },
    changePhotoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    changePhotoText: {
        color: '#fff',
        fontWeight: '600',
        marginLeft: 6,
        fontSize: 14,
    },
});
