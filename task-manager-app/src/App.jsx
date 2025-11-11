import { useState, useMemo, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterControls from './components/FilterControls';
import EditModal from './components/EditModal';
import ConfirmationModal from './components/ConfirmationModal';
import ThemeToggle from './components/ThemeToggle';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'taskManagerTasks';

export default function App() {
  // --- STATE ---
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    status: 'all', // all, pending, completed
    priority: 'all', // all, low, medium, high
    search: '', // search term for filtering by title
  });

  // State for modals
  const [editingTask, setEditingTask] = useState(null); // Holds the task object to edit 
  const [deletingTaskId, setDeletingTaskId] = useState(null); // Holds the task ID to delete 

  // --- LIFECYCLE HOOKS ---
  // Load tasks from localStorage on component mount
  useEffect(() => {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    if (storedTasks) {
      try {
        setTasks(JSON.parse(storedTasks));
      } catch (error) {
        console.error('Failed to load tasks from localStorage:', error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever tasks array changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // --- HANDLERS ---
  const handleAddTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: uuidv4(),
      status: 'pending', // New tasks start as pending
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'pending' ? 'completed' : 'pending' }
          : task
      )
    );
  };

  const handleConfirmDelete = () => {
    if (deletingTaskId) {
      setTasks(tasks.filter((task) => task.id !== deletingTaskId));
      setDeletingTaskId(null); // Close confirmation modal
    }
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(
      tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    setEditingTask(null); // Close edit modal
  };

  // --- DERIVED STATE (Filtering & Searching) ---
  // Memoized computed value: filters tasks based on status, priority, and search term
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Filter by status (All, Pending, Completed)
      if (filters.status !== 'all' && task.status !== filters.status) {
        return false;
      }
      // Filter by priority (All, Low, Medium, High)
      if (filters.priority !== 'all' && task.priority !== filters.priority) {
        return false;
      }
      // Filter by search term (case-insensitive, searches task title)
      if (
        filters.search &&
        !task.title.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, filters]);

  return (
    <div className="container mx-auto max-w-6xl p-4 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Theme Toggle Button */}
      <ThemeToggle />

      {/* Header Section */}
      <header className="text-center py-8 mb-8">
        <h1 className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
          📋 Task Manager
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Organize your tasks efficiently with priority levels and due dates
        </p>
      </header>

      {/* Main Content - Two Column Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Task Creation Form */}
        <div className="lg:col-span-1">
          <TaskForm onAddTask={handleAddTask} />
        </div>

        {/* Right Column: Filters and Task List */}
        <div className="lg:col-span-3">
          <FilterControls filters={filters} setFilters={setFilters} />
          
          {/* Task Statistics */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{tasks.length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border-l-4 border-yellow-500">
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tasks.filter(t => t.status === 'pending').length}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border-l-4 border-green-500">
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {tasks.filter(t => t.status === 'completed').length}
              </p>
            </div>
          </div>

          {/* Task List */}
          <TaskList
            tasks={filteredTasks}
            onToggleComplete={handleToggleComplete}
            onDelete={(taskId) => setDeletingTaskId(taskId)}
            onEdit={(task) => setEditingTask(task)}
          />
        </div>
      </main>

      {/* Edit Task Modal - Rendered conditionally */}
      {editingTask && (
        <EditModal
          task={editingTask}
          onSave={handleUpdateTask}
          onClose={() => setEditingTask(null)}
        />
      )}

      {/* Delete Confirmation Modal - Rendered conditionally */}
      {deletingTaskId && (
        <ConfirmationModal
          title="Delete Task"
          message="Are you sure you want to delete this task? This action cannot be undone."
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingTaskId(null)}
        />
      )}
    </div>
  );
}
