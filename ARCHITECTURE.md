# Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 3000)              │   │
│  │                                                       │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │   │
│  │  │  Landing     │  │  Chat        │  │  Theme    │ │   │
│  │  │  Page        │  │  Interface   │  │  Toggle   │ │   │
│  │  └──────────────┘  └──────────────┘  └───────────┘ │   │
│  │                                                       │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │   │
│  │  │  Sidebar     │  │  Message     │  │  Table    │ │   │
│  │  │  Sessions    │  │  Bubbles     │  │  View     │ │   │
│  │  └──────────────┘  └──────────────┘  └───────────┘ │   │
│  └─────────────────────────────────────────────────────┘   │
│                           ↕ HTTP/REST                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │            Node.js Backend (Port 5000)               │   │
│  │                                                       │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │           Express Server                     │   │   │
│  │  │                                               │   │   │
│  │  │  ┌────────────┐  ┌──────────────────────┐   │   │   │
│  │  │  │  Routes    │  │  Session Management  │   │   │   │
│  │  │  │  /api/*    │  │  (In-Memory Map)     │   │   │   │
│  │  │  └────────────┘  └──────────────────────┘   │   │   │
│  │  │                                               │   │   │
│  │  │  ┌────────────────────────────────────────┐ │   │   │
│  │  │  │      Mock Data (JSON)                  │ │   │   │
│  │  │  │  - Programming Languages               │ │   │   │
│  │  │  │  - Cloud Providers                     │ │   │   │
│  │  │  │  - Frontend Frameworks                 │ │   │   │
│  │  │  │  - Databases                           │ │   │   │
│  │  │  │  - AI Tools                            │ │   │   │
│  │  │  │  - Mobile Frameworks                   │ │   │   │
│  │  │  └────────────────────────────────────────┘ │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
├── ThemeProvider (Context)
│   └── BrowserRouter
│       └── Routes
│           ├── Layout
│           │   ├── Sidebar
│           │   │   ├── New Chat Button
│           │   │   ├── Session List
│           │   │   └── User Info
│           │   ├── Header
│           │   │   ├── Menu Toggle
│           │   │   ├── Title
│           │   │   └── Theme Toggle
│           │   └── Outlet (Page Content)
│           │
│           ├── LandingPage (Route: /)
│           │   ├── Hero Section
│           │   ├── New Chat Button
│           │   └── Suggestion Cards
│           │
│           └── ChatPage (Route: /chat/:sessionId)
│               ├── Messages List
│               │   └── MessageBubble (for each message)
│               │       ├── User/AI Avatar
│               │       ├── Message Content
│               │       ├── TableView (if present)
│               │       └── Feedback Buttons (👍👎)
│               └── Input Area
│                   ├── Textarea
│                   └── Send Button
```

## Data Flow

### Creating a New Chat Session

```
User Action → Frontend → Backend → Response
─────────────────────────────────────────────

1. User clicks "New Chat"
   ↓
2. Frontend calls: POST /api/sessions/new
   ↓
3. Backend generates UUID
   ↓
4. Backend creates session object
   ↓
5. Backend returns: { sessionId, title, createdAt }
   ↓
6. Frontend navigates to: /chat/:sessionId
   ↓
7. Frontend updates session list
```

### Asking a Question

```
User Action → Frontend → Backend → Response
─────────────────────────────────────────────

1. User types question and clicks Send
   ↓
2. Frontend adds user message (optimistic)
   ↓
3. Frontend calls: POST /api/sessions/:id/ask
   ↓
4. Backend receives question
   ↓
5. Backend matches keywords to mock data
   ↓
6. Backend creates AI response with table
   ↓
7. Backend returns: { message, tableData }
   ↓
8. Frontend displays AI response
   ↓
9. Frontend updates session list
```

### Providing Feedback

```
User Action → Frontend → Backend → Response
─────────────────────────────────────────────

1. User clicks 👍 or 👎
   ↓
2. Frontend updates UI immediately
   ↓
3. Frontend calls: POST /api/sessions/:id/feedback
   ↓
4. Backend updates message feedback
   ↓
5. Backend returns: { success: true }
```

## State Management

### Frontend State

```javascript
// Global State (Context)
ThemeContext
├── theme: 'light' | 'dark'
└── toggleTheme: () => void

// Layout State
Layout Component
├── isSidebarOpen: boolean
├── sessions: Session[]
└── loadSessions: () => Promise<void>

// Chat Page State
ChatPage Component
├── messages: Message[]
├── input: string
├── isLoading: boolean
└── sessionTitle: string
```

### Backend State

```javascript
// In-Memory Storage
sessions: Map<SessionId, Session>

// Session Object
{
  id: string,
  title: string,
  messages: Message[],
  createdAt: string,
  updatedAt: string
}

// Message Object
{
  id: string,
  role: 'user' | 'assistant',
  content: string,
  tableData?: TableData,
  timestamp: string,
  feedback?: 'like' | 'dislike' | null
}
```

## API Endpoints

### Session Management

| Endpoint | Method | Purpose | Request Body | Response |
|----------|--------|---------|--------------|----------|
| `/api/sessions/new` | POST | Create new session | - | `{ sessionId, title }` |
| `/api/sessions` | GET | Get all sessions | - | `{ sessions: [...] }` |
| `/api/sessions/:id` | GET | Get session details | - | `{ session: {...} }` |

### Chat Operations

| Endpoint | Method | Purpose | Request Body | Response |
|----------|--------|---------|--------------|----------|
| `/api/sessions/:id/ask` | POST | Ask question | `{ question }` | `{ message, session }` |
| `/api/sessions/:id/feedback` | POST | Submit feedback | `{ messageIndex, feedback }` | `{ success, message }` |

## Responsive Breakpoints

```css
/* Mobile First Approach */

