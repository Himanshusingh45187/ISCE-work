import React from 'react';
import { useChat } from '../context/ChatContext';
import { BookOpen, Calculator, Beaker, Globe, Languages, Terminal, Atom } from 'lucide-react';

const SUBJECTS = [
  { id: 'physics', name: 'Physics', icon: Atom, color: '#ec4899' },
  { id: 'chemistry', name: 'Chemistry', icon: Beaker, color: '#8b5cf6' },
  { id: 'mathematics', name: 'Mathematics', icon: Calculator, color: '#3b82f6' },
  { id: 'english', name: 'English', icon: BookOpen, color: '#10b981' },
  { id: 'hindi', name: 'Hindi', icon: Languages, color: '#f59e0b' },
  { id: 'history', name: 'History & Civics', icon: Globe, color: '#6366f1' },
  { id: 'computer', name: 'Computer Science', icon: Terminal, color: '#14b8a6' },
];

const WelcomeScreen = () => {
  const { userName, classLevel, saveProfile, createNewChat } = useChat();
  const [tempName, setTempName] = React.useState(userName);
  const [tempClass, setTempClass] = React.useState(classLevel);

  const handleStart = (e) => {
    e.preventDefault();
    if (tempName && tempClass) {
      saveProfile(tempName, tempClass);
    }
  };

  const handleQuickStart = (subjectId, subjectName, query) => {
    createNewChat({ id: subjectId, name: subjectName }, query);
  };

  if (!userName || !classLevel) {
    return (
      <div className="welcome-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '2rem', textAlign: 'center' }}>
        <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to StudyGuru</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.2rem' }}>Your personal ICSE AI Study Assistant</p>
        
        <form onSubmit={handleStart} className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '400px' }}>
          <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Your Name</label>
            <input 
              type="text" 
              value={tempName} 
              onChange={(e) => setTempName(e.target.value)} 
              placeholder="e.g. Rahul" 
              required
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Your Class</label>
            <select 
              value={tempClass} 
              onChange={(e) => setTempClass(e.target.value)} 
              required
              style={{ width: '100%' }}
            >
              <option value="">Select Class</option>
              {[12, 11, 10, 9, 8, 7].map(c => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Start Learning</button>
        </form>
      </div>
    );
  }

  return (
    <div className="welcome-dashboard animate-fade-in" style={{ padding: '3rem', height: '100%', overflowY: 'auto' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Hello, <span className="gradient-text">{userName}</span>!</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem' }}>Ready to master Class {classLevel}?</p>

      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Select a Subject to begin:</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        {SUBJECTS.map(subject => {
          const Icon = subject.icon;
          return (
            <div 
              key={subject.id} 
              className="glass-panel"
              onClick={() => handleQuickStart(subject.id, subject.name, `I want to study ${subject.name}. What are the important chapters?`)}
              style={{ 
                padding: '1.5rem', 
                borderRadius: 'var(--radius-lg)', 
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ padding: '1rem', borderRadius: '50%', background: `${subject.color}20`, color: subject.color }}>
                <Icon size={32} />
              </div>
              <h3 style={{ fontSize: '1.1rem' }}>{subject.name}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WelcomeScreen;
