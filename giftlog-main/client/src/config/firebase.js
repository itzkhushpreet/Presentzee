import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBFLSQX4ob_LlrDjvC4IY4UwqkKA07VjAM",
  authDomain: "presentzee.firebaseapp.com",
  projectId: "presentzee",
  storageBucket: "presentzee.firebasestorage.app",
  messagingSenderId: "419732385478",
  appId: "1:419732385478:web:419ceea19ab5d6fc0cb1c7",
  measurementId: "G-2MTH2RR7Z7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Analytics (only in production)
let analytics = null;
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
  analytics = getAnalytics(app);
}
export { analytics };

export default app;
