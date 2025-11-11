# 🏗️ Task Manager - Architecture & Component Flow

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        App.jsx                              │
│                                                              │
│  State Management:                                           │
│  • tasks[] - All tasks                                      │
│  • filters {} - Status, Priority, Search                   │
│  • editingTask - Task being edited                          │
│  • deletingTaskId - Task awaiting deletion                  │
│                                                              │
│  Hooks:                                                      │
│  • useEffect - Load/Save localStorage                       │
│  • useMemo - Filter tasks                                   │
│  • useState - Manage state                                  │
│                                                              │
│  Handlers:                                                   │
│  • handleAddTask()         - Create new task                │
│  • handleUpdateTask()      - Update existing task           │
│  • handleToggleComplete()  - Change task status             │
│  • handleConfirmDelete()   - Delete task                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
          ↓                           ↓
    ┌──────────────┐         ┌─────────────────────┐
    │  TaskForm    │         │  Right Column       │
    ├──────────────┤         ├─────────────────────┤
    │              │         │ FilterControls      │
    │ • title      │         │ • search input      │
    │ • desc       │         │ • status filter     │
    │ • priority   │         │ • priority filter   │
    │ • dueDate    │         │ • reset button      │
    │              │         │                     │
    │ • validation │         │ Statistics          │
    │ • error msg  │         │ • total count       │
    │ • reset form │         │ • pending count     │
    │              │         │ • completed count   │
    └──────────────┘         │                     │
                              │ TaskList            │
                              ├─────────────────────┤
                              │ • TaskItem          │
                              │ • TaskItem          │
                              │ • TaskItem...       │
                              │                     │
                              │ Empty state msg     │
                              └─────────────────────┘
                                     ↓
                        ┌────────────────────────┐
                        │  TaskItem              │
                        ├────────────────────────┤
                        │ • Title                │
                        │ • Priority badge       │
                        │ • Description          │
                        │ • Due date             │
                        │ • Status               │
                        │                        │
                        │ Actions:               │
                        │ • Toggle complete (✓) │
                        │ • Edit (✏️)            │
                        │ • Delete (🗑️)         │
                        └────────────────────────┘

Modals (Conditional Rendering):
┌─────────────────────┐         ┌──────────────────────┐
│  EditModal          │         │ ConfirmationModal    │
├─────────────────────┤         ├──────────────────────┤
│ • Pre-filled form   │         │ • Title              │
│ • Title field       │         │ • Message            │
│ • Description field │         │ • Cancel button      │
│ • Priority dropdown │         │ • Confirm button     │
│ • Due date picker   │         │                      │
│ • Validation        │         │ (Used for delete)    │
│ • Save/Cancel btns  │         └──────────────────────┘
└─────────────────────┘
```

---

## Data Flow Diagram

```
User Action → Handler Function → State Update → Re-render
      ↓             ↓                  ↓            ↓
   Click Add    handleAddTask()   setTasks()    Components
   Button       (new task)        (update)      update

                                     ↓
                              useEffect Hook
                                     ↓
                          localStorage.setItem()
                                     ↓
                              Data Persisted
```

### Create Task Flow
```
TaskForm
  ↓ (submit)
handleAddTask()
  ↓
Create new task object with UUID
  ↓
setTasks([newTask, ...tasks])
  ↓
useEffect triggered
  ↓
localStorage.setItem()
  ↓
Task appears in TaskList
  ↓
Form resets
```

### Edit Task Flow
```
TaskItem Edit Button
  ↓ (click)
setEditingTask(task)
  ↓
EditModal renders with pre-filled data
  ↓ (user submits)
handleUpdateTask()
  ↓
Map through tasks, replace matching ID
  ↓
setTasks(updated array)
  ↓
useEffect triggered
  ↓
localStorage.setItem()
  ↓
Modal closes, TaskList updates
```

### Delete Task Flow
```
TaskItem Delete Button
  ↓ (click)
setDeletingTaskId(id)
  ↓
ConfirmationModal renders
  ↓ (user confirms)
handleConfirmDelete()
  ↓
Filter out task by ID
  ↓
setTasks(filtered array)
  ↓
useEffect triggered
  ↓
localStorage.setItem()
  ↓
Modal closes, Task removed from list
```

### Filter/Search Flow
```
FilterControls input
  ↓ (user types)
setFilters(new values)
  ↓
useMemo recalculates filteredTasks
  ↓
Compares against status, priority, search term
  ↓
TaskList re-renders with filtered results
  ↓
(No localStorage change - just UI update)
```

---

## State Tree

```
App State {
  ├── tasks: [
  │   {
  │     id: "uuid-string",
  │     title: "Buy groceries",
  │     description: "Milk, bread, eggs",
  │     priority: "high",
  │     dueDate: "2024-01-15",
  │     status: "pending",
  │     createdAt: "2024-01-10T10:30:00Z"
  │   },
  │   {
  │     id: "uuid-string",
  │     title: "Complete project",
  │     description: "React task manager",
  │     priority: "medium",
  │     dueDate: "2024-01-20",
  │     status: "completed",
  │     createdAt: "2024-01-08T14:20:00Z"
  │   },
  │   ...more tasks
  │ ],
  │
  ├── filters: {
  │   status: "all",      // "all" | "pending" | "completed"
  │   priority: "all",    // "all" | "low" | "medium" | "high"
  │   search: ""          // search term
  │ },
  │
  ├── editingTask: null,  // Task object or null
  │
  └── deletingTaskId: null // UUID string or null
}
```

---

## Component Props & Callbacks

### App → TaskForm
```javascript
Props:
  onAddTask(taskData): function

