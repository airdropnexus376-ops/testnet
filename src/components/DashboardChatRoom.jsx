import { useEffect, useRef, useState } from "react";
import { useFirebaseChat } from "../hooks/useFirebaseChat.js";
import { Edit3, MessageCircle, Reply2, Send, ShieldCheck, Trash2, X } from "./icons.jsx";

function getMessageTime(message) {
  const date = message.createdAt?.toDate?.() || (message.clientCreatedAt ? new Date(message.clientCreatedAt) : null);
  if (!date || Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function getTypingLabel(users) {
  if (users.length === 1) return `${users[0].name} sedang mengetik`;
  if (users.length === 2) return `${users[0].name} dan ${users[1].name} sedang mengetik`;
  return `${users[0].name} dan ${users.length - 1} lainnya sedang mengetik`;
}

export default function DashboardChatRoom({ authUser }) {
  const {
    busyMessageId,
    canUseChat,
    deleteMessage,
    draft,
    editMessage,
    error,
    firebaseConfigured,
    hasMoreMessages,
    loadMoreMessages,
    loading,
    maxMessageLength,
    messages,
    messageLimit,
    setDraft,
    sendMessage,
    typingUsers,
  } = useFirebaseChat(authUser);
  const listRef = useRef(null);
  const scrollAnchorRef = useRef(null);
  const composerRef = useRef(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editDraft, setEditDraft] = useState("");
  const [replyTarget, setReplyTarget] = useState(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    if (scrollAnchorRef.current !== null) {
      list.scrollTop = list.scrollHeight - scrollAnchorRef.current;
      scrollAnchorRef.current = null;
      return;
    }

    list.scrollTop = list.scrollHeight;
  }, [messages.length]);

  const lockedReason = !firebaseConfigured
    ? "Firebase belum dikonfigurasi. Isi VITE_FIREBASE_* lalu aktifkan Firestore."
    : "Room chat hanya aktif untuk user yang login memakai Google Firebase.";

  function startEdit(message) {
    setDeleteConfirmId("");
    setReplyTarget(null);
    setEditingId(message.id);
    setEditDraft(message.text);
  }

  function cancelEdit() {
    setEditingId("");
    setEditDraft("");
  }

  async function handleEditSubmit(event, messageId) {
    event.preventDefault();
    const saved = await editMessage(messageId, editDraft);
    if (saved) cancelEdit();
  }

  async function handleDelete(messageId) {
    const deleted = await deleteMessage(messageId);
    if (deleted) {
      setDeleteConfirmId("");
      if (editingId === messageId) cancelEdit();
    }
  }

  function startReply(message) {
    setDeleteConfirmId("");
    setEditingId("");
    setEditDraft("");
    setReplyTarget(message);
  }

  function handleLoadMore() {
    if (listRef.current) scrollAnchorRef.current = listRef.current.scrollHeight;
    loadMoreMessages();
  }

  function handleSendMessage(event) {
    event?.preventDefault?.();
    const currentDraft = composerRef.current?.value || draft;
    const sent = sendMessage(currentDraft, replyTarget);
    if (sent) setReplyTarget(null);
    if (sent && composerRef.current) composerRef.current.focus();
  }

  function handleComposerKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      const currentDraft = event.currentTarget.value;
      if (currentDraft.trim()) handleSendMessage(event);
    }
  }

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
            {hasMoreMessages && (
              <button type="button" className="dashboard-chat-load-more" onClick={handleLoadMore} disabled={loading}>
                {loading ? "Memuat history..." : `Muat chat sebelumnya (${messageLimit}+ history)`}
              </button>
            )}
            {loading && <div className="dashboard-chat-empty">Memuat room chat...</div>}
            {!loading && messages.length === 0 && <div className="dashboard-chat-empty">Belum ada pesan. Mulai obrolan pertama.</div>}
            {messages.map((message) => {
              const own = message.uid && message.uid === (authUser?.uid || authUser?.sub);
              const isEditing = editingId === message.id;
              const isBusy = busyMessageId === message.id;
              const isEdited = Boolean(message.editedAt || message.clientEditedAt);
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
                      <span className="dashboard-chat-time-row">
                        {isEdited && <em>edited</em>}
                        <time>{getMessageTime(message)}</time>
                      </span>
                    </div>
                    {message.replyTo && (
                      <div className="dashboard-chat-reply-preview">
                        <strong>{message.replyTo.uid === (authUser?.uid || authUser?.sub) ? "Kamu" : message.replyTo.name}</strong>
                        <span>{message.replyTo.text}</span>
                      </div>
                    )}
                    {isEditing ? (
                      <form className="dashboard-chat-edit-form" onSubmit={(event) => handleEditSubmit(event, message.id)}>
                        <textarea
                          value={editDraft}
                          onChange={(event) => setEditDraft(event.target.value)}
                          maxLength={maxMessageLength}
                          autoFocus
                          aria-label="Edit chat message"
                        />
                        <div className="dashboard-chat-edit-actions">
                          <button type="submit" disabled={isBusy || !editDraft.trim() || editDraft.trim() === message.text}>
                            Simpan
                          </button>
                          <button type="button" className="is-ghost" onClick={cancelEdit} disabled={isBusy}>
                            Batal
                          </button>
                        </div>
                      </form>
                    ) : (
                      <p>{message.text}</p>
                    )}
                    {!isEditing && (
                      <div className="dashboard-chat-actions">
                        {own && deleteConfirmId === message.id ? (
                          <>
                            <button type="button" className="is-danger" onClick={() => handleDelete(message.id)} disabled={isBusy}>
                              {isBusy ? "Menghapus..." : "Hapus?"}
                            </button>
                            <button type="button" onClick={() => setDeleteConfirmId("")} disabled={isBusy}>
                              Batal
                            </button>
                          </>
                        ) : (
                          <>
                            <button type="button" onClick={() => startReply(message)} disabled={isBusy} aria-label="Reply chat">
                              <Reply2 className="h-3.5 w-3.5" />
                              Balas
                            </button>
                            {own && (
                              <>
                                <button type="button" onClick={() => startEdit(message)} disabled={isBusy} aria-label="Edit chat">
                                  <Edit3 className="h-3.5 w-3.5" />
                                  Edit
                                </button>
                                <button type="button" onClick={() => setDeleteConfirmId(message.id)} disabled={isBusy} aria-label="Delete chat">
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Hapus
                                </button>
                              </>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  {own && (
                    <img
                      src={message.picture || "https://www.gstatic.com/images/branding/product/1x/avatar_circle_blue_512dp.png"}
                      alt=""
                      className="dashboard-chat-avatar"
                    />
                  )}
                </article>
              );
            })}
            {typingUsers.length > 0 && (
              <div className="dashboard-typing-indicator" aria-live="polite">
                <div className="dashboard-typing-avatars" aria-hidden="true">
                  {typingUsers.map((user) => (
                    <img
                      key={user.uid}
                      src={user.picture || "https://www.gstatic.com/images/branding/product/1x/avatar_circle_blue_512dp.png"}
                      alt=""
                      className="dashboard-typing-avatar"
                    />
                  ))}
                </div>
                <div className="dashboard-typing-bubble">
                  <strong>{getTypingLabel(typingUsers)}</strong>
                  <span className="dashboard-typing-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </div>
            )}
          </div>

          {error && <p className="dashboard-chat-error">{error}</p>}

          <form className="dashboard-chat-composer" onSubmit={(event) => event.preventDefault()}>
            {replyTarget && (
              <div className="dashboard-chat-replying">
                <div>
                  <strong>Balas {replyTarget.uid === (authUser?.uid || authUser?.sub) ? "pesan kamu" : replyTarget.name}</strong>
                  <span>{replyTarget.text}</span>
                </div>
                <button type="button" onClick={() => setReplyTarget(null)} aria-label="Cancel reply">
                  <X className="h-[14px] w-[14px]" />
                </button>
              </div>
            )}
            <div className="dashboard-chat-form">
              <textarea
                ref={composerRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleComposerKeyDown}
                maxLength={maxMessageLength}
                placeholder="Tulis pesan realtime untuk komunitas..."
                className="input-control"
                rows={1}
              />
              <button type="button" onClick={handleSendMessage} disabled={!draft.trim()} aria-label="Send chat message">
                <Send className="h-[18px] w-[18px]" />
              </button>
              {draft && (
                <button type="button" className="dashboard-chat-clear" onClick={() => setDraft("")} aria-label="Clear chat draft">
                  <X className="h-[15px] w-[15px]" />
                </button>
              )}
            </div>
          </form>
        </>
      )}
    </section>
  );
}
