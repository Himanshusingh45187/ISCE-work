import express from 'express';
import { generateResponse, generateStreamingResponse } from '../services/gemini.js';
import { buildPrompt } from '../services/promptBuilder.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { message, subject, classLevel, userName, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const { systemInstruction, prompt } = buildPrompt(message, { subject, classLevel, userName });

    // Set up SSE headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders(); // flush the headers to establish SSE

    const stream = await generateStreamingResponse(prompt, systemInstruction, conversationHistory);
    
    for await (const chunk of stream) {
      const chunkText = chunk.text();
      // Send data to client in SSE format
      res.write(`data: ${JSON.stringify({ text: chunkText })}\n\n`);
    }

    res.write('data: [DONE]\n\n');
    res.end();

  } catch (error) {
    console.error('Chat API Error:', error);
    // If headers are already sent, we can't send a 500 status code easily in SSE.
    // We send an error event instead.
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to generate response' });
    } else {
      res.write(`event: error\ndata: ${JSON.stringify({ message: 'Error generating response' })}\n\n`);
      res.end();
    }
  }
});

router.post('/quick', async (req, res) => {
    try {
      const { message, subject, classLevel, userName } = req.body;
  
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }
  
      const { systemInstruction, prompt } = buildPrompt(message, { subject, classLevel, userName });
  
      const responseText = await generateResponse(prompt, systemInstruction, []);
      
      res.json({ response: responseText });
  
    } catch (error) {
      console.error('Quick Chat API Error:', error);
      res.status(500).json({ error: 'Failed to generate response' });
    }
  });

export default router;
