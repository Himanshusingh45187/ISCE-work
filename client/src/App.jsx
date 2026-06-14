import React from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { useChat } from './context/ChatContext';

function App() {
  const { userName, classLevel } = useChat();

  return (
    <div className="app-container">
      {userName && classLevel && <Sidebar />}
      <div className="main-content">
        <ChatWindow />
      </div>
    </div>
  );
}

export default App;
