# Visual Guide - ChatGPT Clone

## 🎨 Application Screenshots & Layout

### Landing Page
```
┌─────────────────────────────────────────────────────────┐
│  [≡]        ChatGPT Clone                    [☀️/🌙]   │ ← Header
├─────────────────────────────────────────────────────────┤
│                                                          │
│                        [💬]                             │
│                                                          │
│           Welcome to ChatGPT Clone                       │
│                                                          │
│    Start a conversation and get AI-powered              │
│         responses with structured data                   │
│                                                          │
│              [+ Start New Chat]                          │
│                                                          │
│              Or try these suggestions:                   │
│                                                          │
│  ┌──────────────────────┐  ┌──────────────────────┐   │
│  │ 💡 Programming       │  │ ☁️ Cloud Services     │   │
│  │ What are the top     │  │ Compare cloud         │   │
│  │ programming...       │  │ providers             │   │
│  └──────────────────────┘  └──────────────────────┘   │
│                                                          │
│  ┌──────────────────────┐  ┌──────────────────────┐   │
│  │ ⚛️ Frontend Frameworks│  │ 🗄️ Databases         │   │
│  │ Best frontend        │  │ Database comparison   │   │
│  │ frameworks...        │  │ for web apps          │   │
│  └──────────────────────┘  └──────────────────────┘   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

### Chat Interface - Empty State
```
┌──────────────┬─────────────────────────────────────────┐
│              │  [≡]   ChatGPT Clone           [☀️/🌙] │
│              ├─────────────────────────────────────────┤
│  [+ New     ]│                                          │
│              │                                          │
│  Recent      │                  [💬]                   │
│  Chats       │                                          │
│              │         Start a conversation             │
│ [💬] What... │                                          │
│              │    Ask me anything and I'll provide      │
│ [💬] Compare │         detailed responses               │
│              │                                          │
│              │                                          │
│              ├─────────────────────────────────────────┤
│              │  [Type message...]           [Send]     │
│  [👤] User   │  Press Enter to send, Shift+Enter line  │
│   Free Plan  │                                          │
└──────────────┴─────────────────────────────────────────┘
    Sidebar              Main Chat Area
```

---

### Chat Interface - With Messages
```
┌──────────────┬─────────────────────────────────────────┐
│              │  [≡]   ChatGPT Clone           [☀️/🌙] │
│              ├─────────────────────────────────────────┤
│  [+ New     ]│                                          │
│              │  ┌─────────────────────────────────────┐│
│  Recent      │  │ [U] User                            ││
│  Chats       │  │ What are the top programming        ││
│              │  │ languages in 2024?                  ││
│ [💬] Top     │  └─────────────────────────────────────┘│
│      Prog... │                                          │
│              │  ┌─────────────────────────────────────┐│
│ [💬] Cloud   │  │ [AI] Assistant                      ││
│      Compa...│  │                                      ││
│              │  │ Here's a comprehensive analysis...   ││
│ [💬] React   │  │                                      ││
│      vs Vue  │  │ ┌──────────────────────────────────┐││
│              │  │ │ Language │ Pop % │ Use Case      │││
│              │  │ ├──────────┼───────┼───────────────┤││
│              │  │ │ JavaScript│ 65%  │ Web Dev       │││
│              │  │ │ Python   │ 62%  │ AI/ML         │││
│              │  │ │ Java     │ 45%  │ Enterprise    │││
│              │  │ │ TypeScript│ 42%  │ Large Apps    │││
│  [👤] User   │  │ └──────────────────────────────────┘││
│   Free Plan  │  │                                      ││
│              │  │ [👍] [👎]                           ││
└──────────────┤  └─────────────────────────────────────┘│
               │                                          │
               ├─────────────────────────────────────────┤
               │  [Type message...]           [Send]     │
               └─────────────────────────────────────────┘
