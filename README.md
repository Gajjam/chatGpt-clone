# ChatGPT Clone - Full Stack Application

A feature-rich ChatGPT-style application built with React, TailwindCSS, Node.js, and Express. This application features a responsive design, session management, dark/light themes, and structured data display.

![ChatGPT Clone](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.6-cyan)

## ✨ Features

### Frontend
- 🎨 **Beautiful UI** - Modern, responsive design inspired by ChatGPT
- 🌓 **Dark/Light Theme** - Toggle between themes with persistent preference
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 💬 **Chat Interface** - Real-time conversation with AI responses
- 📊 **Table View** - Structured tabular data display for AI responses
- 👍👎 **Feedback System** - Like/Dislike functionality for each response
- 📝 **Session Management** - Create and manage multiple chat sessions
- 🔄 **Session History** - View and resume previous conversations
- 🎯 **Smart Suggestions** - Quick-start templates for common queries

### Backend
- 🚀 **RESTful APIs** - Clean, well-structured API endpoints
- 📦 **Mock Data** - Pre-populated responses with diverse topics
- 🔐 **Session-based** - UUID-based session management
- 💾 **In-memory Storage** - Fast access without database overhead
- 🎲 **Smart Responses** - Keyword-based response matching

## 🏗️ Project Structure

```
Project/
├── backend/
│   ├── data/
│   │   ├── mockData.js      # Mock AI responses
│   │   └── sessions.js      # Session management
│   ├── routes/
│   │   └── chat.js          # API endpoints
│   ├── server.js            # Express server
│   ├── package.json
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── components/      # React components
    │   │   ├── Header.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── Layout.jsx
    │   │   ├── MessageBubble.jsx
    │   │   └── TableView.jsx
    │   ├── pages/           # Page components
    │   │   ├── LandingPage.jsx
    │   │   └── ChatPage.jsx
    │   ├── context/         # React contexts
    │   │   └── ThemeContext.jsx
    │   ├── services/        # API services
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Project
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

#### Start Backend Server
```bash
cd backend
npm start
```
Backend will run on `http://localhost:5000`

#### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

### Building for Production

```bash
cd frontend
npm run build
```

The production-ready files will be in the `frontend/dist` directory.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sessions/new` | Create a new chat session |
| GET | `/api/sessions` | Get all sessions |
| GET | `/api/sessions/:sessionId` | Get session history |
| POST | `/api/sessions/:sessionId/ask` | Ask a question |
| POST | `/api/sessions/:sessionId/feedback` | Submit feedback |

## 🎯 Usage

1. **Start a New Chat**: Click "New Chat" button or use suggestions on the landing page
2. **Ask Questions**: Type your question and press Enter or click Send
3. **View Responses**: AI responses include descriptions and structured table data
4. **Give Feedback**: Click 👍 or 👎 on any AI response
5. **Switch Sessions**: Click on any session in the sidebar to load previous chats
6. **Toggle Theme**: Click the sun/moon icon in the header

## 🎨 Theme System

The application supports dark and light themes with the following features:
- Persistent theme preference (stored in localStorage)
- Smooth transitions between themes
- All components styled for both themes
- System-wide color consistency

## 📱 Responsive Design

- **Mobile**: Optimized layout with collapsible sidebar
- **Tablet**: Balanced view with accessible controls
- **Desktop**: Full-featured experience with all panels visible

## 🛠️ Technologies Used

### Frontend
- **React 18.2** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **UUID** - Session ID generation
- **CORS** - Cross-origin resource sharing

## 📝 Sample Questions

Try asking:
- "What are the top programming languages in 2024?"
- "Compare cloud providers"
- "Best frontend frameworks in 2024"
- "Database comparison for web applications"
- "Top AI tools for developers"
- "Mobile development frameworks comparison"

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built as a technical assignment demonstrating full-stack development skills.

## 🙏 Acknowledgments

- Design inspiration from ChatGPT and Perplexity
- Icons from Heroicons
- Color palette from TailwindCSS

---

**Note**: This is a demo application using mock data. No actual AI model is connected. Perfect for learning and demonstration purposes!
