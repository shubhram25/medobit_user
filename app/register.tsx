import React, { useState, useCallback, useEffect } from 'react';
import { View, TextInput, Pressable, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterScreen() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: 'USA'
        }
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isComponentMounted, setIsComponentMounted] = useState(false);

    const { register, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const primary = useThemeColor({}, 'primary');
    const text = useThemeColor({}, 'text');
    const subtle = useThemeColor({}, 'subtleText' as any);

    // Ensure component stays mounted
    useEffect(() => {
        setIsComponentMounted(true);
        return () => setIsComponentMounted(false);
    }, []);

    const handleRegister = useCallback(async () => {
        if (!isComponentMounted) return;

        if (!formData.fullName || !formData.email || !formData.password) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters long');
            return;
        }

        setIsLoading(true);
        try {
            const success = await register(formData);
            if (success && isComponentMounted) {
                // Add a small delay to ensure the component is still mounted
                setTimeout(() => {
                    if (isComponentMounted) {
                        router.replace('/(tabs)');
                    }
                }, 100);
            } else if (isComponentMounted) {
                Alert.alert('Error', 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Registration error:', error);
            if (isComponentMounted) {
                Alert.alert('Error', 'Registration failed. Please try again.');
            }
        } finally {
            if (isComponentMounted) {
                setIsLoading(false);
            }
        }
    }, [formData, register, router, isComponentMounted]);

    const updateFormData = useCallback((field: string, value: string) => {
        if (!isComponentMounted) return;

        if (field.includes('.')) {
            const [parent, child] = field.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...(prev[parent as keyof typeof prev] as any),
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [field]: value }));
        }
    }, [isComponentMounted]);

    const handleLoginPress = useCallback(() => {
        if (isComponentMounted) {
            router.push('/login');
        }
    }, [router, isComponentMounted]);

    const togglePasswordVisibility = useCallback(() => {
        if (isComponentMounted) {
            setShowPassword(prev => !prev);
        }
    }, [isComponentMounted]);

    const toggleConfirmPasswordVisibility = useCallback(() => {
        if (isComponentMounted) {
            setShowConfirmPassword(prev => !prev);
        }
    }, [isComponentMounted]);

    // Don't render if auth is still loading or component is not mounted
    if (authLoading || !isComponentMounted) {
        return (
            <ThemedView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ThemedText style={styles.loadingText}>Loading...</ThemedText>
                </View>
            </ThemedView>
        );
    }

    return (
        <ThemedView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    bounces={true}
                >
                    {/* Logo and Welcome */}
                    <View style={styles.logoSection}>
                        <View style={[styles.logoContainer, { backgroundColor: primary }]}>
                            <Ionicons name="heart" size={32} color="#fff" />
                        </View>
                        <ThemedText style={styles.welcomeTitle}>Create Account</ThemedText>
                        <ThemedText style={[styles.welcomeSubtitle, { color: subtle }]}>
                            Join Medobit and get started with fast medicine delivery
                        </ThemedText>
                    </View>

                    {/* Registration Form */}
                    <View style={styles.formContainer}>
                        <View style={styles.inputGroup}>
                            <ThemedText style={styles.label}>Full Name *</ThemedText>
                            <View style={[styles.inputContainer, { backgroundColor: card, borderColor: border }]}>
                                <Ionicons name="person-outline" size={20} color={subtle} style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { color: text }]}
                                    value={formData.fullName}
                                    onChangeText={(value) => updateFormData('fullName', value)}
                                    placeholder="Enter your full name"
                                    placeholderTextColor={subtle}
                                    autoCapitalize="words"
                                    returnKeyType="next"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <ThemedText style={styles.label}>Email Address *</ThemedText>
                            <View style={[styles.inputContainer, { backgroundColor: card, borderColor: border }]}>
                                <Ionicons name="mail-outline" size={20} color={subtle} style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { color: text }]}
                                    value={formData.email}
                                    onChangeText={(value) => updateFormData('email', value)}
                                    placeholder="Enter your email"
                                    placeholderTextColor={subtle}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    returnKeyType="next"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <ThemedText style={styles.label}>Phone Number</ThemedText>
                            <View style={[styles.inputContainer, { backgroundColor: card, borderColor: border }]}>
                                <Ionicons name="call-outline" size={20} color={subtle} style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { color: text }]}
                                    value={formData.phone}
                                    onChangeText={(value) => updateFormData('phone', value)}
                                    placeholder="Enter your phone number"
                                    placeholderTextColor={subtle}
                                    keyboardType="phone-pad"
                                    returnKeyType="next"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <ThemedText style={styles.label}>Password *</ThemedText>
                            <View style={[styles.inputContainer, { backgroundColor: card, borderColor: border }]}>
                                <Ionicons name="lock-closed-outline" size={20} color={subtle} style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { color: text }]}
                                    value={formData.password}
                                    onChangeText={(value) => updateFormData('password', value)}
                                    placeholder="Create a password"
                                    placeholderTextColor={subtle}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    returnKeyType="next"
                                />
                                <Pressable
                                    onPress={togglePasswordVisibility}
                                    style={({ pressed }) => [
                                        styles.eyeButton,
                                        { opacity: pressed ? 0.6 : 1 }
                                    ]}
                                >
                                    <Ionicons
                                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                                        size={20}
                                        color={subtle}
                                    />
                                </Pressable>
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <ThemedText style={styles.label}>Confirm Password *</ThemedText>
                            <View style={[styles.inputContainer, { backgroundColor: card, borderColor: border }]}>
                                <Ionicons name="lock-closed-outline" size={20} color={subtle} style={styles.inputIcon} />
                                <TextInput
                                    style={[styles.input, { color: text }]}
                                    value={formData.confirmPassword}
                                    onChangeText={(value) => updateFormData('confirmPassword', value)}
                                    placeholder="Confirm your password"
                                    placeholderTextColor={subtle}
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                    returnKeyType="next"
                                />
                                <Pressable
                                    onPress={toggleConfirmPasswordVisibility}
                                    style={({ pressed }) => [
                                        styles.eyeButton,
                                        { opacity: pressed ? 0.6 : 1 }
                                    ]}
                                >
                                    <Ionicons
                                        name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                                        size={20}
                                        color={subtle}
                                    />
                                </Pressable>
                            </View>
                        </View>

                        <Pressable
                            style={({ pressed }) => [
                                styles.registerButton,
                                {
                                    backgroundColor: primary,
                                    opacity: isLoading ? 0.6 : (pressed ? 0.8 : 1),
                                    transform: [{ scale: (isLoading || pressed) ? 0.98 : 1 }]
                                }
                            ]}
                            onPress={handleRegister}
                            disabled={isLoading}
                        >
                            <ThemedText style={styles.registerButtonText}>
                                {isLoading ? 'Creating Account...' : 'Create Account'}
                            </ThemedText>
                            {!isLoading && <Ionicons name="arrow-forward" size={20} color="#fff" />}
                        </Pressable>

                        {/* Terms and Privacy */}
                        <View style={styles.termsContainer}>
                            <ThemedText style={[styles.termsText, { color: subtle }]}>
                                By creating an account, you agree to our{' '}
                                <ThemedText style={[styles.termsLink, { color: primary }]}>
                                    Terms of Service
                                </ThemedText>
                                {' '}and{' '}
                                <ThemedText style={[styles.termsLink, { color: primary }]}>
                                    Privacy Policy
                                </ThemedText>
                            </ThemedText>
                        </View>
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <ThemedText style={[styles.footerText, { color: subtle }]}>
                            Already have an account?{' '}
                            <Pressable onPress={handleLoginPress}>
                                <ThemedText style={[styles.footerLink, { color: primary }]}>
                                    Sign In
                                </ThemedText>
                            </Pressable>
                        </ThemedText>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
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
    keyboardAvoidingView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    logoSection: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    welcomeTitle: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 8,
        textAlign: 'center',
    },
    welcomeSubtitle: {
        fontSize: 16,
        textAlign: 'center',
    },
    formContainer: {
        marginBottom: 24,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 4,
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        paddingVertical: 16,
    },
    eyeButton: {
        padding: 8,
    },
    row: {
        flexDirection: 'row',
    },
    sectionHeader: {
        marginTop: 8,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    registerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        gap: 8,
        marginTop: 8,
        marginBottom: 20,
    },
    registerButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    termsContainer: {
        marginBottom: 24,
    },
    termsText: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
    },
    termsLink: {
        fontWeight: '600',
    },
    footer: {
        alignItems: 'center',
    },
    footerText: {
        fontSize: 16,
    },
    footerLink: {
        fontWeight: '600',
    },
});