/* Extra Small - Mobile Portrait */
< 640px (sm)
- Single column layout
- Sidebar overlay (full width)
- Stacked components
- 16px padding

/* Small - Mobile Landscape / Tablet Portrait */
640px - 768px (md)
- Sidebar transitions to slide-in
- Increased padding to 24px
- Two column grid for suggestions

/* Medium - Tablet Landscape */
768px - 1024px (lg)
- Sidebar always visible option
- Three column layouts
- Desktop-like experience

/* Large - Desktop */
> 1024px (xl)
- Full desktop layout
- Sidebar permanently visible
- Multi-column grids
- Maximum content width constraints
```

## Theme System

### Color Tokens

```javascript
// Light Theme
{
  bg: '#ffffff',
  secondary: '#f7f7f8',
  border: '#e5e5e5',
  text: '#1a1a1a',
  hover: '#ececf1'
}

// Dark Theme
{
  bg: '#1a1a1a',
  secondary: '#2a2a2a',
  border: '#3a3a3a',
  text: '#e0e0e0',
  hover: '#333333'
}

// Accent Colors (Theme Independent)
{
  purple: '#9333ea',
  pink: '#ec4899',
  green: '#22c55e',
  blue: '#3b82f6',
  red: '#ef4444'
}
```

## File Size Estimates

```
Backend:
├── server.js          ~2 KB
├── routes/chat.js     ~4 KB
├── data/mockData.js   ~8 KB
├── data/sessions.js   ~2 KB
└── Total:            ~16 KB

Frontend:
├── components/        ~20 KB
├── pages/            ~15 KB
├── context/           ~2 KB
├── services/          ~2 KB
├── styles/            ~3 KB
└── Total:            ~42 KB

Dependencies (node_modules): ~200 MB
Build Output (dist):         ~150 KB
```

## Performance Metrics

### Target Metrics

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse Score: > 90
- Bundle Size: < 200 KB
- API Response Time: < 100ms

## Security Features

✅ CORS enabled
✅ Input sanitization
✅ UUID session IDs
⚠️ No authentication (demo only)
⚠️ In-memory storage (not persistent)
⚠️ No rate limiting

## Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Opera | 76+ | ✅ Full |

## Accessibility

- ✅ Semantic HTML
- ✅ ARIA labels on buttons
- ✅ Keyboard navigation
- ✅ Focus indicators
- ✅ Color contrast (WCAG AA)
- ⚠️ Screen reader optimization (basic)

---

This architecture provides a solid foundation for a ChatGPT-style application with clean separation of concerns and scalable design patterns.
