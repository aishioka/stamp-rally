// src/lib/firebase.ts
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore'; // Corrected import for Firestore type
import { getAuth, Auth } from 'firebase/auth'; // Corrected import for Auth type

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null; // Corrected type annotation
let auth: Auth | null = null; // Corrected type annotation

// Initialize Firebase only if API key is present
if (firebaseConfig.apiKey) {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  db = getFirestore(app);
  auth = getAuth(app); // Optional, if you plan to use Firebase Authentication
} else {
  console.warn("Firebase not initialized: Missing NEXT_PUBLIC_FIREBASE_API_KEY. This is expected during build if not deployed to Vercel/similar.");
}

export { app, db, auth };
