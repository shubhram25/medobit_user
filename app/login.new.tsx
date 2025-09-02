import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  StyleSheet, 
  Dimensions, 
  Pressable, 
  TextInput, 
  ScrollView, 
  Alert, 
  KeyboardAvoidingView, 
  Platform,
  ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useAuth } from '@/contexts/AuthContext';
import { BiometricAuthService } from '@/services/biometricAuth';
import { getItem } from '@/utils/storage';
import { useFocusEffect } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 40,
  },
  
  // Header
  header: {
    marginBottom: 32,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  
  // Main Branding
  mainBranding: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mainBrandIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 16,
  },
  securityText: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: '500',
  },

  // Form
  formContainer: {
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  passwordInput: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  passwordField: {
    flex: 1,
    height: 56,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  toggleButton: {
    padding: 8,
  },
  optionsColumn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxLabel: {
    fontSize: 14,
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: '500',
  },
  signInButton: {
    height: 56,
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

  // Biometric Section
  biometricSection: {
    width: '100%',
    marginBottom: 32,
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  biometricText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  separatorLine: {
    flex: 1,
    height: 1,
  },
  separatorText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: '#9CA3AF',
  },

  // Social Buttons
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginHorizontal: 4,
  },
  googleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EA4335',
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  facebookIcon: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: '#1877F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  facebookText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  socialButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
  },

  // Footer
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    textAlign: 'center',
  },
  footerLink: {
    fontWeight: '600',
  },
  
  // Loading State
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
});

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isComponentMounted, setIsComponentMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState<string>('Biometric');

  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();

  const primary = useThemeColor({}, 'primary');
  const card = useThemeColor({}, 'card' as any);
  const border = useThemeColor({}, 'border' as any);
  const subtle = useThemeColor({}, 'subtleText' as any);
  const background = useThemeColor({}, 'background' as any);
  const text = useThemeColor({}, 'text');

  // Check biometric capability and status when component mounts
  useEffect(() => {
    let isMounted = true;
    
    const initBiometric = async () => {
      try {
        // Check device capability first
        const capability = await BiometricAuthService.checkBiometricCapability();
        const isAvailable = capability.isAvailable && capability.isEnrolled;
        
        if (isMounted) {
          setBiometricAvailable(isAvailable);
          
          if (isAvailable) {
            const typeName = BiometricAuthService.getBiometricTypeName(capability.supportedTypes);
            setBiometricType(typeName);
            
            // Check if biometric login is enabled for this device
            const isEnabled = await BiometricAuthService.isBiometricEnabled();
            console.log('Biometric login available:', isAvailable, 'enabled:', isEnabled);
            
            // Update the biometric available state based on actual enabled status
            setBiometricAvailable(isEnabled);
            
            // If enabled, we can try to auto-login
            if (isEnabled) {
              console.log('Biometric login is enabled, attempting auto-login...');
              await handleBiometricLogin();
            }
          }
        }
      } catch (error) {
        console.error('Error initializing biometric:', error);
        if (isMounted) {
          setBiometricAvailable(false);
        }
      }
    };
    
    initBiometric();
    setIsComponentMounted(true);
    
    return () => {
      isMounted = false;
      setIsComponentMounted(false);
    };
  }, []);

  // Check biometric status when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      const checkStatus = async () => {
        const capability = await BiometricAuthService.checkBiometricCapability();
        const isAvailable = capability.isAvailable && capability.isEnrolled;
        setBiometricAvailable(isAvailable);
        
        if (isAvailable) {
          const isEnabled = await BiometricAuthService.isBiometricEnabled();
          setBiometricAvailable(isEnabled);
          
          const typeName = BiometricAuthService.getBiometricTypeName(capability.supportedTypes);
          setBiometricType(typeName);
        }
      };
      
      checkStatus();
    }, [])
  );

  const handleLogin = useCallback(async () => {
    if (!isComponentMounted) return;

    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      const loginSuccess = await login(email.trim(), password.trim());
      if (loginSuccess) {
        // Store credentials for biometric login if remember me is checked
        if (rememberMe && biometricAvailable) {
          const authToken = await getItem('authToken');
          if (authToken) {
            try {
              // First set biometric as enabled
              await BiometricAuthService.setBiometricEnabled(true);
              // Then store the credentials
              await BiometricAuthService.storeBiometricCredentials(email.trim(), authToken);
              console.log('Biometric login enabled and credentials stored');
            } catch (biometricError) {
              console.error('Error enabling biometric login:', biometricError);
              // Don't fail the login if biometric setup fails
            }
          }
        } else if (!rememberMe) {
          // If remember me is not checked, ensure biometric is disabled
          await BiometricAuthService.setBiometricEnabled(false);
        }
        router.replace('/(tabs)');
      } else {
        Alert.alert('Login Failed', 'Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'An error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [email, password, login, router, isComponentMounted, rememberMe, biometricAvailable]);

  const handleBackPress = useCallback(() => {
    if (isComponentMounted) {
      router.back();
    }
  }, [router, isComponentMounted]);

  const handleRegisterPress = useCallback(() => {
    if (isComponentMounted) {
      router.push('/register');
    }
  }, [router, isComponentMounted]);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(!showPassword);
  }, [showPassword]);

  const handleBiometricLogin = useCallback(async (autoLogin: boolean = false) => {
    if (!biometricAvailable && !autoLogin) {
      Alert.alert('Biometric Login', 'Biometric authentication is not available on this device.');
      return;
    }

    setIsLoading(true);
    try {
      // If not auto-login, verify biometrics first
      if (!autoLogin) {
        const authResult = await BiometricAuthService.authenticateWithBiometrics();
        if (!authResult.success) {
          Alert.alert('Authentication Failed', authResult.error || 'Biometric authentication failed');
          return;
        }
      }

      // Get stored credentials
      const credentials = await BiometricAuthService.getBiometricCredentials();
      
      if (!credentials.email || !credentials.token) {
        if (!autoLogin) {
          Alert.alert('Error', 'No stored credentials found. Please sign in with email and password first.');
        }
        return;
      }

      // Attempt login with stored credentials
      const loginSuccess = await login(credentials.email, credentials.token);
      
      if (loginSuccess) {
        router.replace('/(tabs)');
      } else {
        // Clear invalid credentials
        await BiometricAuthService.clearBiometricCredentials();
        if (!autoLogin) {
          Alert.alert('Login Failed', 'Your session has expired. Please sign in again.');
        }
      }
    } catch (error) {
      console.error('Biometric login error:', error);
      Alert.alert('Error', 'An error occurred during biometric login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [biometricAvailable, login, router]);

  const handleSocialLogin = useCallback((provider: string) => {
    Alert.alert(`${provider} Login`, `${provider} login coming soon!`);
  }, []);

  if (!isComponentMounted) {
    return (
      <ThemedView style={[styles.loadingContainer, { backgroundColor: background }]}>
        <ActivityIndicator size="large" color={primary} />
        <ThemedText style={[styles.loadingText, { color: text }]}>
          Loading...
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, { backgroundColor: background }]}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Pressable 
              onPress={handleBackPress} 
              style={[styles.backButton, { backgroundColor: card }]}
            >
              <Ionicons name="arrow-back" size={24} color={text} />
            </Pressable>
          </View>

          <View style={styles.mainBranding}>
            <View style={[styles.mainBrandIcon, { backgroundColor: card }]}>
              <Ionicons name="heart-outline" size={40} color={primary} />
            </View>
            <ThemedText style={[styles.mainTitle, { color: text }]}>
              Sign In to MediBit
            </ThemedText>
            <ThemedText style={[styles.subtitle, { color: subtle }]}>
              Access your health records, prescriptions, and medicine orders securely.
            </ThemedText>

            <View style={[styles.securityBadge, { backgroundColor: card }]}>
              <Ionicons name="shield-checkmark" size={16} color={primary} />
              <ThemedText style={[styles.securityText, { color: primary }]}>
                256-bit SSL Encrypted
              </ThemedText>
              <Ionicons name="sparkles" size={16} color={primary} />
            </View>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <View style={styles.inputLabel}>
                <Ionicons name="mail" size={20} color={subtle} />
                <ThemedText style={[styles.labelText, { color: text }]}>
                  Email Address
                </ThemedText>
              </View>
              <TextInput
                style={[styles.input, { 
                  borderColor: border, 
                  backgroundColor: card, 
                  color: text 
                }]}
                placeholder="your.email@example.com"
                placeholderTextColor={subtle}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.inputLabel}>
                <Ionicons name="lock-closed" size={20} color={subtle} />
                <ThemedText style={[styles.labelText, { color: text }]}>
                  Password
                </ThemedText>
              </View>
              <View style={[styles.passwordInput, { borderColor: border, backgroundColor: card }]}>
                <TextInput
                  style={[styles.passwordField, { color: text }]}
                  placeholder="Enter your password"
                  placeholderTextColor={subtle}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!isLoading}
                />
                <Pressable 
                  onPress={togglePasswordVisibility} 
                  style={styles.toggleButton}
                  disabled={isLoading}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color={subtle}
                  />
                </Pressable>
              </View>
            </View>

            <View style={styles.optionsColumn}>
              <Pressable
                onPress={() => setRememberMe(!rememberMe)}
                style={styles.checkboxContainer}
                disabled={isLoading}
              >
                <View style={[
                  styles.checkbox, 
                  { 
                    borderColor: border,
                    backgroundColor: rememberMe ? primary : 'transparent'
                  }
                ]}>
                  {rememberMe && <Ionicons name="checkmark" size={16} color="#fff" />}
                </View>
                <ThemedText style={[styles.checkboxLabel, { color: text }]}>
                  Remember me
                </ThemedText>
              </Pressable>

              <Pressable 
                onPress={() => Alert.alert('Forgot Password', 'Password reset coming soon!')}
                disabled={isLoading}
              >
                <ThemedText style={[styles.forgotPassword, { color: primary }]}>
                  Forgot Password?
                </ThemedText>
              </Pressable>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.signInButton,
                { 
                  backgroundColor: pressed ? primary + 'CC' : primary,
                  opacity: isLoading ? 0.7 : 1
                }
              ]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={styles.signInButtonText}>
                  Sign In Securely
                </ThemedText>
              )}
            </Pressable>
          </View>

          {biometricAvailable && (
            <View style={styles.biometricSection}>
              {!isLoading && (
                <Pressable
                  style={[styles.biometricButton, { borderColor: primary }]}
                  onPress={() => handleBiometricLogin(false)}
                  disabled={isLoading}
                >
                  <Ionicons name="finger-print" size={24} color={primary} />
                  <ThemedText style={[styles.biometricText, { color: primary }]}>
                    Sign in with {biometricType}
                  </ThemedText>
                </Pressable>
              )}
              <View style={styles.separatorContainer}>
                <View style={[styles.separatorLine, { backgroundColor: border }]} />
                <ThemedText style={[styles.separatorText, { color: subtle }]}>
                  Or continue with
                </ThemedText>
                <View style={[styles.separatorLine, { backgroundColor: border }]} />
              </View>
            </View>
          )}

          <View style={styles.socialButtons}>
            <Pressable
              style={[styles.socialButton, { backgroundColor: card }]}
              onPress={() => handleSocialLogin('Google')}
              disabled={isLoading}
            >
              <View style={styles.googleIcon}>
                <ThemedText style={styles.googleText}>G</ThemedText>
              </View>
              <ThemedText style={[styles.socialButtonText, { color: text }]}>
                Google
              </ThemedText>
            </Pressable>

            <Pressable
              style={[styles.socialButton, { backgroundColor: card }]}
              onPress={() => handleSocialLogin('Apple')}
              disabled={isLoading}
            >
              <Ionicons name="logo-apple" size={24} color={text} />
              <ThemedText style={[styles.socialButtonText, { color: text }]}>
                Apple
              </ThemedText>
            </Pressable>

            <Pressable
              style={[styles.socialButton, { backgroundColor: card }]}
              onPress={() => handleSocialLogin('Facebook')}
              disabled={isLoading}
            >
              <View style={styles.facebookIcon}>
                <ThemedText style={styles.facebookText}>f</ThemedText>
              </View>
              <ThemedText style={[styles.socialButtonText, { color: text }]}>
                Facebook
              </ThemedText>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <ThemedText style={[styles.footerText, { color: subtle }]}>
              Don't have an account?{' '}
              <ThemedText 
                style={[styles.footerLink, { color: primary }]} 
                onPress={handleRegisterPress}
              >
                Sign up here
              </ThemedText>
            </ThemedText>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}
