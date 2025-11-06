// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// ✅ Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBzScwgF5vrr6d8GssoySz-xsRrR3oZuts",
  authDomain: "restaurant-reviews-1219b.firebaseapp.com",
  projectId: "restaurant-reviews-1219b",
  storageBucket: "restaurant-reviews-1219b.firebasestorage.app",
  messagingSenderId: "32217220209",
  appId: "1:32217220209:web:54dc0666cd112aaf62c7d0",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export your Firebase services (after initialization)
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
