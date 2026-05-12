import { getApp, getApps, initializeApp } from "firebase/app";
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
const FIREBASE_ENV_KEYS = {
  apiKey: "VITE_FIREBASE_API_KEY",
  authDomain: "VITE_FIREBASE_AUTH_DOMAIN",
  projectId: "VITE_FIREBASE_PROJECT_ID",
  storageBucket: "VITE_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "VITE_FIREBASE_MESSAGING_SENDER_ID",
  appId: "VITE_FIREBASE_APP_ID",
};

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
    apiKey: import.meta.env?.[FIREBASE_ENV_KEYS.apiKey],
    authDomain: import.meta.env?.[FIREBASE_ENV_KEYS.authDomain],
    projectId: import.meta.env?.[FIREBASE_ENV_KEYS.projectId],
    appId: import.meta.env?.[FIREBASE_ENV_KEYS.appId],
    storageBucket: import.meta.env?.[FIREBASE_ENV_KEYS.storageBucket],
    messagingSenderId: import.meta.env?.[FIREBASE_ENV_KEYS.messagingSenderId],
    measurementId: import.meta.env?.VITE_FIREBASE_MEASUREMENT_ID,
  };
}

export function isFirebaseConfigured(config = getFirebaseConfig()) {
  return REQUIRED_FIREBASE_KEYS.every((key) => !isPlaceholder(config?.[key]));
}

function getMissingFirebaseEnvKeys(config = getFirebaseConfig()) {
  return REQUIRED_FIREBASE_KEYS.filter((key) => isPlaceholder(config?.[key])).map((key) => FIREBASE_ENV_KEYS[key] || key);
}

function initializeFirebaseApp(config) {
  if (!isFirebaseConfigured(config)) return null;

  try {
    return getApps().length ? getApp() : initializeApp(config);
  } catch (error) {
    if (getApps().length) return getApps()[0];
    throw error;
  }
}

export const firebaseConfig = getFirebaseConfig();
export const firebaseMissingEnvKeys = getMissingFirebaseEnvKeys(firebaseConfig);
export const firebaseConfigured = isFirebaseConfigured(firebaseConfig);
export const app = initializeFirebaseApp(firebaseConfig);
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({ prompt: "select_account" });

if (typeof console !== "undefined") {
  console.info("[Firebase] env status", {
    configured: firebaseConfigured,
    apiKey: !isPlaceholder(firebaseConfig.apiKey),
    authDomain: !isPlaceholder(firebaseConfig.authDomain),
    projectId: !isPlaceholder(firebaseConfig.projectId),
    storageBucket: !isPlaceholder(firebaseConfig.storageBucket),
    messagingSenderId: !isPlaceholder(firebaseConfig.messagingSenderId),
    appId: !isPlaceholder(firebaseConfig.appId),
    missing: firebaseMissingEnvKeys,
  });
}

export function getConfiguredFirebaseApp() {
  return app;
}

export function getConfiguredFirebaseAuth() {
  return auth;
}

export function getConfiguredFirebaseDb() {
  return db;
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
