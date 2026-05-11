import { getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  getRedirectResult,
  getAuth,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const REQUIRED_FIREBASE_KEYS = ["apiKey", "authDomain", "projectId", "appId"];

function cleanValue(value) {
  return String(value || "").trim();
}

function isPlaceholder(value) {
  const text = cleanValue(value);
  return !text || text.startsWith("PASTE_") || text === "undefined" || text === "null";
}

export function getFirebaseConfig() {
  if (typeof window !== "undefined" && window.FIREBASE_CONFIG) {
    return window.FIREBASE_CONFIG;
  }

  return {
    apiKey: import.meta.env?.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env?.VITE_FIREBASE_APP_ID,
    storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID,
    measurementId: import.meta.env?.VITE_FIREBASE_MEASUREMENT_ID,
  };
}

export function isFirebaseConfigured(config = getFirebaseConfig()) {
  return REQUIRED_FIREBASE_KEYS.every((key) => !isPlaceholder(config?.[key]));
}

export function getConfiguredFirebaseApp() {
  const config = getFirebaseConfig();
  if (!isFirebaseConfigured(config)) return null;

  const appName = `airdrop-nexgen-${cleanValue(config.projectId)}`;
  return getApps().find((app) => app.name === appName) || initializeApp(config, appName);
}

export function getConfiguredFirebaseAuth() {
  const app = getConfiguredFirebaseApp();
  if (!app) return null;
  return getAuth(app);
}

export function getConfiguredFirebaseDb() {
  const app = getConfiguredFirebaseApp();
  if (!app) return null;
  return getFirestore(app);
}

export {
  GoogleAuthProvider,
  browserLocalPersistence,
  getRedirectResult,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signInWithRedirect,
  signOut,
};
