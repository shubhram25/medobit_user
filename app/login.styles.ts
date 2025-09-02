import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';

interface IStyles {
  // Layout
  container: ViewStyle;
  mainCard: ViewStyle;
  scrollView: ViewStyle;
  scrollContent: ViewStyle;
  contentContainer: ViewStyle;
  keyboardAvoidingView: ViewStyle;

  // Header
  header: ViewStyle;
  backButton: ViewStyle;
  heartIcon: ViewStyle;
  headerTitle: TextStyle;

  // Branding
  logoContainer: ViewStyle;
  logo: ImageStyle;
  title: TextStyle;
  subtitle: TextStyle;
  mainBranding: ViewStyle;
  mainBrandIcon: ViewStyle;
  mainTitle: TextStyle;

  // Form
  formContainer: ViewStyle;
  inputGroup: ViewStyle;
  inputLabel: ViewStyle;
  label: TextStyle;
  input: TextStyle;
  passwordContainer: ViewStyle;
  passwordInput: TextStyle;
  toggleButton: ViewStyle;
  showPasswordButton: ViewStyle;

  // Options
  optionsRow: ViewStyle;
  rememberMe: ViewStyle;
  rememberMeText: TextStyle;
  forgotPassword: TextStyle;
  checkbox: ViewStyle;

  // Buttons
  loginButton: ViewStyle;
  loginButtonText: TextStyle;

  // Divider
  dividerContainer: ViewStyle;
  divider: ViewStyle;
  dividerText: TextStyle;
  separatorLine: ViewStyle;
  separatorText: TextStyle;

  // Social Login
  socialButtons: ViewStyle;
  socialButton: ViewStyle;
  socialButtonText: TextStyle;
  socialButtonsContainer: ViewStyle;
  socialSection: ViewStyle;
  googleButton: ViewStyle;
  googleIcon: ViewStyle;
  googleText: TextStyle;
  facebookIcon: ViewStyle;
  facebookText: TextStyle;
  appleIcon: ViewStyle;

  // Sign Up
  signUpContainer: ViewStyle;
  signUpText: TextStyle;
  signUpLink: TextStyle;

  // Biometric
  biometricSection: ViewStyle;
  biometricBadge: ViewStyle;
  biometricBadgeText: TextStyle;
  biometricButton: ViewStyle;
  biometricText: TextStyle;
  biometricLabel: TextStyle;

  // Loading
  loadingContainer: ViewStyle;
  loadingText: TextStyle;

  // Security
  securityBadge: ViewStyle;
  securityText: TextStyle;

  // Footer
  footer: ViewStyle;
  footerText: TextStyle;
  footerLink: TextStyle;
}

export const styles = StyleSheet.create<IStyles>({
  // Layout
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  mainCard: {
    margin: 20,
    borderRadius: 20,
    padding: 24,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  keyboardAvoidingView: {
    flex: 1,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  heartIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
    color: '#1F2937',
  },

  // Branding
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#6B7280',
  },
  mainBranding: {
    alignItems: 'center',
    marginBottom: 40,
  },
  mainBrandIcon: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#e0f2fe',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
    color: '#1F2937',
  },

  // Form
  formContainer: {
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#ffffff',
    color: '#1F2937',
  },
  passwordContainer: {
    position: 'relative',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },
  passwordInput: {
    padding: 16,
    paddingRight: 50,
    fontSize: 16,
    color: '#1F2937',
  },
  toggleButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: 4,
  },
  showPasswordButton: {
    padding: 4,
  },

  // Options
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  rememberMe: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberMeText: {
    fontSize: 14,
    marginLeft: 8,
    color: '#374151',
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: '500',
    color: '#10B981',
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

  // Buttons
  loginButton: {
    backgroundColor: '#10B981',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#6B7280',
  },
  separatorLine: {
    flex: 1,
    height: 1,
  },
  separatorText: {
    marginHorizontal: 16,
    fontSize: 14,
  },

  // Social Login
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#ffffff',
  },
  socialButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  socialSection: {
    marginBottom: 24,
  },
  googleButton: {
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
  appleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Sign Up
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  signUpText: {
    fontSize: 14,
    color: '#374151',
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
    color: '#10B981',
  },

  // Biometric
  biometricSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  biometricBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#f0f9ff',
  },
  biometricBadgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  biometricButton: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#f0f9ff',
  },
  biometricText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  biometricLabel: {
    fontSize: 14,
    marginBottom: 8,
  },

  // Loading
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },

  // Security
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
    backgroundColor: '#f0f9ff',
  },
  securityText: {
    fontSize: 12,
    fontWeight: '500',
    color: 'white',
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
});
