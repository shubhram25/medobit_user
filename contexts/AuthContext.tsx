import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '@/services/api';
import { getItem, setItem, removeItem } from '@/utils/storage';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { auth } from '@/config/firebase';
import { firestoreService } from '@/services/firestoreService';

interface User {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: (router?: any) => Promise<void>;
  register: (userData: any) => Promise<boolean>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get the ID token
          const token = await firebaseUser.getIdToken();
          await setItem('authToken', token);

          // Try to load user profile from local storage first
          const savedProfile = await getItem('userProfile');
          let userProfile = null;

          if (savedProfile) {
            try {
              const profileData = JSON.parse(savedProfile);
              userProfile = {
                _id: firebaseUser.uid,
                fullName: profileData.fullName || firebaseUser.displayName || 'User',
                email: firebaseUser.email || '',
                phone: profileData.phone,
                role: 'user'
              };
            } catch (parseError) {
              console.warn('Error parsing saved profile:', parseError);
            }
          }

          // If no local profile, try backend API
          if (!userProfile) {
            try {
              const response = await authAPI.getProfile();
              if (response.data?.user) {
                userProfile = response.data.user;
              }
            } catch (apiError) {
              console.warn('Backend profile fetch failed, continuing with Firebase-only user:', apiError);
            }
          }

          // Fallback to Firebase user data
          if (!userProfile) {
            userProfile = {
              _id: firebaseUser.uid,
              fullName: firebaseUser.displayName || 'User',
              email: firebaseUser.email || '',
              role: 'user'
            };
          }

