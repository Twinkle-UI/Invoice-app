import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

/**
 * Firebase configuration using Vite environment variables.
 * Values are stored in `.env` file at project root (not committed to Git).
 *
 * Required variables in .env:
 *   VITE_FIREBASE_API_KEY
 *   VITE_FIREBASE_AUTH_DOMAIN
 *   VITE_FIREBASE_PROJECT_ID
 *   VITE_FIREBASE_STORAGE_BUCKET
 *   VITE_FIREBASE_MESSAGING_SENDER_ID
 *   VITE_FIREBASE_APP_ID
 */
const firebaseConfig = {
  apiKey: "AIzaSyDqmlde18ZGa1NTclGXx1ok0r1xWES8Z_c",
  authDomain: "invoice-app-43381.firebaseapp.com",
  projectId: "invoice-app-43381",
  storageBucket: "invoice-app-43381.firebasestorage.app",
  messagingSenderId: "776381751556",
  appId: "1:776381751556:web:622cd93881eabccfbe3051",
  measurementId: "G-VGMZ41VFQX",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
