import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const BIOMETRIC_TOKEN_KEY = 'biometric_auth_token';
const BIOMETRIC_EMAIL_KEY = 'biometric_email';
const BIOMETRIC_ENABLED_KEY = 'biometric_enabled';

export interface BiometricCapability {
  isAvailable: boolean;
  isEnrolled: boolean;
  supportedTypes: LocalAuthentication.AuthenticationType[];
}

export class BiometricAuthService {
  /**
   * Check if biometric authentication is available and enrolled
   */
  static async checkBiometricCapability(): Promise<BiometricCapability> {
    try {
      const isAvailable = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();

      return {
        isAvailable,
        isEnrolled,
        supportedTypes,
      };
    } catch (error) {
      console.error('Error checking biometric capability:', error);
      return {
        isAvailable: false,
        isEnrolled: false,
        supportedTypes: [],
      };
    }
  }

  /**
   * Authenticate user with biometrics
   */
  static async authenticateWithBiometrics(): Promise<{
    success: boolean;
    error?: string;
  }> {
    try {
      const capability = await this.checkBiometricCapability();
      
      if (!capability.isAvailable || !capability.isEnrolled) {
        return {
          success: false,
          error: 'Biometric authentication not available or not enrolled',
        };
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Sign in to MediBit',
        fallbackLabel: 'Use password',
        disableDeviceFallback: false,
        cancelLabel: 'Cancel',
      });

      if (result.success) {
        return { success: true };
      } else {
        return {
          success: false,
          error: result.error || 'Authentication failed',
        };
      }
    } catch (error) {
      console.error('Biometric authentication error:', error);
      return {
        success: false,
        error: 'Authentication failed',
      };
    }
  }

  /**
   * Store credentials for biometric login
   */
  static async storeBiometricCredentials(email: string, token: string): Promise<boolean> {
    try {
      // First store the enabled state
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, 'true');
      // Then store the credentials
      await SecureStore.setItemAsync(BIOMETRIC_EMAIL_KEY, email);
      await SecureStore.setItemAsync(BIOMETRIC_TOKEN_KEY, token);
      console.log('Biometric credentials stored successfully');
      return true;
    } catch (error) {
      console.error('Error storing biometric credentials:', error);
      // If storing fails, clean up any partial data
      await this.clearBiometricCredentials();
      return false;
    }
  }

  /**
   * Get stored credentials after successful biometric auth
   */
  static async getBiometricCredentials(): Promise<{
    email: string | null;
    token: string | null;
  }> {
    try {
      const email = await SecureStore.getItemAsync(BIOMETRIC_EMAIL_KEY);
      const token = await SecureStore.getItemAsync(BIOMETRIC_TOKEN_KEY);
      
      return { email, token };
    } catch (error) {
      console.error('Error getting biometric credentials:', error);
      return { email: null, token: null };
    }
  }

  /**
   * Check if biometric login is enabled
   */
  static async isBiometricEnabled(): Promise<boolean> {
    try {
      // First check if enabled flag is set
      const enabled = await SecureStore.getItemAsync(BIOMETRIC_ENABLED_KEY);
      if (enabled !== 'true') {
        return false;
      }
      
      // Then verify we have both email and token
      const email = await SecureStore.getItemAsync(BIOMETRIC_EMAIL_KEY);
      const token = await SecureStore.getItemAsync(BIOMETRIC_TOKEN_KEY);
      
      const isValid = !!(email && token);
      
      // If enabled but missing credentials, clean up
      if (!isValid) {
        console.warn('Biometric enabled but missing credentials, cleaning up...');
        await this.clearBiometricCredentials();
      }
      
      return isValid;
    } catch (error) {
      console.error('Error checking biometric enabled status:', error);
      // On error, assume not enabled and clean up
      try {
        await this.clearBiometricCredentials();
      } catch (e) {
        console.error('Error during cleanup after check failure:', e);
      }
      return false;
    }
  }

  /**
   * Enable/disable biometric login
   */
  static async setBiometricEnabled(enabled: boolean): Promise<boolean> {
    try {
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, enabled.toString());
      
      // If disabling, clear stored credentials
      if (!enabled) {
        await this.clearBiometricCredentials();
      }
      
      return true;
    } catch (error) {
      console.error('Error setting biometric enabled status:', error);
      return false;
    }
  }

  /**
   * Clear all biometric credentials
   */
  static async clearBiometricCredentials(): Promise<void> {
    try {
      // Clear all keys in parallel for better performance
      await Promise.all([
        SecureStore.deleteItemAsync(BIOMETRIC_EMAIL_KEY),
        SecureStore.deleteItemAsync(BIOMETRIC_TOKEN_KEY),
        SecureStore.deleteItemAsync(BIOMETRIC_ENABLED_KEY)
      ]);
      console.log('Biometric credentials cleared successfully');
    } catch (error) {
      console.error('Error clearing biometric credentials:', error);
      // Even if there's an error, we should try to clear all keys
      try {
        await SecureStore.deleteItemAsync(BIOMETRIC_EMAIL_KEY);
        await SecureStore.deleteItemAsync(BIOMETRIC_TOKEN_KEY);
        await SecureStore.deleteItemAsync(BIOMETRIC_ENABLED_KEY);
      } catch (e) {
        console.error('Secondary error during cleanup:', e);
      }
      throw error; // Re-throw to handle in calling code
    }
  }

  /**
   * Get biometric type name for display
   */
  static getBiometricTypeName(types: LocalAuthentication.AuthenticationType[]): string {
    return 'Fingerprint';
  }

  /**
   * Complete biometric login flow
   */
  static async performBiometricLogin(): Promise<{
    success: boolean;
    credentials?: { email: string; token: string };
    error?: string;
  }> {
    try {
      // Check if biometric is enabled
      const isEnabled = await this.isBiometricEnabled();
      if (!isEnabled) {
        return {
          success: false,
          error: 'Biometric login is not enabled',
        };
      }

      // Authenticate with biometrics
      const authResult = await this.authenticateWithBiometrics();
      if (!authResult.success) {
        return {
          success: false,
          error: authResult.error,
        };
      }

      // Get stored credentials
      const credentials = await this.getBiometricCredentials();
      if (!credentials.email || !credentials.token) {
        return {
          success: false,
          error: 'No stored credentials found',
        };
      }

      return {
        success: true,
        credentials: {
          email: credentials.email,
          token: credentials.token,
        },
      };
    } catch (error) {
      console.error('Biometric login error:', error);
      return {
        success: false,
        error: 'Biometric login failed',
      };
    }
  }
}
