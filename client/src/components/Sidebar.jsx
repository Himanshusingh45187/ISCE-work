import React from 'react';
import { MessageSquare, Plus, User, Trash2 } from 'lucide-react';
import { useChat } from '../context/ChatContext';

const Sidebar = () => {
  const { userName, classLevel, chatHistory, activeChatId, setActiveChatId, deleteChat, saveProfile } = useChat();

  return (
    <div className="sidebar" style={{ 
      width: 'var(--sidebar-width)', 
      background: 'var(--bg-secondary)', 
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }}>
      {/* New Chat Button */}
      <div style={{ padding: '1.5rem' }}>
        <button 
          onClick={() => setActiveChatId(null)}
          className="btn-primary" 
          style={{ 
            width: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '0.5rem',
            background: 'transparent',
            border: '1px solid var(--border-color)',
            boxShadow: 'none'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <Plus size={18} /> New Chat
        </button>
      </div>

      {/* History List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 1rem' }}>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem', paddingLeft: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
          History
        </div>
        {chatHistory.length === 0 ? (
          <div style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center' }}>
            No past chats. Start learning!
          </div>
        ) : (
          chatHistory.map(chat => (
            <div 
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                marginBottom: '0.25rem',
                background: activeChatId === chat.id ? 'var(--bg-tertiary)' : 'transparent',
                color: activeChatId === chat.id ? 'var(--text-primary)' : 'var(--text-secondary)'
              }}
              onMouseEnter={(e) => { if(activeChatId !== chat.id) e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
              onMouseLeave={(e) => { if(activeChatId !== chat.id) e.currentTarget.style.background = 'transparent' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                <MessageSquare size={16} style={{ flexShrink: 0 }} />
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.9rem' }}>
                  {chat.title}
                </span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteChat(chat.id); }}
                className="btn-icon" 
                style={{ opacity: activeChatId === chat.id ? 1 : 0, padding: '4px' }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* User Profile Footer */}
      {userName && (
        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: '50%', 
            background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' 
          }}>
            {userName.charAt(0).toUpperCase()}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Class {classLevel}</div>
          </div>
          <button onClick={() => saveProfile('', '')} className="btn-icon" title="Logout / Edit Profile">
            <User size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