```

---

### Theme Comparison

#### Light Theme
```
┌────────────────────────────────────────┐
│  Background: #ffffff (White)           │
│  Text: #1a1a1a (Dark Gray)            │
│  Secondary: #f7f7f8 (Light Gray)      │
│  Borders: #e5e5e5 (Gray)              │
│                                        │
│  Clean, bright, professional look      │
└────────────────────────────────────────┘
```

#### Dark Theme
```
┌────────────────────────────────────────┐
│  Background: #1a1a1a (Dark)           │
│  Text: #e0e0e0 (Light Gray)           │
│  Secondary: #2a2a2a (Darker Gray)     │
│  Borders: #3a3a3a (Medium Gray)       │
│                                        │
│  Easy on eyes, modern aesthetic        │
└────────────────────────────────────────┘
```

---

### Mobile Layout (< 640px)
```
┌─────────────────────────┐
│ [≡] ChatGPT   [☀️/🌙]  │
├─────────────────────────┤
│                         │
│  [U] User               │
│  What are the top...    │
│  ─────────────────────  │
│                         │
│  [AI] Assistant         │
│  Here's a comprehensive │
│  analysis...            │
│                         │
│  ┌──────────────────┐  │
│  │ Language  │ Pop %│  │
│  ├───────────┼──────┤  │
│  │JavaScript │ 65% │  │ ← Horizontal
│  │Python     │ 62% │  │   scroll if
│  │...                │  │   needed
│  └──────────────────┘  │
│                         │
│  [👍] [👎]             │
│  ─────────────────────  │
│                         │
├─────────────────────────┤
│ [Type...]      [Send]   │
└─────────────────────────┘

Sidebar overlays when opened
```

---

### Sidebar States

#### Open
```
┌──────────────┐
│ [+ New Chat] │
│              │
│ Recent Chats │
│              │
│ [💬] Chat 1  │
│ [💬] Chat 2  │
│ [💬] Chat 3  │
│              │
│              │
│ ─────────── │
│ [👤] User    │
│  Free Plan   │
└──────────────┘
```

#### Closed
```
│
│
│
│
│
│
│
│
│
│
│
│
```

---

### Message Bubble Components

#### User Message
```
┌─────────────────────────────────────┐
│ [U] User                            │
│ ─────                               │
│ What are the top programming        │
│ languages in 2024?                  │
└─────────────────────────────────────┘
```

#### AI Message with Table
```
┌─────────────────────────────────────┐
│ [AI] Assistant                      │
│ ──────                              │
│ Here's a comprehensive analysis     │
│ of the most popular programming...  │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Language │ Popularity │ Trend   │ │
│ ├──────────┼────────────┼─────────┤ │
│ │ JavaScript│ 65%       │ ↑ Stable│ │
│ │ Python   │ 62%       │ ↑ Rising│ │
│ └─────────────────────────────────┘ │
│                                     │
│ [👍] [👎]                          │
└─────────────────────────────────────┘
```

#### Loading State
```
┌─────────────────────────────────────┐
│ [AI] Assistant                      │
│ ─────                               │
│ ● ● ●  (animated dots)              │
└─────────────────────────────────────┘
```

---

### Feedback States

#### No Feedback
```
[👍] [👎]  (gray, outlined)
```

#### Liked
```
[👍] [👎]  (👍 is green/filled, 👎 is gray)
```

#### Disliked
```
[👍] [👎]  (👍 is gray, 👎 is red/filled)
```

---

### Input Area

#### Default
```
┌─────────────────────────────────────────┐
│ Send a message...                  │  [Send] │
│                                         │
│ Press Enter to send, Shift+Enter line  │
└─────────────────────────────────────────┘
```

#### With Text
```
┌─────────────────────────────────────────┐
│ What are the best databases...     │  [Send] │
│                                         │
│ Press Enter to send, Shift+Enter line  │
└─────────────────────────────────────────┘
```

---

### Header Components

```
┌─────────────────────────────────────────────┐
│  [≡]          ChatGPT Clone         [☀️]   │
│   │                │                  │     │
│   │                │                  │     │
│  Menu          Title              Theme    │
│ Toggle                            Toggle   │
└─────────────────────────────────────────────┘
```

---

### Color Palette

#### Primary Colors
```
Purple: #9333ea  ████  (Buttons, accents)
Pink:   #ec4899  ████  (Gradient effects)
```

#### Feedback Colors
```
Green:  #22c55e  ████  (Like feedback)
Red:    #ef4444  ████  (Dislike feedback)
Blue:   #3b82f6  ████  (Links, info)
```

#### Light Theme
```
White:     #ffffff  ████
Light Gray:#f7f7f8  ████
Gray:      #e5e5e5  ████
Dark:      #1a1a1a  ████
```

#### Dark Theme
```
Dark:       #1a1a1a  ████
Dark Gray:  #2a2a2a  ████
Medium Gray:#3a3a3a  ████
Light:      #e0e0e0  ████
```

---

### Interactive Elements

#### Buttons
```
Primary:   [+ Start New Chat]  (Purple-Pink gradient)
Secondary: [Send]              (Purple-Pink gradient)
Icon:      [≡] [☀️]           (Hover effect)
```

#### Hover States
```
Sidebar Items:    Background change on hover
Table Rows:       Light highlight on hover
Buttons:          Darker gradient on hover
Feedback:         Scale slightly on hover
```

#### Focus States
```
Input Field:      Purple ring on focus
Buttons:          Purple outline on focus
Links:            Underline on focus
```

---

### Typography

```
Headings:
  H1: 2.5rem (40px), Bold, Gradient
  H2: 2rem (32px), Bold
  H3: 1.5rem (24px), Semibold

