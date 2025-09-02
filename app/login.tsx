import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuth } from '@/contexts/AuthContext';
import { BiometricAuthService } from '@/services/biometricAuth';
import { getItem, setItem } from '@/utils/storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { login } = useAuth();

  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const subtleTextColor = useThemeColor({}, 'subtleText');
  const primaryColor = useThemeColor({}, 'primary');
  const borderColor = useThemeColor({}, 'border');
  const mutedColor = useThemeColor({}, 'muted');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setIsLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
        router.replace('/(tabs)');

        // Attempt to store biometric credentials in background (non-blocking)
        (async () => {
          try {
            const capability = await BiometricAuthService.checkBiometricCapability();
            if (capability.isAvailable && capability.isEnrolled) {
              const token = (await getItem('authToken')) || '';
              if (token) {
                await BiometricAuthService.storeBiometricCredentials(email, token);
                await BiometricAuthService.setBiometricEnabled(true);
                // Persist preference to Firestore in background (if user is set via backend shortly after)
                // We can't access uid here cleanly; the Profile screen also persists on toggle.
              }
            }
          } catch (e) {
            console.log('Biometric credential store skipped:', e);
          }
        })();
      } else {
        Alert.alert('Login Failed', 'Invalid email or password. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'An error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      setIsLoading(true);
      const capability = await BiometricAuthService.checkBiometricCapability();
      if (!capability.isAvailable || !capability.isEnrolled) {
        Alert.alert('Unavailable', 'Biometric authentication is not available or not set up on this device.');
        return;
      }

      const result = await BiometricAuthService.performBiometricLogin();
      if (!result.success || !result.credentials) {
        Alert.alert('Authentication Failed', result.error || 'Unable to authenticate with biometrics.');
        return;
      }

      // Restore session using stored token
      await setItem('authToken', result.credentials.token);
      router.replace('/(tabs)');
    } catch (e) {
      console.error('Biometric login error:', e);
      Alert.alert('Error', 'Biometric login failed. Please try again or use password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`${provider} login requested`);
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Logo */}
        <View style={styles.header}>
          <View style={[styles.logoContainer, { backgroundColor: primaryColor }]}>
            <Ionicons name="heart" size={32} color="white" />
          </View>

          <ThemedText style={[styles.title, { color: textColor }]}>
            Sign In to Medobit
          </ThemedText>

          <ThemedText style={[styles.subtitle, { color: subtleTextColor }]}>
            Access your health records, prescriptions, and{'\n'}medicine orders securely
          </ThemedText>
        </View>

        {/* Security Badge */}
        <View style={[styles.securityBadge, { backgroundColor: mutedColor }]}>
          <Ionicons name="shield-checkmark" size={16} color={primaryColor} />
          <ThemedText style={[styles.securityText, { color: primaryColor }]}>
            256-bit SSL Encrypted
          </ThemedText>
          <Ionicons name="sparkles" size={16} color={primaryColor} />
        </View>

        {/* Login Form */}
        <View style={[styles.formCard, { backgroundColor: cardColor }]}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <View style={styles.inputLabelContainer}>
              <Ionicons name="mail" size={16} color={primaryColor} />
              <ThemedText style={[styles.inputLabel, { color: subtleTextColor }]}>
                Email Address
              </ThemedText>
            </View>
            <TextInput
              style={[styles.input, {
                backgroundColor: mutedColor,
                color: textColor,
                borderColor: borderColor
              }]}
              placeholder="your.email@example.com"
              placeholderTextColor={subtleTextColor}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <View style={styles.inputLabelContainer}>
              <Ionicons name="lock-closed" size={16} color={primaryColor} />
              <ThemedText style={[styles.inputLabel, { color: subtleTextColor }]}>
                Password
              </ThemedText>
            </View>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.passwordInput, {
                  backgroundColor: mutedColor,
                  color: textColor,
                  borderColor: borderColor
                }]}
                placeholder="Enter your secure password"
                placeholderTextColor={subtleTextColor}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color={subtleTextColor}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Remember Me & Forgot Password */}
          <View style={styles.optionsRow}>
            <TouchableOpacity
              style={styles.rememberMeContainer}
              onPress={() => setRememberMe(!rememberMe)}
            >
              <View style={[
                styles.checkbox,
                { borderColor: borderColor },
                rememberMe && { backgroundColor: primaryColor, borderColor: primaryColor }
              ]}>
                {rememberMe && (
                  <Ionicons name="checkmark" size={12} color="white" />
                )}
              </View>
              <ThemedText style={[styles.rememberMeText, { color: subtleTextColor }]}>
                Remember me for 30 days
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity>
              <ThemedText style={[styles.forgotPassword, { color: primaryColor }]}>
                Forgot Password?
              </ThemedText>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={[styles.signInButton, {
              backgroundColor: primaryColor,
              opacity: isLoading ? 0.7 : 1
            }]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <ThemedText style={styles.signInButtonText}>
              {isLoading ? 'Signing In...' : 'Sign In Securely'}
            </ThemedText>
          </TouchableOpacity>

          {/* Biometric Login */}
          <View style={styles.biometricSection}>
            <ThemedText style={[styles.orText, { color: subtleTextColor }]}>
              Or use biometric login
            </ThemedText>

            <TouchableOpacity
              style={[styles.biometricButton, { backgroundColor: mutedColor }]}
              onPress={handleBiometricLogin}
            >
              <Ionicons name="finger-print" size={24} color={primaryColor} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Social Login */}
        <View style={styles.socialSection}>
          <ThemedText style={[styles.continueText, { color: subtleTextColor }]}>
            Or continue with
          </ThemedText>

          <View style={styles.socialButtons}>
            <TouchableOpacity
              style={[styles.socialButton, { backgroundColor: cardColor, borderColor: borderColor }]}
              onPress={() => handleSocialLogin('Google')}
            >
              <Ionicons name="logo-google" size={20} color="#EA4335" />
              <ThemedText style={[styles.socialButtonText, { color: textColor }]}>
                Google
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButton, { backgroundColor: cardColor, borderColor: borderColor }]}
              onPress={() => handleSocialLogin('Apple')}
            >
              <Ionicons name="logo-apple" size={20} color={textColor} />
              <ThemedText style={[styles.socialButtonText, { color: textColor }]}>
                Apple
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButton, { backgroundColor: cardColor, borderColor: borderColor }]}
              onPress={() => handleSocialLogin('Facebook')}
            >
              <Ionicons name="logo-facebook" size={20} color="#1877F2" />
              <ThemedText style={[styles.socialButtonText, { color: textColor }]}>
                Facebook
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Up Link */}
        <View style={styles.signUpSection}>
          <ThemedText style={[styles.signUpText, { color: subtleTextColor }]}>
            Don't have an account?{' '}
          </ThemedText>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <ThemedText style={[styles.signUpLink, { color: primaryColor }]}>
              Create Account
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 32,
    alignSelf: 'center',
  },
  securityText: {
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 8,
  },
  formCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    height: 52,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingRight: 50,
    fontSize: 16,
  },
  passwordToggle: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rememberMeText: {
    fontSize: 14,
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: '600',
  },
  signInButton: {
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  signInButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  biometricSection: {
    alignItems: 'center',
  },
  orText: {
    fontSize: 14,
    marginBottom: 16,
  },
  biometricButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  continueText: {
    fontSize: 14,
    marginBottom: 16,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 350,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderWidth: 1,
    borderRadius: 12,
    marginHorizontal: 4,
    paddingHorizontal: 12,
  },
  socialButtonText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  signUpSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 14,
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: '600',
  },
});
