import { useNavigate } from 'react-router-dom';
import { chatAPI } from '../services/api';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleNewChat = async () => {
    try {
      const data = await chatAPI.createNewSession();
      if (data.success) {
        navigate(`/chat/${data.session.id}`);
      }
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  const suggestions = [
    {
      icon: '💡',
      title: 'Programming Languages',
      text: 'What are the top programming languages in 2024?'
    },
    {
      icon: '☁️',
      title: 'Cloud Services',
      text: 'Compare cloud providers'
    },
    {
      icon: '⚛️',
      title: 'Frontend Frameworks',
      text: 'Best frontend frameworks in 2024'
    },
    {
      icon: '🗄️',
      title: 'Databases',
      text: 'Database comparison for web applications'
    }
  ];

  const handleSuggestionClick = async (text) => {
    try {
      const data = await chatAPI.createNewSession();
      if (data.success) {
        navigate(`/chat/${data.session.id}?q=${encodeURIComponent(text)}`);
      }
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 overflow-y-auto">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center space-y-4">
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
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome to ChatGPT Clone
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Start a conversation and get AI-powered responses with structured data
          </p>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleNewChat}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold text-lg"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Start New Chat
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <p className="col-span-full text-sm text-gray-500 dark:text-gray-400 text-center mb-2">
            Or try these suggestions:
          </p>
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion.text)}
              className="p-4 bg-light-secondary dark:bg-dark-secondary border border-light-border dark:border-dark-border rounded-xl hover:bg-light-hover dark:hover:bg-dark-hover transition-all text-left group"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{suggestion.icon}</span>
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {suggestion.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {suggestion.text}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
