# Feature Testing Checklist

## ✅ How to Test Each Feature

### 1. Landing Page
**What to test:**
- [ ] Page loads correctly with hero section
- [ ] "Start New Chat" button is visible and styled
- [ ] 4 suggestion cards are displayed
- [ ] Clicking "Start New Chat" creates a new session
- [ ] Clicking a suggestion card starts a chat with that question
- [ ] Responsive layout on mobile/desktop

**Steps:**
1. Open `http://localhost:3000`
2. Verify all elements are visible
3. Click "Start New Chat" → Should navigate to `/chat/:id`
4. Go back and click a suggestion → Should start chat with that question

---

### 2. Sidebar (Collapsible)
**What to test:**
- [ ] Sidebar is visible by default
- [ ] "New Chat" button works
- [ ] Session list displays all chats
- [ ] User info section at bottom
- [ ] Sidebar toggles on/off with menu button
- [ ] Sidebar remains closed/open when navigating

**Steps:**
1. Start application
2. Click hamburger menu icon → Sidebar should collapse
3. Click again → Sidebar should expand
4. Create multiple chats → All should appear in sidebar
5. Click a session → Should load that conversation

---

### 3. Session Management
**What to test:**
- [ ] New sessions get unique UUIDs
- [ ] Session ID appears in URL
- [ ] Session title updates after first question
- [ ] Can switch between sessions
- [ ] Session history loads correctly
- [ ] Message count displays correctly

**Steps:**
1. Click "New Chat" multiple times
2. Verify each has unique URL: `/chat/[uuid]`
3. Ask a question in each session
4. Check sidebar shows updated titles
5. Click different sessions → Should load their messages
6. Refresh page → Session should persist

---

### 4. Chat Interface
**What to test:**
- [ ] Empty state shows welcome message
- [ ] User messages display correctly
- [ ] AI messages display correctly
- [ ] Loading animation appears while waiting
- [ ] Messages auto-scroll to bottom
- [ ] Input field accepts text
- [ ] Enter key sends message
- [ ] Shift+Enter creates new line

**Steps:**
1. Navigate to a chat session
2. Type a question and press Enter
3. Verify user message appears immediately
4. Verify loading dots appear
5. Verify AI response appears with delay
6. Test Shift+Enter for multi-line input
7. Verify smooth scrolling to new messages

---

### 5. Table View (Structured Data)
**What to test:**
- [ ] Tables render with proper headers
- [ ] All rows display correctly
- [ ] Tables are responsive (scroll on mobile)
- [ ] Table styling matches theme
- [ ] Hover effects on rows
- [ ] Data alignment is correct

**Steps:**
1. Ask any question
2. Verify response includes a table
3. Check table headers are bold
4. Verify all data rows are present
5. Resize window → Table should scroll horizontally on mobile
6. Toggle theme → Table colors should update

---

### 6. Answer Descriptions
**What to test:**
- [ ] Description text appears above table
- [ ] Text is readable and formatted
- [ ] Description provides context for table
- [ ] Proper spacing around description

**Steps:**
1. Ask multiple questions
2. Verify each response has description text
3. Check formatting and readability
4. Verify descriptions match the table data

---

### 7. Feedback System (Like/Dislike)
**What to test:**
- [ ] 👍 and 👎 buttons appear on AI messages
- [ ] Clicking 👍 highlights it green
- [ ] Clicking 👎 highlights it red
- [ ] Clicking same button again removes feedback
- [ ] Can switch between like/dislike
- [ ] Feedback persists on session reload

**Steps:**
1. Get an AI response
2. Click 👍 → Should turn green
3. Click 👍 again → Should deselect
4. Click 👎 → Should turn red
5. Click 👍 while 👎 is selected → Should switch
6. Reload page → Feedback should persist

---

### 8. Dark/Light Theme
**What to test:**
- [ ] Theme toggle button in header
- [ ] Default theme loads correctly
- [ ] Clicking toggle switches theme
- [ ] All components update (sidebar, messages, tables)
- [ ] Theme preference persists on reload
- [ ] Smooth transition between themes
- [ ] Icons change (sun/moon)

**Steps:**
1. Open application (default light theme)
2. Click theme toggle → Should switch to dark
3. Verify all elements change color:
   - Background
   - Text
   - Borders
   - Tables
   - Buttons
   - Sidebar
4. Refresh page → Theme should persist
5. Toggle back to light → All should update

---

### 9. Responsive Design

#### Mobile (< 640px)
**What to test:**
- [ ] Sidebar overlays content when open
- [ ] Messages stack properly
- [ ] Tables scroll horizontally
- [ ] Buttons are touch-friendly
- [ ] Input area is accessible
- [ ] No horizontal overflow

**Steps:**
1. Resize browser to 375px width (iPhone size)
2. Test all features
3. Verify touch targets are large enough
4. Check table scrolling
5. Test sidebar overlay behavior

