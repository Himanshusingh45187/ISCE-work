import React, { createContext, useState, useEffect, useContext } from 'react';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  // User Profile
  const [userName, setUserName] = useState(() => localStorage.getItem('sg_userName') || '');
  const [classLevel, setClassLevel] = useState(() => localStorage.getItem('sg_classLevel') || '');

  // Active Session State
  const [activeChatId, setActiveChatId] = useState(null);
  const [activeSubject, setActiveSubject] = useState(null);

  // Chat History Management
  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem('sg_chatHistory');
    return saved ? JSON.parse(saved) : [];
  });

  // Current Messages
  const [messages, setMessages] = useState([]);

  // Save profile to local storage
  useEffect(() => {
    if (userName) localStorage.setItem('sg_userName', userName);
    if (classLevel) localStorage.setItem('sg_classLevel', classLevel);
  }, [userName, classLevel]);

  // Save history to local storage
  useEffect(() => {
    localStorage.setItem('sg_chatHistory', JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Load active chat
  useEffect(() => {
    if (activeChatId) {
      const chat = chatHistory.find(c => c.id === activeChatId);
      if (chat) {
        setMessages(chat.messages);
        setActiveSubject(chat.subject);
      }
    } else {
      setMessages([]);
      setActiveSubject(null);
    }
  }, [activeChatId]);

  const saveProfile = (name, level) => {
    setUserName(name);
    setClassLevel(level);
  };

  const createNewChat = (subject, initialMessage) => {
    const id = crypto.randomUUID();
    const newChat = {
      id,
      title: initialMessage.substring(0, 30) + '...',
      subject,
      timestamp: new Date().toISOString(),
      messages: []
    };
    setChatHistory(prev => [newChat, ...prev]);
    setActiveChatId(id);
    return id;
  };

  const addMessage = (chatId, messageObj) => {
    setChatHistory(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: [...chat.messages, messageObj]
        };
      }
      return chat;
    }));
    
    if (activeChatId === chatId) {
      setMessages(prev => [...prev, messageObj]);
    }
  };

  const updateLastMessage = (chatId, textChunk) => {
    setChatHistory(prev => prev.map(chat => {
      if (chat.id === chatId) {
        const msgs = [...chat.messages];
        if (msgs.length > 0 && msgs[msgs.length - 1].role === 'ai') {
          msgs[msgs.length - 1].content += textChunk;
        }
        return { ...chat, messages: msgs };
      }
      return chat;
    }));

    if (activeChatId === chatId) {
      setMessages(prev => {
        const msgs = [...prev];
        if (msgs.length > 0 && msgs[msgs.length - 1].role === 'ai') {
          msgs[msgs.length - 1].content += textChunk;
        }
        return msgs;
      });
    }
  };

  const deleteChat = (id) => {
    setChatHistory(prev => prev.filter(c => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  };

  return (
    <ChatContext.Provider value={{
      userName, classLevel, saveProfile,
      chatHistory, activeChatId, setActiveChatId,
      activeSubject, messages, createNewChat, addMessage, updateLastMessage, deleteChat
    }}>
      {children}
    </ChatContext.Provider>
  );
};
