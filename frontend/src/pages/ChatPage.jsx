import { useState, useEffect, useRef } from 'react';
import { useParams, useOutletContext, useSearchParams } from 'react-router-dom';
import MessageBubble from '../components/MessageBubble';
import { chatAPI } from '../services/api';

const ChatPage = () => {
  const { sessionId } = useParams();
  const [searchParams] = useSearchParams();
  const { onSessionsUpdate } = useOutletContext();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionTitle, setSessionTitle] = useState('New Chat');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadSessionHistory();
    
    // Check if there's a question in the URL (from suggestion click)
    const question = searchParams.get('q');
    if (question) {
      setInput(question);
      // Auto-submit the question
      setTimeout(() => handleSubmit(null, question), 100);
    }
  }, [sessionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadSessionHistory = async () => {
    try {
      const data = await chatAPI.getSession(sessionId);
      if (data.success) {
        setMessages(data.session.messages);
        setSessionTitle(data.session.title);
      }
    } catch (error) {
      // Session doesn't exist yet, which is fine for new sessions
      console.log('Session not found, starting fresh');
    }
  };

  const handleSubmit = async (e, questionOverride = null) => {
    if (e) e.preventDefault();
    
    const question = questionOverride || input.trim();
    if (!question) return;

    setInput('');
    setIsLoading(true);

    // Optimistically add user message
    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: question,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const data = await chatAPI.askQuestion(sessionId, question);
      if (data.success) {
        setMessages((prev) => [...prev, data.message]);
        setSessionTitle(data.session.title);
        await onSessionsUpdate();
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      // Remove optimistic message on error
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedbackUpdate = async (messageIndex, feedback) => {
    try {
      await chatAPI.submitFeedback(sessionId, messageIndex, feedback);
    } catch (error) {
      console.error('Failed to update feedback:', error);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center p-8">
            <div className="text-center space-y-4 max-w-md">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold">Start a conversation</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Ask me anything and I'll provide detailed responses with structured data
              </p>
            </div>
          </div>
        ) : (
          <div>
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id || index}
                message={message}
                sessionId={sessionId}
                messageIndex={index}
                onFeedbackUpdate={handleFeedbackUpdate}
              />
            ))}
            {isLoading && (
              <div className="flex gap-4 p-6 bg-light-secondary dark:bg-dark-secondary animate-fadeIn">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">AI</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex gap-4 items-end">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Send a message..."
                rows="1"
                className="w-full px-4 py-3 pr-12 bg-light-secondary dark:bg-dark-secondary border border-light-border dark:border-dark-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none max-h-32"
                style={{ minHeight: '52px' }}
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
            >
              Send
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            Press Enter to send, Shift+Enter for new line
          </p>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