Body:
  Base: 1rem (16px), Regular
  Small: 0.875rem (14px), Regular
  Tiny: 0.75rem (12px), Regular

Font Family:
  -apple-system, BlinkMacSystemFont,
  'Segoe UI', 'Roboto', sans-serif
```

---

### Spacing System (Tailwind)

```
4px  increments (1 unit = 4px)

Padding:
  p-2 = 8px
  p-4 = 16px
  p-6 = 24px
  p-8 = 32px

Margin:
  m-2 = 8px
  m-4 = 16px
  m-6 = 24px
  m-8 = 32px

Gap:
  gap-2 = 8px
  gap-4 = 16px
```

---

### Animations

```
Fade In:
  0%   → opacity: 0, translateY(10px)
  100% → opacity: 1, translateY(0)

Bounce (Loading):
  Dots animate in sequence
  Delay: 0ms, 150ms, 300ms

Transitions:
  Theme: 200ms ease
  Sidebar: 300ms ease
  Hover: 150ms ease
```

---

### Table Styling

```
┌─────────────────────────────────────────┐
│ Header Row (Bold, Slight bg color)     │
├─────────────────────────────────────────┤
│ Data Row 1 (Hover: highlight)          │
│ Data Row 2                              │
│ Data Row 3                              │
└─────────────────────────────────────────┘

- Borders: 1px solid
- Padding: 12px per cell
- Alignment: Left
- Responsive: Horizontal scroll on mobile
```

---

### Session List Item

```
┌─────────────────────────────────┐
│ [💬]  Top programming languages │
│       3 messages                │
└─────────────────────────────────┘
       ↑            ↑
      Icon    Message Count
```

---

### User Info Panel

```
┌──────────────────────────┐
│ ┌────┐                   │
│ │ U  │  User             │
│ └────┘  Free Plan        │
└──────────────────────────┘
    ↑         ↑
  Avatar    Info
```

---

This visual guide provides a complete reference for the application's design and layout across different states and screen sizes.

**Design Philosophy:**
- Clean and minimal
- Consistent spacing
- Clear visual hierarchy
- Accessible color contrast
- Smooth interactions
- Mobile-first responsive