#### Tablet (640px - 1024px)
**What to test:**
- [ ] Optimal layout for medium screens
- [ ] Sidebar transitions smoothly
- [ ] Two-column suggestion grid
- [ ] Comfortable reading width

**Steps:**
1. Resize to 768px width (iPad size)
2. Test all features
3. Verify layout adjustments

#### Desktop (> 1024px)
**What to test:**
- [ ] Sidebar always visible
- [ ] Maximum content width applied
- [ ] All features accessible
- [ ] Optimal spacing

**Steps:**
1. Full screen browser (1920px+)
2. Verify layout doesn't stretch too wide
3. Test all interactions

---

### 10. Mock Data APIs

#### Test Different Question Types
**Programming Languages:**
```
What are the top programming languages in 2024?
```
Expected: Table with languages, popularity, use cases

**Cloud Providers:**
```
Compare cloud providers
```
Expected: Table with AWS, Azure, Google Cloud comparison

**Frontend Frameworks:**
```
Best frontend frameworks in 2024
```
Expected: React, Vue, Angular comparison table

**Databases:**
```
Database comparison for web applications
```
Expected: PostgreSQL, MongoDB, MySQL comparison

**AI Tools:**
```
Top AI tools for developers
```
Expected: GitHub Copilot, ChatGPT, etc.

**Mobile Frameworks:**
```
Mobile development frameworks comparison
```
Expected: React Native, Flutter comparison

**Random Questions:**
```
Tell me about technology trends
How do I build a website?
```
Expected: Random response from mock data

---

## Backend API Testing

### Using cURL or Postman

#### 1. Create New Session
```bash
curl -X POST http://localhost:5000/api/sessions/new
```
Expected: `{ success: true, session: { id, title, createdAt } }`

#### 2. Get All Sessions
```bash
curl http://localhost:5000/api/sessions
```
Expected: `{ success: true, sessions: [...] }`

#### 3. Ask Question
```bash
curl -X POST http://localhost:5000/api/sessions/[SESSION_ID]/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What are the top programming languages?"}'
```
Expected: `{ success: true, message: {...}, session: {...} }`

#### 4. Submit Feedback
```bash
curl -X POST http://localhost:5000/api/sessions/[SESSION_ID]/feedback \
  -H "Content-Type: application/json" \
  -d '{"messageIndex": 1, "feedback": "like"}'
```
Expected: `{ success: true, message: {...} }`

---

## Performance Testing

### Load Time
- [ ] Initial page load < 2 seconds
- [ ] Navigation between pages < 500ms
- [ ] API responses < 500ms

### Bundle Size
```bash
cd frontend
npm run build
```
- [ ] Check dist/ folder size < 500KB

---

## Error Handling

### Test Error Scenarios
- [ ] Backend not running → Show error message
- [ ] Invalid session ID → Handle gracefully
- [ ] Empty question → Prevent submission
- [ ] Network timeout → Show retry option

---

## Cross-Browser Testing

Test in:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## Accessibility Testing

- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Alt text on icons (via aria-label)
- [ ] Color contrast sufficient
- [ ] Screen reader friendly (basic)

---

## User Acceptance Testing

### Scenario 1: New User
1. Open application
2. Read welcome message
3. Click suggestion
4. Review response
5. Give feedback
6. Ask follow-up question

### Scenario 2: Multiple Sessions
1. Create 3 different chats
2. Switch between them
3. Verify history loads
4. Check session titles

### Scenario 3: Theme Preference
1. Set to dark mode
2. Use application
3. Close browser
4. Reopen → Should still be dark

### Scenario 4: Mobile Usage
1. Open on mobile device
2. Complete full chat session
3. Toggle sidebar
4. Switch themes
5. Provide feedback

---

## Bug Report Template

If you find issues:

```markdown
**Bug Title:** [Brief description]

**Steps to Reproduce:**
1. 
2. 
3. 

**Expected Behavior:**


**Actual Behavior:**


**Screenshots:**


**Environment:**
- Browser: 
- OS: 
- Screen Size: 

**Additional Context:**

```

---

## Test Coverage Summary

| Feature | Implementation | Testing |
|---------|---------------|---------|
| Landing Page | ✅ | Manual |
| Sidebar | ✅ | Manual |
| Session Management | ✅ | Manual |
| Chat Interface | ✅ | Manual |
| Table View | ✅ | Manual |
| Feedback System | ✅ | Manual |
| Dark/Light Theme | ✅ | Manual |
| Responsive Design | ✅ | Manual |
| API Endpoints | ✅ | cURL/Postman |
| Error Handling | ✅ | Manual |

---

**Testing Complete!** ✅

All features have been implemented and are ready for testing. Follow this checklist to verify the application works as expected.