          setUser(userProfile);
        } catch (error) {
          console.error('Error in auth state change:', error);
          // Always set a basic user from Firebase data as last resort
          if (firebaseUser.email) {
            setUser({
              _id: firebaseUser.uid,
              fullName: firebaseUser.displayName || 'User',
              email: firebaseUser.email,
              role: 'user'
            });
          }
        }
      } else {
        // User is signed out from Firebase. If we still have a backend token, try to hydrate user from backend.
        try {
          const existingToken = await getItem('authToken');
          if (existingToken) {
            try {
              const response = await authAPI.getProfile();
              if (response.data?.user) {
                setUser(response.data.user);
              } else {
                // Backend responded but no user; try local fallback
                const savedProfile = await getItem('userProfile');
                if (savedProfile) {
                  const p = JSON.parse(savedProfile);
                  setUser({
                    _id: p.firebaseUid || p._id || 'local',
                    fullName: p.fullName || 'User',
                    email: p.email || '',
                    phone: p.phone,
                    role: 'user',
                  });
                } else {
                  setUser(null);
                }
              }
            } catch (apiErr) {
              console.warn('Token present but backend profile fetch failed, using local fallback:', apiErr);
              // Try to hydrate from local storage profile instead of clearing token
              const savedProfile = await getItem('userProfile');
              if (savedProfile) {
                try {
                  const p = JSON.parse(savedProfile);
                  setUser({
                    _id: p.firebaseUid || p._id || 'local',
                    fullName: p.fullName || 'User',
                    email: p.email || '',
                    phone: p.phone,
                    role: 'user',
                  });
                } catch (parseErr) {
                  console.warn('Failed parsing local profile after backend error:', parseErr);
                  setUser(null);
                }
              } else {
                setUser(null);
              }
            }
          } else {
            setUser(null);
          }
        } catch (tokenErr) {
          console.warn('Error checking stored token:', tokenErr);
          setUser(null);
          await removeItem('authToken');
        }
      }
      setIsLoading(false);
      setIsInitialized(true);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      if (!userCredential?.user) {
        throw new Error('No user returned from authentication');
      }

      // Get the ID token
      const token = await userCredential.user.getIdToken();
      await setItem('authToken', token);

      // Try to get user profile from your backend (optional if backend is down)
      try {
        const response = await authAPI.getProfile();
        if (response.data?.user) {
          setUser(response.data.user);
          return true;
        }
      } catch (apiError) {
        console.warn('Backend profile fetch failed, continuing with Firebase-only user:', apiError);
        // Continue with Firebase-only user if backend is unavailable
      }

      // Fallback to basic user info if backend is not available
      const userProfile = {
        _id: userCredential.user.uid,
        fullName: userCredential.user.displayName || 'User',
        email: userCredential.user.email || '',
        role: 'user'
      };

      setUser(userProfile);

      // Create basic profile data for login (will be overridden by registration data if it exists)
      const profileData = {
        fullName: userCredential.user.displayName || 'User',
        email: userCredential.user.email || '',
        phone: '+1 (555) 123-4567',
        address: {
          street: '123 Main Street',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94102',
          country: 'USA'
        },
        profileImage: '',
        accountStats: {
          totalOrders: 0,
          totalAppointments: 0,
          totalPrescriptions: 0,
          memberSince: new Date().toISOString()
        },
        firebaseUid: userCredential.user.uid,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Only save if no existing profile data
      const existingProfile = await getItem('userProfile');
      if (!existingProfile) {
        await setItem('userProfile', JSON.stringify(profileData));
      }

      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: any): Promise<boolean> => {
    try {
      setIsLoading(true);

      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        userData.email,
        userData.password
      );

      if (!userCredential?.user) {
        throw new Error('Failed to create user account');
      }

      // Get the Firebase auth token
      const token = await userCredential.user.getIdToken();
      await setItem('authToken', token);

      // 2. Try to register user in your backend (optional if backend is down)
      try {
        const response = await authAPI.register({
          ...userData,
          firebaseUid: userCredential.user.uid
        });

        if (response.data?.user) {
          setUser(response.data.user);
          return true;
        }
      } catch (apiError) {
        console.warn('Backend registration failed, continuing with Firebase-only user:', apiError);
        // Continue with Firebase-only user if backend is unavailable
      }

      // Fallback: Create user object from Firebase data and store profile in Firestore
      const userProfile = {
        _id: userCredential.user.uid,
        fullName: userData.fullName || userCredential.user.displayName || 'User',
        email: userCredential.user.email || userData.email,
        role: 'user'
      };

      setUser(userProfile);

      // Store the complete registration data with actual form data
      const profileData = {
        fullName: userData.fullName || 'User',
        email: userData.email,
        phone: userData.phone || '',
        address: {
          street: userData.address?.street || '',
          city: userData.address?.city || '',
          state: userData.address?.state || '',
          zipCode: userData.address?.zipCode || '',
          country: userData.address?.country || 'USA'
        },
        profileImage: '',
        accountStats: {
          totalOrders: 0,
          totalAppointments: 0,
          totalPrescriptions: 0,
          memberSince: new Date().toISOString()
        },
        biometric: {
          enabled: false,
          updatedAt: new Date().toISOString(),
        },
        firebaseUid: userCredential.user.uid,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Save registration data to local storage
      await setItem('userProfile', JSON.stringify(profileData));
      console.log('Registration data saved to local storage:', profileData);

      // Persist registration data to Firestore as well
      try {
        await firestoreService.saveUserProfile(userCredential.user.uid, profileData);
      } catch (e) {
        console.warn('Failed to save profile to Firestore, continuing with local storage only:', e);
      }

      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (router?: any): Promise<void> => {
    try {
      // Sign out from Firebase
      await firebaseSignOut(auth);

      // Clear local state
      setUser(null);
      await removeItem('authToken');

      // Redirect to login if router is provided
      if (router) {
        router.replace('/login');
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local state even if Firebase logout fails
      setUser(null);
      await removeItem('authToken');
      if (router) {
        router.replace('/login');
      }
    }
  };

  const updateUser = (userData: Partial<User>): void => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  // Don't render children until auth state is initialized
  if (!isInitialized) {
    return null;
  }

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    register,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
