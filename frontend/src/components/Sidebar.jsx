import { Link, useNavigate } from 'react-router-dom';
import { chatAPI } from '../services/api';

const Sidebar = ({ isOpen, sessions, onSessionsUpdate }) => {
  const navigate = useNavigate();

  const handleNewChat = async () => {
    try {
      const data = await chatAPI.createNewSession();
      if (data.success) {
        await onSessionsUpdate();
        navigate(`/chat/${data.session.id}`);
      }
    } catch (error) {
      console.error('Failed to create new chat:', error);
    }
  };

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-0'
      } bg-light-secondary dark:bg-dark-secondary border-r border-light-border dark:border-dark-border transition-all duration-300 overflow-hidden flex flex-col`}
    >
      {isOpen && (
        <>
          <div className="p-4 border-b border-light-border dark:border-dark-border">
            <button
              onClick={handleNewChat}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-light-bg dark:bg-dark-bg hover:bg-light-hover dark:hover:bg-dark-hover border border-light-border dark:border-dark-border rounded-lg transition-colors font-medium"
            >
              <svg
                className="w-5 h-5"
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
              New Chat
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            <h2 className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Recent Chats
            </h2>
            {sessions.length === 0 ? (
              <p className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                No chats yet
              </p>
            ) : (
              <div className="space-y-1">
                {sessions.map((session) => (
                  <Link
                    key={session.id}
                    to={`/chat/${session.id}`}
                    className="block px-3 py-2 rounded-lg hover:bg-light-hover dark:hover:bg-dark-hover transition-colors group"
                  >
                    <div className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 mt-0.5 flex-shrink-0"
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
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{session.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {session.messageCount / 2} messages
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-light-border dark:border-dark-border">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                U
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">User</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Free Plan
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </aside>
  );
};

export default Sidebar;
