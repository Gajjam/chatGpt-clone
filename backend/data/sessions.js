// In-memory storage for sessions
export const sessions = new Map();

export const createSession = (sessionId, title = 'New Chat') => {
  const session = {
    id: sessionId,
    title,
    messages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  sessions.set(sessionId, session);
  return session;
};

export const getSession = (sessionId) => {
  return sessions.get(sessionId);
};

export const getAllSessions = () => {
  return Array.from(sessions.values()).sort((a, b) => 
    new Date(b.updatedAt) - new Date(a.updatedAt)
  );
};

export const addMessageToSession = (sessionId, message) => {
  const session = sessions.get(sessionId);
  if (session) {
    session.messages.push(message);
    session.updatedAt = new Date().toISOString();
    
    // Update title based on first question
    if (session.messages.length === 2 && session.title === 'New Chat') {
      const firstQuestion = session.messages[0].content;
      session.title = firstQuestion.length > 50 
        ? firstQuestion.substring(0, 47) + '...' 
        : firstQuestion;
    }
    
    return session;
  }
  return null;
};

export const updateMessageFeedback = (sessionId, messageIndex, feedback) => {
  const session = sessions.get(sessionId);
  if (session && session.messages[messageIndex]) {
    session.messages[messageIndex].feedback = feedback;
    return session.messages[messageIndex];
  }
  return null;
};
