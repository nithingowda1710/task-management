# 📋 React Task Manager - Complete Application

A modern, feature-rich task management application built with **React 18**, **Tailwind CSS**, and **localStorage persistence**. The app provides a seamless experience for managing tasks with priorities, due dates, and advanced filtering.

---

## 🎯 Features

### Core Functionality
- ✅ **Create Tasks** - Add tasks with title, description, priority, and due date
- ✅ **Edit Tasks** - Update task details in a modal form
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Toggle Completion** - Mark tasks as pending or completed
- ✅ **Persistent Storage** - All tasks saved to localStorage (survives page refresh)

### Filtering & Search
- 🔍 **Search by Title** - Find tasks by typing (case-insensitive)
- 📊 **Filter by Status** - View All, Pending, or Completed tasks
- 🎯 **Filter by Priority** - Show tasks by Low, Medium, or High priority
- 🔄 **Reset Filters** - Clear all filters with one click

### User Experience
- 📱 **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- 🌙 **Theme Toggle** - Manual dark/light mode switching with persistent preference
- 📊 **Task Statistics** - Live dashboard showing total, pending, and completed tasks
- ⚠️ **Overdue Indicator** - Visual alerts for overdue tasks
- ✨ **Smooth Animations** - Transitions and hover effects throughout

### Visual Design
- **Priority Color Coding**:
  - 🔴 **High** → Red badges
  - 🟡 **Medium** → Yellow badges
  - 🟢 **Low** → Green badges
- **Status Indicators**: Clear visual distinction between pending and completed tasks
- **Character Counters**: Input fields show character limits (100 for title, 500 for description)
- **Icons & Emojis**: Enhanced UI with visual indicators

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

1. **Navigate to project directory:**
```bash
cd task-manager-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
task-manager-app/
├── src/
│   ├── components/
│   │   ├── ConfirmationModal.jsx     # Delete confirmation modal
│   │   ├── EditModal.jsx             # Task edit form with pre-filled data
│   │   ├── FilterControls.jsx        # Search and filter controls
│   │   ├── TaskForm.jsx              # Form to add new tasks
│   │   ├── TaskItem.jsx              # Individual task card
│   │   ├── TaskList.jsx              # List container for tasks
│   │   └── ThemeToggle.jsx           # Dark/Light mode toggle button
│   ├── context/
│   │   └── ThemeContext.jsx          # Theme state management
│   ├── App.jsx                       # Main app with state management
│   ├── index.css                     # Tailwind CSS setup
│   └── main.jsx                      # React entry point
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── postcss.config.js                 # PostCSS configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── vite.config.js                    # Vite build configuration
└── README.md                         # Documentation
```

---

## 🛠️ Technology Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **React** | UI Library | 18.2.0 |
| **Vite** | Build Tool & Dev Server | 5.0.8 |
| **Tailwind CSS** | Utility-first CSS | 3.3.5 |
| **React Icons** | Icon Components | 5.0.1 |
| **UUID** | Unique ID Generation | 9.0.0 |

---

## 📋 Component Documentation

### App.jsx (Main Component)
**Responsibilities:**
- State management for tasks and filters
- localStorage integration (load on mount, save on change)
- CRUD operations for tasks
- Modal management for edit and delete actions

**Key Features:**
- `useEffect` hooks for localStorage persistence
- `useMemo` for efficient task filtering
- Task statistics dashboard

### TaskForm.jsx
**Responsibilities:**
- Form validation and submission
- Input state management
- Form reset after submission

**Form Fields:**
- Title (required, max 100 chars)
- Description (optional, max 500 chars)
- Priority (dropdown: Low/Medium/High)
- Due Date (optional date picker)

### TaskItem.jsx
**Responsibilities:**
- Display individual task details
- Show priority badge with color coding
- Display overdue warnings
- Provide action buttons

**Features:**
- Line-through styling for completed tasks
- Priority color indicators
- Overdue date detection
- Edit, Delete, and Toggle Complete buttons

### EditModal.jsx
**Responsibilities:**
- Pre-fill form with task data
- Handle task updates
- Modal lifecycle management

**Features:**
- Preserves task ID and status
- Character counters
- Form validation

### FilterControls.jsx
**Responsibilities:**
- Manage filter state
- Provide search input
- Provide status and priority dropdowns

**Features:**
- Real-time filtering
- Reset filters button
- Responsive grid layout

### ConfirmationModal.jsx
**Responsibilities:**
- Show delete confirmation dialog
- Prevent accidental deletions
- Reusable modal component

---

## 💾 Data Persistence

### localStorage Implementation
Tasks are automatically saved to browser's `localStorage` with the key `taskManagerTasks`:

```javascript
// Automatic save on component mount
useEffect(() => {
  const storedTasks = localStorage.getItem(STORAGE_KEY);
  if (storedTasks) {
    setTasks(JSON.parse(storedTasks));
  }
}, []);

// Automatic save on tasks change
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}, [tasks]);
```

### Task Structure
```javascript
{
  id: "uuid-string",           // Unique identifier
  title: "Task Title",         // Required
  description: "Details",      // Optional
  priority: "low|medium|high", // Priority level
  dueDate: "2024-12-31",       // Optional due date
  status: "pending|completed", // Task status
  createdAt: "ISO-8601"        // Creation timestamp
}
```

---

## 🎨 Styling & CSS Classes

### Tailwind CSS Configuration
- Responsive design with mobile-first approach
- Dark mode support using `dark:` prefix
- Custom color palette with Tailwind's standard colors