taskData = {
  title: string,
  description: string,
  priority: string,
  dueDate: string
}
```

### App → FilterControls
```javascript
Props:
  filters: object
  setFilters: function
```

### App → TaskList
```javascript
Props:
  tasks: array
  onToggleComplete(taskId): function
  onDelete(taskId): function
  onEdit(task): function
```

### TaskList → TaskItem
```javascript
Props:
  task: object
  onToggleComplete(taskId): function
  onDelete(taskId): function
  onEdit(task): function
```

### App → EditModal
```javascript
Props:
  task: object (or null)
  onSave(updatedTask): function
  onClose(): function
```

### App → ConfirmationModal
```javascript
Props:
  title: string
  message: string
  onConfirm(): function
  onCancel(): function
```

---

## localStorage Schema

```
Key: "taskManagerTasks"

Value: JSON string
[
  {
    "id": "uuid",
    "title": "Task title",
    "description": "Optional description",
    "priority": "low|medium|high",
    "dueDate": "YYYY-MM-DD",
    "status": "pending|completed",
    "createdAt": "ISO-8601 timestamp"
  },
  ...more tasks
]
```

---

## Rendering Hierarchy

```
<App>
  ├── <header>
  │   ├── <h1>
  │   └── <p>
  │
  ├── <main>
  │   ├── <div> Left Column
  │   │   └── <TaskForm>
  │   │       ├── <form>
  │   │       ├── <input> title
  │   │       ├── <textarea> description
  │   │       ├── <select> priority
  │   │       └── <input[type=date]> dueDate
  │   │
  │   └── <div> Right Column
  │       ├── <FilterControls>
  │       │   ├── <input> search
  │       │   ├── <select> status
  │       │   ├── <select> priority
  │       │   └── <button> reset
  │       │
  │       ├── Stats Dashboard
  │       │   ├── Total count
  │       │   ├── Pending count
  │       │   └── Completed count
  │       │
  │       └── <TaskList>
  │           └── <TaskItem> (repeated)
  │               ├── <span> priority badge
  │               ├── <h3> title
  │               ├── <p> description
  │               ├── Status & due date
  │               ├── <button> toggle
  │               ├── <button> edit
  │               └── <button> delete
  │
  ├── {editingTask && <EditModal>}
  │   ├── <form>
  │   ├── <input> title
  │   ├── <textarea> description
  │   ├── <select> priority
  │   ├── <input[type=date]> dueDate
  │   ├── <button> save
  │   └── <button> cancel
  │
  └── {deletingTaskId && <ConfirmationModal>}
      ├── <h2> title
      ├── <p> message
      ├── <button> cancel
      └── <button> confirm delete
```

---

## Performance Optimizations

1. **useMemo for Filtering**
   - Prevents unnecessary recalculations
   - Only updates when tasks or filters change
   - Improves list rendering performance

2. **Event Delegation**
   - Modal backdrop prevents bubbling
   - Prevents accidental closes

3. **Key Props**
   - TaskItems have stable keys (task.id)
   - Enables React to track item changes

4. **localStorage Batching**
   - Single useEffect hook for all saves
   - Prevents multiple sequential writes

---

## Error Handling Flow

```
Form Submit
  ↓
Input Validation
  ├─→ Title empty? → Show error
  ├─→ Title > 100? → Show error
  └─→ Valid? → Proceed
      ↓
  Handler Function
      ↓
  State Update
      ↓
  localStorage Save
      ├─→ Error? → Console log
      └─→ Success? → Continue
      ↓
  Component Re-render
```

---

## Browser APIs Used

1. **localStorage**
   - `getItem()` - Retrieve tasks on mount
   - `setItem()` - Save tasks on change

2. **React Hooks**
   - `useState()` - Manage state
   - `useEffect()` - Side effects
   - `useMemo()` - Performance optimization

3. **JavaScript**
   - `JSON.parse()` - Deserialize data
   - `JSON.stringify()` - Serialize data
   - Array methods (map, filter)
   - UUID generation

---

## Key Concepts

### Controlled Components
All form inputs are controlled by React state:
```javascript
<input 
  value={title}           // Controlled
  onChange={(e) => setTitle(e.target.value)}
/>
```

### Lifting State Up
Parent (App) manages state, passes down via props and callbacks.

### Conditional Rendering
Modals only render when needed:
```javascript
{editingTask && <EditModal ... />}
{deletingTaskId && <ConfirmationModal ... />}
```

### Composition
Small, reusable components combined to form the app.

### One-way Data Flow
Data flows down (props), events flow up (callbacks).

---

This architecture ensures:
✅ Scalability
✅ Maintainability
✅ Testability
✅ Performance
✅ User Experience
