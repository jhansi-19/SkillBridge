'use client';

import { useEffect, useState, useRef } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import api from '@/lib/api';
import { getSocket } from '@/lib/socket';
import { useAuthStore } from '@/store/authStore';
import { useChatStore } from '@/store/chatStore';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function MessagesPage() {
  const user = useAuthStore((s) => s.user);
  const {
    conversations,
    activeConversation,
    messages,
    setConversations,
    setActiveConversation,
    setMessages,
    addMessage,
    typingUsers,
    setTyping,
  } = useChatStore();
  const [content, setContent] = useState('');
  const messagesEnd = useRef(null);

  useEffect(() => {
    api.get('/messages/conversations').then(({ data }) => {
      setConversations(data.conversations);
    });
  }, [setConversations]);

  useEffect(() => {
    if (!activeConversation || !user) return;
    const token = localStorage.getItem('accessToken');
    const socket = getSocket(token);

    socket?.emit('join-conversation', activeConversation._id);

    api.get(`/messages/${activeConversation._id}`).then(({ data }) => {
      setMessages(data.messages);
    });

    socket?.on('receive-message', (msg) => {
      if (msg.conversation === activeConversation._id || msg.conversation?._id === activeConversation._id) {
        addMessage(msg);
      }
    });

    socket?.on('typing', ({ conversationId }) => {
      if (conversationId === activeConversation._id) setTyping(conversationId, 'other', true);
    });

    socket?.on('stop-typing', ({ conversationId }) => {
      setTyping(conversationId, null, false);
    });

    return () => {
      socket?.off('receive-message');
      socket?.off('typing');
      socket?.off('stop-typing');
    };
  }, [activeConversation, user, setMessages, addMessage, setTyping]);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const selectConversation = (conv) => {
    setActiveConversation(conv);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!content.trim() || !activeConversation) return;

    const token = localStorage.getItem('accessToken');
    const socket = getSocket(token);

    socket?.emit('send-message', {
      conversationId: activeConversation._id,
      content,
    });

    try {
      const { data } = await api.post(`/messages/${activeConversation._id}`, { content });
      addMessage(data.message);
    } catch {
      /* socket may have handled */
    }
    setContent('');
  };

  const getOtherParticipant = (conv) =>
    conv.participants?.find((p) => p._id !== user?._id);

  return (
    <ProtectedRoute>
      <div style={{ padding: '1rem' }}>
        <div className={styles.page}>
          <div className={styles.list}>
            {conversations.map((conv) => {
              const other = getOtherParticipant(conv);
              return (
                <div
                  key={conv._id}
                  className={`${styles.listItem} ${activeConversation?._id === conv._id ? styles.active : ''}`}
                  onClick={() => selectConversation(conv)}
                >
                  <strong>{other?.name || 'Unknown'}</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {conv.lastMessage?.content?.slice(0, 40) || 'No messages yet'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className={styles.chat}>
            {activeConversation ? (
              <>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                  <strong>{getOtherParticipant(activeConversation)?.name}</strong>
                </div>
                <div className={styles.messages}>
                  {messages.map((msg) => (
                    <div
                      key={msg._id}
                      className={`${styles.message} ${
                        msg.sender?._id === user?._id || msg.sender === user?._id
                          ? styles.sent
                          : styles.received
                      }`}
                    >
                      {msg.content}
                    </div>
                  ))}
                  <div ref={messagesEnd} />
                </div>
                {typingUsers[activeConversation._id] && (
                  <div className={styles.typing}>Typing...</div>
                )}
                <form className={styles.inputArea} onSubmit={sendMessage}>
                  <input
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Type a message..."
                  />
                  <Button type="submit">Send</Button>
                </form>
              </>
            ) : (
              <div className={styles.empty}>Select a conversation</div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
