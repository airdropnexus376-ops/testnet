import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addDoc, collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { getConfiguredFirebaseDb, isFirebaseConfigured } from "../utils/firebase.js";

const ROOM_ID = "airdrop-nexgen-main";
const INITIAL_MESSAGE_LIMIT = 80;
const MESSAGE_PAGE_SIZE = 80;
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
    name: data.name || "Google User",
    email: data.email || "",
    picture: data.picture || "",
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
  if (code === "permission-denied") return "Firestore menolak kirim chat. Publish ulang firestore.rules terbaru agar user bisa kirim pesan berkali-kali.";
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
  const [messageLimit, setMessageLimit] = useState(INITIAL_MESSAGE_LIMIT);
  const [typingUsers, setTypingUsers] = useState([]);
  const draftRef = useRef("");
  const typingUsersRef = useRef([]);

  const firebaseConfigured = useMemo(() => isFirebaseConfigured(), []);
  const canUseChat = firebaseConfigured && isGoogleFirebaseUser(authUser);
  const currentUserId = authUser?.uid || authUser?.sub || "";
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
    const messagesQuery = query(messagesRef, orderBy("createdAt", "desc"), limit(messageLimit));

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
  }, [canUseChat, db, messageLimit]);

  useEffect(() => {
    if (!canUseChat || !db || !currentUserId) {
      typingUsersRef.current = [];
      setTypingUsers([]);
      return undefined;
    }

    const typingRef = collection(db, "chatRooms", ROOM_ID, "typing");
    const unsubscribe = onSnapshot(
      typingRef,
      (snapshot) => {
        typingUsersRef.current = snapshot.docs.map(normalizeTypingUser);
        setTypingUsers(getActiveTypingUsers(typingUsersRef.current, currentUserId));
      },
      (err) => {
        console.error("Typing presence failed", err);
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

    const typingDoc = doc(db, "chatRooms", ROOM_ID, "typing", currentUserId);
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
        console.error("Typing update failed", err);
      });
    }, TYPING_UPDATE_DELAY_MS);

    return () => window.clearTimeout(updateTyping);
  }, [authUser, canUseChat, currentUserId, db, draft]);

  useEffect(() => {
    if (!canUseChat || !db || !currentUserId) return undefined;

    const typingDoc = doc(db, "chatRooms", ROOM_ID, "typing", currentUserId);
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
      if (!text || !canUseChat || !db) return false;

      setSending(true);
      setError("");
      const payload = {
        text,
        uid: authUser.uid || authUser.sub,
        name: authUser.name || authUser.email,
        email: authUser.email,
        picture: authUser.picture || "",
        createdAt: serverTimestamp(),
        clientCreatedAt: new Date().toISOString(),
      };

      if (replyToMessage?.id) {
        payload.replyTo = {
          id: replyToMessage.id,
          uid: replyToMessage.uid || "",
          name: replyToMessage.name || "Google User",
          text: String(replyToMessage.text || "").slice(0, 180),
        };
      }

      setDraft("");
      deleteDoc(doc(db, "chatRooms", ROOM_ID, "typing", authUser.uid || authUser.sub)).catch(() => {});
      addDoc(collection(db, "chatRooms", ROOM_ID, "messages"), payload).catch((err) => {
        console.error("Send chat failed", err);
        setError(getChatErrorMessage(err));
      }).finally(() => {
        setSending(false);
      });

      window.setTimeout(() => setSending(false), 300);
      return true;
    },
    [authUser, canUseChat, db, setDraft]
  );

  const loadMoreMessages = useCallback(() => {
    setMessageLimit((current) => current + MESSAGE_PAGE_SIZE);
  }, []);

  const editMessage = useCallback(
    async (messageId, nextText) => {
      const text = String(nextText || "").trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!messageId || !text || !canUseChat || !db) return false;

      try {
        setBusyMessageId(messageId);
        setError("");
        await updateDoc(doc(db, "chatRooms", ROOM_ID, "messages", messageId), {
          text,
          editedAt: serverTimestamp(),
          editedBy: authUser.uid || authUser.sub,
          clientEditedAt: new Date().toISOString(),
        });
        return true;
      } catch (err) {
        console.error("Edit chat failed", err);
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
        await deleteDoc(doc(db, "chatRooms", ROOM_ID, "messages", messageId));
        return true;
      } catch (err) {
        console.error("Delete chat failed", err);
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
    messageLimit,
    hasMoreMessages: messages.length >= messageLimit,
    loadMoreMessages,
    maxMessageLength: MAX_MESSAGE_LENGTH,
    sending,
    setDraft,
    sendMessage,
    typingUsers,
  };
}
