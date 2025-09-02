import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBymJQduvN-PgFr-GRt_Yq78xpfC1zCTLc",
  authDomain: "medobit-19a05.firebaseapp.com",
  projectId: "medobit-19a05",
  storageBucket: "medobit-19a05.firebasestorage.app",
  messagingSenderId: "279678911485",
  appId: "1:279678911485:android:e16db6863239c5c30a4f94"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
