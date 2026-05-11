import { useCallback, useEffect, useMemo, useState } from "react";
import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { getConfiguredFirebaseDb, isFirebaseConfigured } from "../utils/firebase.js";

const ROOM_ID = "airdrop-nexgen-main";
const MAX_MESSAGE_LENGTH = 420;

function isGoogleFirebaseUser(authUser) {
  return authUser?.provider === "firebase-google" && Boolean(authUser?.email) && Boolean(authUser?.uid || authUser?.sub);
}

function normalizeMessage(docSnapshot) {
  const data = docSnapshot.data();
  return {
    id: docSnapshot.id,
    text: String(data.text || ""),
    uid: data.uid || "",
    name: data.name || "Google User",
    email: data.email || "",
    picture: data.picture || "",
    createdAt: data.createdAt || null,
    clientCreatedAt: data.clientCreatedAt || "",
  };
}

function getChatErrorMessage(error) {
  const code = error?.code || "";
  if (code === "permission-denied") return "Firestore rules belum mengizinkan room chat untuk user login.";
  if (code === "unavailable") return "Firestore sedang tidak tersedia. Coba beberapa saat lagi.";
  if (code === "failed-precondition") return "Firestore butuh index/rules tambahan untuk query chat.";
  return "Room chat gagal dimuat. Cek Firebase Firestore dan security rules.";
}

export function useFirebaseChat(authUser) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const firebaseConfigured = useMemo(() => isFirebaseConfigured(), []);
  const canUseChat = firebaseConfigured && isGoogleFirebaseUser(authUser);
  const db = useMemo(() => {
    if (!firebaseConfigured) return null;
    try {
      return getConfiguredFirebaseDb();
    } catch (err) {
      console.error("Firestore init failed", err);
      return null;
    }
  }, [firebaseConfigured]);

  useEffect(() => {
    if (!canUseChat || !db) {
      setMessages([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    setError("");

    const messagesRef = collection(db, "chatRooms", ROOM_ID, "messages");
    const messagesQuery = query(messagesRef, orderBy("createdAt", "desc"), limit(36));

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snapshot) => {
        setMessages(snapshot.docs.map(normalizeMessage).reverse());
        setLoading(false);
      },
      (err) => {
        console.error("Firestore chat failed", err);
        setError(getChatErrorMessage(err));
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [canUseChat, db]);

  const sendMessage = useCallback(
    async (event) => {
      event?.preventDefault?.();
      const text = draft.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!text || !canUseChat || !db) return;

      try {
        setSending(true);
        setError("");
        await addDoc(collection(db, "chatRooms", ROOM_ID, "messages"), {
          text,
          uid: authUser.uid || authUser.sub,
          name: authUser.name || authUser.email,
          email: authUser.email,
          picture: authUser.picture || "",
          createdAt: serverTimestamp(),
          clientCreatedAt: new Date().toISOString(),
        });
        setDraft("");
      } catch (err) {
        console.error("Send chat failed", err);
        setError(getChatErrorMessage(err));
      } finally {
        setSending(false);
      }
    },
    [authUser, canUseChat, db, draft]
  );

  return {
    canUseChat,
    draft,
    error,
    firebaseConfigured,
    loading,
    messages,
    sending,
    setDraft,
    sendMessage,
  };
}