### Key CSS Utilities Used
- **Spacing**: `p-`, `m-`, `gap-`
- **Colors**: `bg-`, `text-`, `border-`
- **Layout**: `grid`, `flex`, `container`
- **Effects**: `shadow-`, `rounded-`, `transition`
- **States**: `hover:`, `focus:`, `active:`

---

## 🔄 Workflow Examples

### Creating a Task
1. Fill in the Task Form (left sidebar)
2. Title is required; description, priority, and due date are optional
3. Click "Add Task" button
4. Task appears at the top of the list
5. Data is automatically saved to localStorage

### Editing a Task
1. Click the 🖊️ (Edit) button on any task
2. Modal opens with pre-filled data
3. Modify any field
4. Click "Save Changes" or "Cancel"
5. Changes are immediately reflected

### Deleting a Task
1. Click the 🗑️ (Delete) button on any task
2. Confirmation modal appears
3. Click "Confirm Delete" or "Cancel"
4. Task is removed from list and localStorage

### Filtering Tasks
1. Use the search box to find tasks by title
2. Use Status dropdown to view Pending or Completed tasks
3. Use Priority dropdown to filter by priority level
4. Combine filters for specific results
5. Click "Reset Filters" to clear all

---

## 🌙 Theme Toggle - Dark & Light Mode

Your Task Manager now includes a **professional theme toggle system** with manual switching and persistent preferences!

### Features
- ✅ **Manual Theme Toggle** - Click the Sun/Moon button to switch themes
- ✅ **Persistent Preference** - Your theme choice is saved to localStorage
- ✅ **System Preference Detection** - Respects OS dark mode setting on first visit
- ✅ **Instant Switching** - Smooth transitions between themes
- ✅ **All Components Supported** - Dark mode applied throughout the app

### How to Use
1. Look for the **Sun ☀️ or Moon 🌙 icon** in the top-right corner
2. **Click the button** to toggle between dark and light modes
3. Your preference is **automatically saved**
4. **Refresh the page** - your theme choice persists!

### Theme Architecture
The theme system uses React Context API for clean, scalable state management:

```javascript
// In any component, use the theme hook:
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? 'Switch to Light' : 'Switch to Dark'}
    </button>
  );
}
```

### Files Involved
- `src/context/ThemeContext.jsx` - Theme state and provider
- `src/components/ThemeToggle.jsx` - Toggle button component
- `src/main.jsx` - Wraps app with ThemeProvider
- All components with `dark:` Tailwind classes

### Tailwind Dark Mode
All dark mode styling uses Tailwind's built-in dark mode:

```jsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  Content that adapts to theme
</div>
```

When the `dark` class is applied to the `<html>` element, all `dark:` prefixed classes activate.

---

## 📖 For More Details
See `THEME_GUIDE.md` for comprehensive theme documentation, implementation details, and advanced usage examples.

---

## ✅ Form Validation

### TaskForm Validation
- **Title**: Required, max 100 characters
- **Description**: Optional, max 500 characters
- **Priority**: Required (defaults to Medium)
- **Due Date**: Optional

### EditModal Validation
- Same as TaskForm
- Preserves original task ID and status

### Error Messages
Validation errors display in a red alert box above the form.

---

## 📊 Statistics Dashboard

The app displays real-time statistics:
- **Total Tasks**: Count of all tasks
- **Pending**: Count of pending tasks
- **Completed**: Count of completed tasks

Statistics update automatically as tasks are added, edited, or toggled.

---

## 🔧 Development Tips

### Running in Development Mode
```bash
npm run dev
```
- Hot reload enabled
- Source maps for debugging
- Full TypeScript support

### Building for Production
```bash
npm run build
```
- Minified bundles
- Optimized assets
- Production-ready output in `dist/` folder

### Debugging
- Check browser Console for errors
- Use React DevTools browser extension
- Inspect localStorage: Open DevTools → Application → Local Storage

---

## 🎯 Key Implementation Details

### State Management
- Central state in `App.jsx` using `useState`
- Two useEffect hooks for localStorage sync
- `useMemo` for expensive filtering operations

### Component Communication
- Props drilling for state and callbacks
- Callback handlers for child → parent communication
- Modal states managed in parent component

### Performance Optimizations
- `useMemo` prevents unnecessary filtering recalculations
- Proper dependency arrays in useEffect hooks
- Event delegation in modals (stopPropagation)

---

## 🐛 Troubleshooting

### Tasks not persisting after refresh
- Check browser console for localStorage errors
- Verify browser allows localStorage (not in private/incognito mode)
- Clear browser cache and refresh

### Form not validating
- Check console for JavaScript errors
- Verify input field names match state properties
- Ensure error state is properly managed

### Styling issues
- Clear CSS cache (Ctrl+Shift+Delete)
- Rebuild Tailwind CSS (restart dev server)
- Verify Tailwind config is correct

### Modal not closing
- Check modal's `onClick` handlers have `stopPropagation()`
- Verify `onClose` callback is properly passed
- Check z-index values don't conflict

---

## 📈 Future Enhancements

Potential features for future versions:
- ☁️ Cloud sync with backend API
- 📱 Mobile app with React Native
- 🔐 User authentication
- 🏷️ Task categories/tags
- 📅 Calendar view
- 🔔 Notifications & reminders
- 🎨 Customizable themes
- 📤 Export tasks to CSV/JSON
- 🗂️ Task folders/projects
- 🤝 Task sharing & collaboration

---

## 📝 License

This project is open source and available for educational and personal use.

---

## 🤝 Contributing

Feel free to fork, modify, and improve this project. If you find bugs or have suggestions, please create an issue or pull request.

---

## 📧 Support

For questions or issues, please refer to the documentation above or check the console for error messages.

**Happy Task Managing! 🎉**
