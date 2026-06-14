import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_URL}/api`
});

export const getClasses = async () => {
  const response = await api.get('/syllabus/classes');
  return response.data;
};

export const getSubjects = async (classLevel) => {
  const response = await api.get(`/syllabus/${classLevel}`);
  return response.data;
};

export const createChatStream = async (message, context, onMessage, onError, onComplete) => {
  try {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        ...context
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n\n');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const dataStr = line.slice(6);
          if (dataStr === '[DONE]') {
            onComplete();
            return;
          }
          
          try {
            const data = JSON.stringify(JSON.parse(dataStr)); // validation
            onMessage(JSON.parse(data).text);
          } catch (e) {
            // handle partial chunks if needed, but fetch API chunks are usually complete events here
          }
        }
      }
    }
  } catch (error) {
    console.error("Stream error:", error);
    onError(error);
  }
};
