# Deployment Guide

## Quick Start (Windows)

### Option 1: Automated Installation
1. Run `install.bat` to install all dependencies
2. Run `start.bat` to start both servers

### Option 2: Manual Installation

#### Backend Setup
```bash
cd backend
npm install
npm start
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Detailed Setup Instructions

### 1. Backend Server

Navigate to the backend folder:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

The following packages will be installed:
- express (^4.18.2) - Web framework
- cors (^2.8.5) - CORS middleware
- uuid (^9.0.1) - UUID generation

Start the server:
```bash
npm start
```

The server will start on `http://localhost:5000`

**Available endpoints:**
- POST `/api/sessions/new` - Create new session
- GET `/api/sessions` - Get all sessions
- GET `/api/sessions/:id` - Get session details
- POST `/api/sessions/:id/ask` - Ask a question
- POST `/api/sessions/:id/feedback` - Submit feedback

### 2. Frontend Application

Navigate to the frontend folder:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

The following packages will be installed:
- react (^18.2.0) - UI library
- react-dom (^18.2.0) - React DOM renderer
- react-router-dom (^6.20.0) - Routing
- axios (^1.6.2) - HTTP client
- vite (^5.0.8) - Build tool
- tailwindcss (^3.3.6) - CSS framework

Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Testing the Application

1. Open your browser to `http://localhost:3000`
2. Click "Start New Chat" or use a suggestion
3. Type a question and press Enter
4. View the AI response with table data
5. Use 👍/👎 to provide feedback
6. Toggle dark/light theme using the icon in the header
7. Test the collapsible sidebar
8. Create multiple sessions and switch between them

## Sample Questions to Try

```
What are the top programming languages in 2024?
Compare cloud providers
Best frontend frameworks in 2024
Database comparison for web applications
Top AI tools for developers
Mobile development frameworks comparison
```

## Troubleshooting

### Backend Issues

**Port 5000 already in use:**
```bash
# Change PORT in backend/server.js
const PORT = process.env.PORT || 5001;
```

**CORS errors:**
- Make sure backend is running on port 5000
- Check frontend proxy configuration in vite.config.js

### Frontend Issues

**Port 3000 already in use:**
```bash
# Vite will automatically suggest an alternative port
# Or modify vite.config.js to use a different port
```

**Tailwind styles not loading:**
```bash
# Rebuild the CSS
npm run dev
```

**API connection errors:**
- Ensure backend is running on http://localhost:5000
- Check browser console for CORS errors
- Verify proxy settings in vite.config.js

## Project Features Checklist

- ✅ Landing page with "New Chat" option
- ✅ Collapsible sidebar
- ✅ Session list in sidebar
- ✅ User info display
- ✅ Chat interface with message bubbles
- ✅ Table view for structured data
- ✅ Answer descriptions
- ✅ Like/Dislike feedback
- ✅ Dark/Light theme toggle
- ✅ Session-based routing
- ✅ Session ID in URL
- ✅ Session history loading
- ✅ Responsive design (mobile + desktop)
- ✅ Mock JSON data backend
- ✅ RESTful APIs
- ✅ Clean, modular code

## Production Deployment

### Backend Deployment (e.g., Heroku, Railway, Render)

1. Add start script to package.json (already included)
2. Set environment variables if needed
3. Deploy backend and note the URL
4. Update frontend API_BASE_URL in `frontend/src/services/api.js`

### Frontend Deployment (e.g., Vercel, Netlify, GitHub Pages)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to your hosting service

3. Configure environment variables if needed

## GitHub Repository Setup

```bash
git init
git add .
git commit -m "Initial commit: ChatGPT clone application"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Tech Stack Summary

**Frontend:**
- React 18.2
- React Router DOM 6.20
- TailwindCSS 3.3
- Vite 5.0
- Axios 1.6

**Backend:**
- Node.js
- Express 4.18
- UUID 9.0
- CORS 2.8

## Performance Optimization

### Frontend
- Code splitting with React Router
- Lazy loading components
- Optimized re-renders with proper state management
- CSS purging in production build

### Backend
- In-memory session storage for fast access
- Efficient data structures (Map)
- Minimal middleware stack
- Response streaming for large data

## Security Considerations

This is a demo application. For production:
- Add authentication/authorization
- Implement rate limiting
- Add input validation and sanitization
- Use HTTPS
- Add CSRF protection
- Implement session expiration
- Use environment variables for sensitive data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Mobile Support

Fully responsive and tested on:
- iOS Safari
- Android Chrome
- Mobile Firefox

---

**Need Help?**

Check the README.md for more information or create an issue in the GitHub repository.
