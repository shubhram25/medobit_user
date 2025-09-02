import { doc, setDoc, getDoc, updateDoc, enableNetwork, disableNetwork } from 'firebase/firestore';
import { db } from '@/config/firebase';

export interface UserProfileData {
  fullName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  profileImage?: string;
  accountStats: {
    totalOrders: number;
    totalAppointments: number;
    totalPrescriptions: number;
    memberSince: string;
  };
  firebaseUid: string;
  createdAt: string;
  updatedAt: string;
}

export const firestoreService = {
  // Save user profile to Firestore
  async saveUserProfile(uid: string, profileData: Partial<UserProfileData>) {
    try {
      const userRef = doc(db, 'users', uid);
      const dataToSave = {
        ...profileData,
        updatedAt: new Date().toISOString()
      };
      
      // Use timeout to prevent hanging
      const savePromise = setDoc(userRef, dataToSave, { merge: true });
      await Promise.race([
        savePromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore timeout')), 10000))
      ]);
      
      console.log('User profile saved to Firestore');
      return { success: true };
    } catch (error) {
      console.warn('Firestore save failed, data will be stored locally only:', error);
      return { success: false, error };
    }
  },

  // Get user profile from Firestore
  async getUserProfile(uid: string): Promise<{ success: boolean; data?: UserProfileData; error?: any }> {
    try {
      const userRef = doc(db, 'users', uid);
      
      // Use timeout to prevent hanging
      const getPromise = getDoc(userRef);
      const docSnap = await Promise.race([
        getPromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore timeout')), 5000))
      ]) as any;
      
      if (docSnap && docSnap.exists()) {
        return { success: true, data: docSnap.data() as UserProfileData };
      } else {
        return { success: false, error: 'User profile not found' };
      }
    } catch (error) {
      console.warn('Firestore get failed, will use local storage:', error);
      return { success: false, error };
    }
  },

  // Update user profile in Firestore
  async updateUserProfile(uid: string, updates: Partial<UserProfileData>) {
    try {
      const userRef = doc(db, 'users', uid);
      const dataToUpdate = {
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      await updateDoc(userRef, dataToUpdate);
      console.log('User profile updated in Firestore');
      return { success: true };
    } catch (error) {
      console.error('Error updating user profile in Firestore:', error);
      return { success: false, error };
    }
  }
};

export default firestoreService;
