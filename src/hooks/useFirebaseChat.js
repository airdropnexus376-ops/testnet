import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addDoc, collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db as firebaseDb, getConfiguredFirebaseDb, isFirebaseConfigured } from "../utils/firebase.js";

const MESSAGE_LIMIT = 100;
const MAX_MESSAGE_LENGTH = 1200;
const MAX_TYPING_USERS = 3;
const TYPING_STALE_MS = 9000;
const TYPING_UPDATE_DELAY_MS = 420;

function isGoogleFirebaseUser(authUser) {
  return authUser?.provider === "firebase-google" && Boolean(authUser?.email) && Boolean(authUser?.uid || authUser?.sub);
}

function normalizeMessage(docSnapshot) {
  const data = docSnapshot.data();
  return {
    id: docSnapshot.id,
    text: String(data.text || ""),
    uid: data.uid || "",
    name: data.displayName || data.name || "Google User",
    email: data.email || "",
    picture: data.photoURL || data.picture || "",
    createdAt: data.createdAt || null,
    editedAt: data.editedAt || null,
    clientCreatedAt: data.clientCreatedAt || "",
    clientEditedAt: data.clientEditedAt || "",
    replyTo: data.replyTo || null,
  };
}

function normalizeTypingUser(docSnapshot) {
  const data = docSnapshot.data();
  const clientTime = data.clientUpdatedAt ? Date.parse(data.clientUpdatedAt) : 0;
  const serverTime = data.updatedAt?.toMillis?.() || 0;

  return {
    id: docSnapshot.id,
    uid: data.uid || docSnapshot.id,
    name: data.name || "Google User",
    email: data.email || "",
    picture: data.picture || "",
    updatedAtMs: serverTime || clientTime || 0,
  };
}

function getActiveTypingUsers(users, currentUserId) {
  const now = Date.now();
  return users
    .filter((user) => user.uid && user.uid !== currentUserId && user.updatedAtMs && now - user.updatedAtMs < TYPING_STALE_MS)
    .sort((a, b) => b.updatedAtMs - a.updatedAtMs)
    .slice(0, MAX_TYPING_USERS);
}

function getChatErrorMessage(error) {
  const code = error?.code || "";
  if (code === "permission-denied") return "Firestore menolak akses chat. Publish ulang firestore.rules terbaru untuk collection messages.";
  if (code === "unavailable") return "Firestore sedang tidak tersedia. Coba beberapa saat lagi.";
  if (code === "failed-precondition") return "Firestore butuh index/rules tambahan untuk query chat.";
  if (code === "not-found") return "Pesan tidak ditemukan atau sudah dihapus.";
  return "Room chat gagal dimuat. Cek Firebase Firestore dan security rules.";
}

