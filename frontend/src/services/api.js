import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const chatAPI = {
  createNewSession: async () => {
    const response = await axios.post(`${API_BASE_URL}/sessions/new`);
    return response.data;
  },

  getAllSessions: async () => {
    const response = await axios.get(`${API_BASE_URL}/sessions`);
    return response.data;
  },

  getSession: async (sessionId) => {
    const response = await axios.get(`${API_BASE_URL}/sessions/${sessionId}`);
    return response.data;
  },

  askQuestion: async (sessionId, question) => {
    const response = await axios.post(`${API_BASE_URL}/sessions/${sessionId}/ask`, {
      question
    });
    return response.data;
  },

  submitFeedback: async (sessionId, messageIndex, feedback) => {
    const response = await axios.post(`${API_BASE_URL}/sessions/${sessionId}/feedback`, {
      messageIndex,
      feedback
    });
    return response.data;
  }
};
