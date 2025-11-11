# 🚀 Quick Start Guide - Task Manager App

## Installation & Running (3 steps)

### Step 1: Install Dependencies
```bash
cd m:\nelo\task-manager-app
npm install
```
*This installs React, Tailwind CSS, React Icons, UUID, and Vite*

### Step 2: Start Development Server
```bash
npm run dev
```
*Server starts on http://localhost:5173*

### Step 3: Open in Browser
Click the link or open: **http://localhost:5173**

---

## 📋 How to Use

### Add a Task
1. Fill in the **Task Title** (required)
2. Add optional **Description**
3. Select **Priority Level** (Low/Medium/High)
4. Pick a **Due Date** (optional)
5. Click **➕ Add Task**
6. Form resets automatically

### Edit a Task
1. Click the **✏️ Edit** button on any task
2. Update the fields in the modal
3. Click **Save Changes** or **Cancel**

### Complete a Task
1. Click the **circle icon** on the task card
2. Task shows strikethrough and reduced opacity
3. Changes to "Completed" status

### Delete a Task
1. Click the **🗑️ Delete** button
2. Confirm deletion in the modal
3. Task is removed permanently

### Search & Filter
- **Search**: Type in search box to find tasks by title
- **Status**: Filter by All, Pending, or Completed
- **Priority**: Filter by Low, Medium, or High priority
- **Reset**: Click "🔄 Reset Filters" to clear all

---

## 🎨 Task Appearance

### Priority Colors
- 🔴 **High** → Red badge
- 🟡 **Medium** → Yellow badge
- 🟢 **Low** → Green badge

### Completed Tasks
- ✓ Have a checkmark icon
- Strike-through text
- Greyed out appearance

### Overdue Tasks
- ⚠️ Show "Overdue" warning
- Red due date text
- Left border is red

---

## 💾 Data Storage

✅ **All tasks are saved automatically**
- Saved to browser's localStorage
- Persists after page refresh
- Survives browser restart
- No server needed

---

## 📊 Dashboard Stats

The app shows three statistics:
- **Total Tasks** - All tasks in the system
- **Pending** - Tasks not yet completed
- **Completed** - Finished tasks

Stats update automatically as you add/complete tasks.

---

## 🌙 Dark Mode

Dark mode activates automatically based on your system settings. You can see it in:
- Background colors
- Text colors
- Input fields
- Modals

---

## 🎯 Features Included

| Feature | Status |
|---------|--------|
| Create Tasks | ✅ |
| Edit Tasks | ✅ |
| Delete Tasks | ✅ |
| Mark Complete | ✅ |
| Search Tasks | ✅ |
| Filter by Status | ✅ |
| Filter by Priority | ✅ |
| Priority Colors | ✅ |
| Due Dates | ✅ |
| Overdue Warning | ✅ |
| Data Persistence | ✅ |
| Dark Mode | ✅ |
| Mobile Responsive | ✅ |
| Form Validation | ✅ |
| Character Counters | ✅ |

---

## ⚙️ Build for Production

To create an optimized production build:

```bash
npm run build
```

Output is in the `dist/` folder, ready to deploy.

---

## 🐛 Troubleshooting

### Tasks Disappeared After Refresh
- Clear browser cache (Ctrl+Shift+Delete)
- Check if localStorage is enabled
- Try incognito mode to test

### Form Not Validating
- Check browser console for errors
- Ensure you're using the latest version

### Styles Look Wrong
- Hard refresh (Ctrl+F5)
- Clear CSS cache

### Port 5173 Already in Use
```bash
npm run dev -- --port 3000
```

---

## 📝 File Locations

- **Components**: `src/components/`
- **Main App**: `src/App.jsx`
- **Styles**: `src/index.css`
- **Config**: `tailwind.config.js`, `vite.config.js`

---

## 🔧 Environment Info

- **Node Version**: v14+
- **Package Manager**: npm
- **Build Tool**: Vite
- **CSS Framework**: Tailwind CSS
- **UI Library**: React 18

---

## 📚 Component Quick Reference

| Component | Purpose |
|-----------|---------|
| **App** | Main app state & orchestration |
| **TaskForm** | Create new tasks |
| **TaskList** | Display list of tasks |
| **TaskItem** | Individual task card |
| **EditModal** | Edit task form in modal |
| **FilterControls** | Search and filter interface |
| **ConfirmationModal** | Delete confirmation dialog |

---

## 💡 Tips & Tricks

1. **Keyboard**: Use Tab to navigate form fields
2. **Search**: Search is case-insensitive
3. **Filters**: Combine multiple filters for better results
4. **Dark Mode**: Automatic, but check your OS settings
5. **Mobile**: Swipe to see action buttons on small screens
6. **Due Dates**: Overdue tasks show in red
7. **Priorities**: Use color badges to quickly identify importance

---

## 🎉 You're All Set!

Your Task Manager is ready to use. Start adding tasks and organizing your work! 📋✨

For more detailed documentation, see `README.md`.
