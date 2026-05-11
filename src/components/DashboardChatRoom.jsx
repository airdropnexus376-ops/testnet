import { useEffect, useRef } from "react";
import { useFirebaseChat } from "../hooks/useFirebaseChat.js";
import { MessageCircle, Send, ShieldCheck } from "./icons.jsx";

function getMessageTime(message) {
  const date = message.createdAt?.toDate?.() || (message.clientCreatedAt ? new Date(message.clientCreatedAt) : null);
  if (!date || Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function DashboardChatRoom({ authUser }) {
  const { canUseChat, draft, error, firebaseConfigured, loading, messages, sending, setDraft, sendMessage } = useFirebaseChat(authUser);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages.length]);

  const lockedReason = !firebaseConfigured
    ? "Firebase belum dikonfigurasi. Isi VITE_FIREBASE_* lalu aktifkan Firestore."
    : "Room chat hanya aktif untuk user yang login memakai Google Firebase.";

  return (
    <section className="dashboard-chat-room premium-card">
      <div className="dashboard-chat-header">
        <div className="flex min-w-0 items-center gap-3">
          <span className="dashboard-chat-icon icon-shell icon-motion-command">
            <MessageCircle className="relative z-10 h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="dashboard-chat-kicker">Google User Room</p>
            <h2 className="dashboard-chat-title">Airdrop Nexgen Chat</h2>
          </div>
        </div>
        <span className={`dashboard-chat-status ${canUseChat ? "is-live" : "is-locked"}`}>
          <span />
          {canUseChat ? "Live" : "Locked"}
        </span>
      </div>

      {!canUseChat ? (
        <div className="dashboard-chat-locked">
          <ShieldCheck className="h-7 w-7 text-blue-500 dark:text-cyan-200" />
          <div>
            <h3>Login Google diperlukan</h3>
            <p>{lockedReason}</p>
          </div>
        </div>
      ) : (
        <>
          <div ref={listRef} className="dashboard-chat-list" aria-live="polite">
            {loading && <div className="dashboard-chat-empty">Memuat room chat...</div>}
            {!loading && messages.length === 0 && <div className="dashboard-chat-empty">Belum ada pesan. Mulai obrolan pertama.</div>}
            {messages.map((message) => {
              const own = message.uid && message.uid === (authUser?.uid || authUser?.sub);
              return (
                <article key={message.id} className={`dashboard-chat-message ${own ? "is-own" : ""}`}>
                  {!own && (
                    <img
                      src={message.picture || "https://www.gstatic.com/images/branding/product/1x/avatar_circle_blue_512dp.png"}
                      alt=""
                      className="dashboard-chat-avatar"
                    />
                  )}
                  <div className="dashboard-chat-bubble">
                    <div className="dashboard-chat-meta">
                      <span>{own ? "Kamu" : message.name}</span>
                      <time>{getMessageTime(message)}</time>
                    </div>
                    <p>{message.text}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {error && <p className="dashboard-chat-error">{error}</p>}

          <form className="dashboard-chat-form" onSubmit={sendMessage}>
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={420}
              placeholder="Tulis pesan untuk user Google..."
              className="input-control"
            />
            <button type="submit" disabled={sending || !draft.trim()} aria-label="Send chat message">
              <Send className="h-[18px] w-[18px]" />
            </button>
          </form>
        </>
      )}
    </section>
  );
}
