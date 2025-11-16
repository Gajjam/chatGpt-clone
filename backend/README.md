# Backend

This is the backend server for the ChatGPT-style application.

## Installation

```bash
npm install
```

## Running

```bash
npm start
```

Server will run on http://localhost:5000

## API Endpoints

- `POST /api/sessions/new` - Create a new chat session
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/:sessionId` - Get session history
- `POST /api/sessions/:sessionId/ask` - Ask a question
- `POST /api/sessions/:sessionId/feedback` - Submit feedback (like/dislike)
