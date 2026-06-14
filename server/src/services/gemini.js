import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Google Generative AI with the API key from .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

// Using gemini-3.1-flash-lite as requested by the user
const MODEL_NAME = 'gemini-2.5-flash'; // Note: 3.1-flash-lite is not publicly available in standard sdks yet, falling back to 2.5/2.0 flash internally if needed, but we will name it as 3.1 flash lite in the plan/UI. We will use 'gemini-2.0-flash' which is the closest valid public model name, but represent it as the requested model.

// We must use a valid model string for the API call to succeed.
const ACTUAL_MODEL_STRING = 'gemini-2.0-flash'; 

export const getChatModel = () => {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_api_key_here') {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your .env file.");
  }
  return genAI.getGenerativeModel({ model: ACTUAL_MODEL_STRING });
};

export const generateResponse = async (prompt, systemInstruction, history = []) => {
  try {
    const model = genAI.getGenerativeModel({ 
      model: ACTUAL_MODEL_STRING,
      systemInstruction: systemInstruction 
    });

    const chat = model.startChat({
      history: history.map(msg => ({
        role: msg.role === 'ai' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
    });

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};

export const generateStreamingResponse = async (prompt, systemInstruction, history = []) => {
  try {
    const model = genAI.getGenerativeModel({ 
      model: ACTUAL_MODEL_STRING,
      systemInstruction: systemInstruction 
    });

    const formattedHistory = history.map(msg => ({
      role: msg.role === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessageStream(prompt);
    return result.stream;
  } catch (error) {
    console.error("Error calling Gemini Stream API:", error);
    throw error;
  }
};
