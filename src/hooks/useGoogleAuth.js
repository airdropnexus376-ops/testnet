import { useCallback, useEffect, useMemo, useState } from "react";
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  getConfiguredFirebaseAuth,
  getFirebaseConfig,
  getRedirectResult,
  isFirebaseConfigured,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from "../utils/firebase.js";
import { useLocalState } from "./useLocalState.js";

function normalizeFirebaseUser(user) {
  return {
    provider: "firebase-google",
    name: user.displayName || user.email || "Google User",
    email: user.email || "",
    picture: user.photoURL || "",
    sub: user.uid || "",
    uid: user.uid || "",
    loginAt: new Date().toISOString(),
  };
}

function getFirebaseErrorMessage(error) {
  const code = error?.code || "";
  const projectId = getFirebaseConfig()?.projectId || "project Firebase";
  if (code === "auth/popup-closed-by-user") return "Popup login ditutup sebelum selesai.";
  if (code === "auth/popup-blocked") return "Popup login diblokir browser. Izinkan popup untuk website ini.";
  if (code === "auth/unauthorized-domain") return "Domain belum ditambahkan ke Authorized domains di Firebase Authentication.";
  if (code === "auth/operation-not-allowed") return `Google provider belum diaktifkan di Firebase Authentication project ${projectId}.`;
  if (code === "auth/configuration-not-found") return `Firebase Authentication project ${projectId} belum aktif. Buka Firebase Console > Authentication > Get started, lalu aktifkan Google provider.`;
  return "Login Google via Firebase gagal. Cek konfigurasi Firebase, Google provider, dan authorized domain.";
}

export function useGoogleAuth() {
  const [authUser, setAuthUser] = useLocalState("anx_google_auth_user_v1", null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const firebaseConfigured = useMemo(() => isFirebaseConfigured(), []);
  const firebaseAuth = useMemo(() => {
    if (!firebaseConfigured) return null;
    try {
      return getConfiguredFirebaseAuth();
    } catch (error) {
      console.error("Firebase init failed", error);
      return null;
    }
  }, [firebaseConfigured]);

  useEffect(() => {
    if (!firebaseConfigured || !firebaseAuth) {
      setAuthReady(false);
      return undefined;
    }

    setAuthLoading(true);
    setPersistence(firebaseAuth, browserLocalPersistence)
      .then(() => getRedirectResult(firebaseAuth))
      .then((result) => {
        if (result?.user?.email) setAuthUser(normalizeFirebaseUser(result.user));
      })
      .catch((error) => {
        console.error("Firebase redirect result failed", error);
        setAuthError(getFirebaseErrorMessage(error));
      });

    const unsubscribe = onAuthStateChanged(
      firebaseAuth,
      (user) => {
        if (user) {
          setAuthUser(normalizeFirebaseUser(user));
        } else {
          setAuthUser((current) => (current?.provider === "firebase-google" ? null : current));
        }
        setAuthReady(true);
        setAuthLoading(false);
        setAuthError("");
      },
      (error) => {
        console.error("Firebase auth state failed", error);
        setAuthReady(false);
        setAuthLoading(false);
        setAuthError(getFirebaseErrorMessage(error));
      }
    );

    return unsubscribe;
  }, [firebaseAuth, firebaseConfigured, setAuthUser]);

  const initializeGoogle = useCallback(async () => {
    if (!firebaseConfigured || !firebaseAuth) {
      setAuthReady(false);
      setAuthLoading(false);
      setAuthError("Firebase belum dikonfigurasi. Isi VITE_FIREBASE_* dan aktifkan Google provider di Firebase Authentication.");
      return false;
    }

    setAuthReady(true);
    setAuthError("");
    return true;
  }, [firebaseAuth, firebaseConfigured]);

  const loginWithGoogle = useCallback(async () => {
    if (!firebaseConfigured || !firebaseAuth) {
      setAuthError("Firebase belum dikonfigurasi. Isi VITE_FIREBASE_* dan aktifkan Google provider di Firebase Authentication.");
      return;
    }

    try {
      setAuthLoading(true);
      setAuthError("");
      await setPersistence(firebaseAuth, browserLocalPersistence);

      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });

      const result = await signInWithPopup(firebaseAuth, provider);
      if (!result.user?.email) throw new Error("Firebase user email tidak ditemukan.");
      setAuthUser(normalizeFirebaseUser(result.user));
    } catch (error) {
      console.error("Firebase Google login failed", error);
      if (error?.code === "auth/popup-blocked") {
        try {
          const provider = new GoogleAuthProvider();
          provider.setCustomParameters({ prompt: "select_account" });
          await signInWithRedirect(firebaseAuth, provider);
          return;
        } catch (redirectError) {
          console.error("Firebase Google redirect failed", redirectError);
          setAuthError(getFirebaseErrorMessage(redirectError));
        }
      } else {
        setAuthError(getFirebaseErrorMessage(error));
      }
    } finally {
      setAuthLoading(false);
    }
  }, [firebaseAuth, firebaseConfigured, setAuthUser]);

  const loginDemoLocal = useCallback(() => {
    setAuthUser({
      provider: "demo",
      name: "Airdrop Nexgen Demo",
      email: "demo@airdropnexgen.local",
      picture: "",
      sub: "demo-local-user",
      loginAt: new Date().toISOString(),
    });
    setAuthError("");
    setAuthLoading(false);
  }, [setAuthUser]);

  const logout = useCallback(async () => {
    try {
      if (firebaseAuth) await signOut(firebaseAuth);
    } catch (error) {
      console.error("Firebase logout failed", error);
    }
    setAuthUser(null);
    setAuthError("");
    setAuthLoading(false);
  }, [firebaseAuth, setAuthUser]);

  return {
    authUser,
    authReady,
    authLoading,
    authError,
    googleConfigured: firebaseConfigured,
    googleClientId: "",
    firebaseConfigured,
    initializeGoogle,
    loginWithGoogle,
    loginDemoLocal,
    logout,
  };
}
