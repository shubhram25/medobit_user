import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '@/services/api';
import { getItem, setItem, removeItem } from '@/utils/storage';
import { firebaseAuth } from '@/services/firebaseAuth';

interface User {
  _id: string;
  fullName: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: (router?: any) => Promise<void>;
  register: (userData: any) => Promise<{ success: boolean; error?: string }>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const unsubscribe = firebaseAuth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in with Firebase
        try {
          // Get additional user data from your backend if needed
          const token = await firebaseUser.getIdToken();
          await setItem('authToken', token);
          
          // Fetch user profile from your backend
          const response = await authAPI.getProfile();
          if (response.data?.user) {
            setUser(response.data.user);
          } else {
            // Create a basic user object if backend doesn't return one
            setUser({
              _id: firebaseUser.uid,
              fullName: firebaseUser.displayName || 'User',
              email: firebaseUser.email || '',
              role: 'user'
            });
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
          // If there's an error with the backend, still set a basic user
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
        // User is signed out
        setUser(null);
        removeItem('authToken');
      }
      setIsLoading(false);
      setIsInitialized(true);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const { user: firebaseUser, error } = await firebaseAuth.signIn(email, password);
      
      if (error) {
        return { success: false, error };
      }

      if (!firebaseUser) {
        return { success: false, error: 'No user returned from authentication' };
      }

      // Get the ID token
      const token = await firebaseUser.getIdToken();
      await setItem('authToken', token);

      // Get user profile from your backend
      try {
        const response = await authAPI.getProfile();
        if (response.data?.user) {
          setUser(response.data.user);
          return { success: true };
        }
      } catch (apiError) {
        console.error('Error fetching user profile:', apiError);
        // Continue with a basic user object if the backend fails
      }

      // Fallback to basic user info if backend is not available
      setUser({
        _id: firebaseUser.uid,
        fullName: firebaseUser.displayName || 'User',
        email: firebaseUser.email || '',
        role: 'user'
      });

      return { success: true };
    } catch (error: any) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.message || 'An error occurred during login' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: any) => {
    try {
      setIsLoading(true);
      
      // 1. Create user in Firebase Auth
      const { user: firebaseUser, error: authError } = await firebaseAuth.signUp(
        userData.email,
        userData.password
      );

      if (authError || !firebaseUser) {
        return { 
          success: false, 
          error: authError || 'Failed to create user account' 
        };
      }

      // 2. Register user in your backend
      try {
        const response = await authAPI.register({
          ...userData,
          firebaseUid: firebaseUser.uid
        });

        if (response.data?.user) {
          setUser(response.data.user);
          // Store the auth token
          const token = await firebaseUser.getIdToken();
          await setItem('authToken', token);
          return { success: true };
        } else {
          // If backend registration fails, delete the Firebase user
          await firebaseUser.delete();
          return { 
            success: false, 
            error: response.data?.message || 'Registration failed' 
          };
        }
      } catch (apiError: any) {
        // Clean up Firebase user if backend registration fails
        await firebaseUser.delete();
        return { 
          success: false, 
          error: apiError.response?.data?.message || 'Registration failed' 
        };
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        error: error.message || 'An error occurred during registration' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (router?: any) => {
    try {
      // Sign out from Firebase
      await firebaseAuth.signOut();
      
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

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  // Don't render children until auth state is initialized
  if (!isInitialized) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
