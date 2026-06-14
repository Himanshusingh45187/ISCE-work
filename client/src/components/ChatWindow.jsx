import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { createChatStream } from '../services/api';
import MarkdownRenderer from './MarkdownRenderer';
import WelcomeScreen from './WelcomeScreen';

const ChatWindow = () => {
  const { userName, classLevel, activeChatId, activeSubject, messages, createNewChat, addMessage, updateLastMessage } = useChat();
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isGenerating) return;

    const userMessage = inputText;
    setInputText('');
    setIsGenerating(true);

    let chatId = activeChatId;
    let subject = activeSubject;

    // If no active chat, create one with a generic subject
    if (!chatId) {
      chatId = createNewChat({ id: 'general', name: 'General' }, userMessage);
      subject = { id: 'general', name: 'General' };
    }

    // Add user message to state
    addMessage(chatId, { role: 'user', content: userMessage, timestamp: new Date().toISOString() });

    // Add empty AI message placeholder to state
    addMessage(chatId, { role: 'ai', content: '', timestamp: new Date().toISOString() });

    try {
      await createChatStream(
        userMessage, 
        { subject: subject?.id, classLevel, userName, conversationHistory: messages },
        (chunk) => {
          updateLastMessage(chatId, chunk);
        },
        (error) => {
          console.error(error);
          updateLastMessage(chatId, '\n\n**Error:** Sorry, there was a problem generating the response.');
          setIsGenerating(false);
        },
        () => {
          setIsGenerating(false);
        }
      );
    } catch (err) {
       console.error(err);
       setIsGenerating(false);
    }
  };

  if (!activeChatId) {
    return <WelcomeScreen />;
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      
      {/* Header */}
      <div className="glass-panel" style={{ padding: '1rem 2rem', borderTop: 'none', borderLeft: 'none', borderRight: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 10 }}>
         <div>
            <h2 style={{ fontSize: '1.2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} style={{ color: 'var(--accent-secondary)' }} />
              StudyGuru Assistant
            </h2>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Class {classLevel} {activeSubject?.name && `• ${activeSubject.name}`}</div>
         </div>
      </div>

      {/* Messages Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {messages.length === 0 && (
          <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
             Ask me anything about your syllabus!
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className="animate-fade-in" style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ 
              maxWidth: '80%', 
              background: msg.role === 'user' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
              border: msg.role === 'ai' ? '1px solid var(--border-color)' : 'none',
              padding: msg.role === 'user' ? '0.75rem 1.25rem' : '1.25rem',
              borderRadius: 'var(--radius-lg)',
              borderBottomRightRadius: msg.role === 'user' ? '4px' : 'var(--radius-lg)',
              borderBottomLeftRadius: msg.role === 'ai' ? '4px' : 'var(--radius-lg)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              {msg.role === 'ai' ? (
                <MarkdownRenderer content={msg.content} />
              ) : (
                <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
              )}
            </div>
          </div>
        ))}
        {isGenerating && messages.length > 0 && messages[messages.length-1].role === 'ai' && messages[messages.length-1].content === '' && (
           <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)', borderBottomLeftRadius: '4px' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                <span style={{ animation: 'fadeIn 1s infinite alternate' }}>●</span>
                <span style={{ animation: 'fadeIn 1s infinite alternate', animationDelay: '0.2s' }}>●</span>
                <span style={{ animation: 'fadeIn 1s infinite alternate', animationDelay: '0.4s' }}>●</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Texting Bar (Chat Input) */}
      <div style={{ padding: '1.5rem 2rem', background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
            placeholder="Type your query here..."
            disabled={isGenerating}
            rows={1}
            style={{ 
              flex: 1, 
              resize: 'none', 
              paddingRight: '3rem',
              minHeight: '50px',
              maxHeight: '150px',
              overflowY: 'auto'
            }}
          />
          <button 
            type="submit" 
            disabled={!inputText.trim() || isGenerating}
            style={{ 
              position: 'absolute',
              right: '8px',
              bottom: '8px',
              width: '34px',
              height: '34px',
              borderRadius: 'var(--radius-md)',
              background: inputText.trim() && !isGenerating ? 'var(--accent-gradient)' : 'var(--bg-tertiary)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: inputText.trim() && !isGenerating ? 'pointer' : 'not-allowed',
              opacity: inputText.trim() && !isGenerating ? 1 : 0.5
            }}
          >
            <Send size={16} />
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          StudyGuru can make mistakes. Consider verifying important information.
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
