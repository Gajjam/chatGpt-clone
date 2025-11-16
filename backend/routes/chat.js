import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getResponseForQuestion } from '../data/mockData.js';
import {
  createSession,
  getSession,
  getAllSessions,
  addMessageToSession,
  updateMessageFeedback
} from '../data/sessions.js';

const router = express.Router();

// Create a new chat session
router.post('/sessions/new', (req, res) => {
  const sessionId = uuidv4();
  const session = createSession(sessionId);
  
  res.json({
    success: true,
    session: {
      id: session.id,
      title: session.title,
      createdAt: session.createdAt
    }
  });
});

// Get all sessions
router.get('/sessions', (req, res) => {
  const allSessions = getAllSessions();
  
  res.json({
    success: true,
    sessions: allSessions.map(s => ({
      id: s.id,
      title: s.title,
      createdAt: s.createdAt,
      updatedAt: s.updatedAt,
      messageCount: s.messages.length
    }))
  });
});

// Get session history
router.get('/sessions/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const session = getSession(sessionId);
  
  if (!session) {
    return res.status(404).json({
      success: false,
      error: 'Session not found'
    });
  }
  
  res.json({
    success: true,
    session
  });
});

// Ask a question in a session
router.post('/sessions/:sessionId/ask', (req, res) => {
  const { sessionId } = req.params;
  const { question } = req.body;
  
  if (!question || question.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Question is required'
    });
  }
  
  let session = getSession(sessionId);
  
  // Create session if it doesn't exist
  if (!session) {
    session = createSession(sessionId);
  }
  
  // Add user question
  const userMessage = {
    id: uuidv4(),
    role: 'user',
    content: question,
    timestamp: new Date().toISOString()
  };
  addMessageToSession(sessionId, userMessage);
  
  // Generate AI response with mock data
  const mockResponse = getResponseForQuestion(question);
  
  // Simulate slight delay for realism
  setTimeout(() => {
    const aiMessage = {
      id: uuidv4(),
      role: 'assistant',
      content: mockResponse.description,
      tableData: mockResponse.tableData,
      timestamp: new Date().toISOString(),
      feedback: null
    };
    
    addMessageToSession(sessionId, aiMessage);
    
    res.json({
      success: true,
      message: aiMessage,
      session: {
        id: session.id,
        title: session.title
      }
    });
  }, 500);
});

// Update message feedback (like/dislike)
router.post('/sessions/:sessionId/feedback', (req, res) => {
  const { sessionId } = req.params;
  const { messageIndex, feedback } = req.body;
  
  if (feedback !== 'like' && feedback !== 'dislike' && feedback !== null) {
    return res.status(400).json({
      success: false,
      error: 'Invalid feedback value'
    });
  }
  
  const updatedMessage = updateMessageFeedback(sessionId, messageIndex, feedback);
  
  if (!updatedMessage) {
    return res.status(404).json({
      success: false,
      error: 'Session or message not found'
    });
  }
  
  res.json({
    success: true,
    message: updatedMessage
  });
});

export default router;
