import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD7r-mHvIGGO-NCmPMPeyH7YzuoJgmG_9o",
  authDomain: "tlxvideogen.firebaseapp.com",
  projectId: "tlxvideogen",
  storageBucket: "tlxvideogen.firebasestorage.app",
  messagingSenderId: "962460604808",
  appId: "1:962460604808:web:dcd820ac42e7aa0a39823d"
};

// Initialize Firebase (using singleton pattern to prevent re-initialization)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Export services so they can be imported elsewhere
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Optional: Force Google to always show the account picker
googleProvider.setCustomParameters({ prompt: 'select_account' });