export function useFirebaseChat(authUser) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraftState] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [busyMessageId, setBusyMessageId] = useState("");
  const [error, setError] = useState("");
  const [typingUsers, setTypingUsers] = useState([]);
  const draftRef = useRef("");
  const typingUsersRef = useRef([]);

  const firebaseConfigured = useMemo(() => isFirebaseConfigured(), []);
  const canUseChat = firebaseConfigured && isGoogleFirebaseUser(authUser);
  const currentUserId = authUser?.uid || authUser?.sub || "";
  const db = useMemo(() => {
    if (!firebaseConfigured) return null;
    try {
      return firebaseDb || getConfiguredFirebaseDb();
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

    console.info("[Firestore Chat] subscribe messages", {
      canUseChat,
      uid: currentUserId,
      collection: "messages",
      limit: MESSAGE_LIMIT,
    });

    const messagesRef = collection(db, "messages");
    const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"), limit(MESSAGE_LIMIT));

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snapshot) => {
        setMessages(snapshot.docs.map(normalizeMessage));
        setLoading(false);
      },
      (err) => {
        console.error("[Firestore Chat] read failed", err);
        setError(getChatErrorMessage(err));
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [canUseChat, currentUserId, db]);

  useEffect(() => {
    if (!canUseChat || !db || !currentUserId) {
      typingUsersRef.current = [];
      setTypingUsers([]);
      return undefined;
    }

    const typingRef = collection(db, "typing");
    const unsubscribe = onSnapshot(
      typingRef,
      (snapshot) => {
        typingUsersRef.current = snapshot.docs.map(normalizeTypingUser);
        setTypingUsers(getActiveTypingUsers(typingUsersRef.current, currentUserId));
      },
      (err) => {
        console.error("[Firestore Chat] typing read failed", err);
      }
    );

    const pruneInterval = window.setInterval(() => {
      setTypingUsers(getActiveTypingUsers(typingUsersRef.current, currentUserId));
    }, 1800);

    return () => {
      window.clearInterval(pruneInterval);
      unsubscribe();
    };
  }, [canUseChat, currentUserId, db]);

  useEffect(() => {
    if (!canUseChat || !db || !currentUserId) return undefined;

    const typingDoc = doc(db, "typing", currentUserId);
    if (!draft.trim()) {
      deleteDoc(typingDoc).catch(() => {});
      return undefined;
    }

    const updateTyping = window.setTimeout(() => {
      setDoc(
        typingDoc,
        {
          uid: currentUserId,
          name: authUser.name || authUser.email || "Google User",
          email: authUser.email || "",
          picture: authUser.picture || "",
          updatedAt: serverTimestamp(),
          clientUpdatedAt: new Date().toISOString(),
        },
        { merge: true }
      ).catch((err) => {
        console.error("[Firestore Chat] typing update failed", err);
      });
    }, TYPING_UPDATE_DELAY_MS);

    return () => window.clearTimeout(updateTyping);
  }, [authUser, canUseChat, currentUserId, db, draft]);

  useEffect(() => {
    if (!canUseChat || !db || !currentUserId) return undefined;

    const typingDoc = doc(db, "typing", currentUserId);
    const clearTyping = () => deleteDoc(typingDoc).catch(() => {});
    window.addEventListener("beforeunload", clearTyping);

    return () => {
      window.removeEventListener("beforeunload", clearTyping);
      clearTyping();
    };
  }, [canUseChat, currentUserId, db]);

  const setDraft = useCallback((nextValue) => {
    setDraftState((current) => {
      const resolved = typeof nextValue === "function" ? nextValue(current) : nextValue;
      draftRef.current = String(resolved || "");
      return draftRef.current;
    });
  }, []);

  const sendMessage = useCallback(
    (messageText = "", replyToMessage = null) => {
      const rawText = messageText || draftRef.current;
      const text = rawText.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!text) return false;
      if (!canUseChat || !db) {
        const nextError = !db ? "Firestore belum siap. Cek konfigurasi VITE_FIREBASE_*." : "Login Google diperlukan sebelum mengirim chat.";
        console.error("[Firestore Chat] send blocked", { reason: nextError, canUseChat, hasDb: Boolean(db) });
        setError(nextError);
        return false;
      }

      setSending(true);
      setError("");
      const payload = {
        text,
        uid: authUser.uid || authUser.sub,
        displayName: authUser.name || authUser.email || "User",
        photoURL: authUser.picture || "",
        createdAt: serverTimestamp(),
      };

      setDraft("");
      console.info("[Firestore Chat] send message", {
        uid: payload.uid,
        collection: "messages",
        length: text.length,
        hasReplyTarget: Boolean(replyToMessage?.id),
      });
      deleteDoc(doc(db, "typing", authUser.uid || authUser.sub)).catch(() => {});
      addDoc(collection(db, "messages"), payload).catch((err) => {
        console.error("[Firestore Chat] send failed", err);
        setError(getChatErrorMessage(err));
      }).finally(() => {
        setSending(false);
      });

      window.setTimeout(() => setSending(false), 300);
      return true;
    },
    [authUser, canUseChat, db, setDraft]
  );

  const loadMoreMessages = useCallback(() => {}, []);

  const editMessage = useCallback(
    async (messageId, nextText) => {
      const text = String(nextText || "").trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!messageId || !text || !canUseChat || !db) return false;

      try {
        setBusyMessageId(messageId);
        setError("");
        await updateDoc(doc(db, "messages", messageId), {
          text,
          editedAt: serverTimestamp(),
          editedBy: authUser.uid || authUser.sub,
          clientEditedAt: new Date().toISOString(),
        });
        return true;
      } catch (err) {
        console.error("[Firestore Chat] edit failed", err);
        setError(getChatErrorMessage(err));
        return false;
      } finally {
        setBusyMessageId("");
      }
    },
    [authUser, canUseChat, db]
  );

  const deleteMessage = useCallback(
    async (messageId) => {
      if (!messageId || !canUseChat || !db) return false;

      try {
        setBusyMessageId(messageId);
        setError("");
        await deleteDoc(doc(db, "messages", messageId));
        return true;
      } catch (err) {
        console.error("[Firestore Chat] delete failed", err);
        setError(getChatErrorMessage(err));
        return false;
      } finally {
        setBusyMessageId("");
      }
    },
    [canUseChat, db]
  );

  return {
    canUseChat,
    draft,
    error,
    busyMessageId,
    deleteMessage,
    editMessage,
    firebaseConfigured,
    loading,
    messages,
    messageLimit: MESSAGE_LIMIT,
    hasMoreMessages: false,
    loadMoreMessages,
    maxMessageLength: MAX_MESSAGE_LENGTH,
    sending,
    setDraft,
    sendMessage,
    typingUsers,
  };
}
