import { useState } from 'react';
import TableView from './TableView';

const MessageBubble = ({ message, sessionId, messageIndex, onFeedbackUpdate }) => {
  const [feedback, setFeedback] = useState(message.feedback);
  const isUser = message.role === 'user';

  const handleFeedback = async (type) => {
    const newFeedback = feedback === type ? null : type;
    setFeedback(newFeedback);
    
    if (onFeedbackUpdate) {
      await onFeedbackUpdate(messageIndex, newFeedback);
    }
  };

  return (
    <div
      className={`flex gap-4 p-6 ${
        isUser
          ? 'bg-light-bg dark:bg-dark-bg'
          : 'bg-light-secondary dark:bg-dark-secondary'
      } animate-fadeIn`}
    >
      <div className="flex-shrink-0">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isUser
              ? 'bg-gradient-to-br from-purple-500 to-pink-500'
              : 'bg-gradient-to-br from-green-500 to-blue-500'
          }`}
        >
          <span className="text-white font-semibold text-sm">
            {isUser ? 'U' : 'AI'}
          </span>
        </div>
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        <div className="prose dark:prose-invert max-w-none">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>

        {!isUser && message.tableData && (
          <TableView tableData={message.tableData} />
        )}

        {!isUser && (
          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={() => handleFeedback('like')}
              className={`p-2 rounded-lg transition-all ${
                feedback === 'like'
                  ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                  : 'hover:bg-light-hover dark:hover:bg-dark-hover'
              }`}
              aria-label="Like"
            >
              <svg
                className="w-5 h-5"
                fill={feedback === 'like' ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                />
              </svg>
            </button>
            <button
              onClick={() => handleFeedback('dislike')}
              className={`p-2 rounded-lg transition-all ${
                feedback === 'dislike'
                  ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                  : 'hover:bg-light-hover dark:hover:bg-dark-hover'
              }`}
              aria-label="Dislike"
            >
              <svg
                className="w-5 h-5"
                fill={feedback === 'dislike' ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
