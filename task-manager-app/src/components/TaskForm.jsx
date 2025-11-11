import { useState } from 'react';

export default function TaskForm({ onAddTask }) {
  // --- FORM STATE ---
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  // --- FORM VALIDATION & SUBMISSION ---
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Clear previous error
    setError('');

    // Validate required title field
    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    // If title is longer than 100 characters, warn user
    if (title.length > 100) {
      setError('Title should be 100 characters or less');
      return;
    }

    // Pass validated data up to parent App component
    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    });

    // Clear form fields after successful submission
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky top-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 space-y-4"
    >
      {/* Form Title */}
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
        ✏️ Add New Task
      </h2>

      {/* Error Display - Shows validation messages */}
      {error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-md">
          <p className="text-red-700 dark:text-red-400 text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Title Input - Required Field */}
      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Task Title <span className="text-red-500 font-bold">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          maxLength="100"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {title.length}/100 characters
        </p>
      </div>

      {/* Description Input - Optional Field */}
      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Description
        </label>
        <textarea
          id="description"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add task details (optional)..."
          maxLength="500"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
        ></textarea>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {description.length}/500 characters
        </p>
      </div>

      {/* Priority Dropdown */}
      <div>
        <label htmlFor="priority" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Priority Level
        </label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        >
          <option value="low">🟢 Low Priority</option>
          <option value="medium">🟡 Medium Priority</option>
          <option value="high">🔴 High Priority</option>
        </select>
      </div>

      {/* Due Date Input - Date Picker */}
      <div>
        <label htmlFor="dueDate" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Due Date
        </label>
        <input
          type="date"
          id="dueDate"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        {dueDate && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            📅 {new Date(dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 active:bg-blue-800 transition duration-200 transform hover:scale-105"
      >
        ➕ Add Task
      </button>
    </form>
  );
}
