import { FaEdit, FaTrash, FaCheckCircle, FaCircle } from 'react-icons/fa';

/**
 * Helper function to get Tailwind CSS classes for priority badges
 * Returns color classes based on priority level
 * High → Red, Medium → Yellow, Low → Green
 */
const getPriorityClasses = (priority) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border border-red-300 dark:border-red-700';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border border-yellow-300 dark:border-yellow-700';
    case 'low':
    default:
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border border-green-300 dark:border-green-700';
  }
};

/**
 * Helper function to format date in readable format
 */
const formatDate = (dateString) => {
  if (!dateString) return null;
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Helper function to check if due date is overdue
 */
const isOverdue = (dueDate, status) => {
  if (!dueDate || status === 'completed') return false;
  return new Date(dueDate) < new Date();
};

export default function TaskItem({
  task,
  onToggleComplete,
  onDelete,
  onEdit,
}) {
  const isCompleted = task.status === 'completed';
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      className={`
        p-5 bg-white dark:bg-gray-800 rounded-lg shadow-md border-l-4 transition-all duration-200
        ${isCompleted
          ? 'opacity-70 border-l-gray-400 dark:border-l-gray-600'
          : overdue
          ? 'border-l-red-500'
          : 'border-l-blue-500'
        }
        hover:shadow-lg dark:hover:shadow-xl
      `}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        {/* Task Information Section */}
        <div className="flex-1 min-w-0">
          {/* Task Title & Priority Badge */}
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            {/* Priority Badge with Color Coding */}
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getPriorityClasses(
                task.priority
              )}`}
            >
              {task.priority.toUpperCase()}
            </span>

            {/* Task Title with strikethrough for completed tasks */}
            <h3
              className={`text-lg font-semibold text-gray-900 dark:text-white truncate ${
                isCompleted ? 'line-through text-gray-500 dark:text-gray-400' : ''
              }`}
            >
              {task.title}
            </h3>

            {/* Overdue Indicator */}
            {overdue && (
              <span className="inline-block px-2 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 text-xs font-medium rounded">
                ⚠️ Overdue
              </span>
            )}
          </div>

          {/* Task Description - Optional */}
          {task.description && (
            <p
              className={`text-sm mb-3 ${
                isCompleted
                  ? 'text-gray-500 dark:text-gray-500'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Task Metadata (Status & Due Date) */}
          <div className="flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
            <span className="inline-flex items-center gap-1">
              <span className="font-medium">Status:</span>
              <span
                className={`px-2 py-1 rounded ${
                  isCompleted
                    ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300'
                    : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300'
                }`}
              >
                {isCompleted ? '✓ Completed' : '⏳ Pending'}
              </span>
            </span>

            {task.dueDate && (
              <span className="inline-flex items-center gap-1">
                <span className="font-medium">Due:</span>
                <span className={overdue ? 'text-red-600 dark:text-red-400 font-semibold' : ''}>
                  📅 {formatDate(task.dueDate)}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons Section */}
        <div className="flex-shrink-0 flex items-center gap-2 pt-2 sm:pt-0">
          {/* Toggle Complete Button */}
          <button
            onClick={() => onToggleComplete(task.id)}
            title={isCompleted ? 'Mark as Pending' : 'Mark as Complete'}
            className={`p-2 rounded-full transition duration-200 ${
              isCompleted
                ? 'text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900'
                : 'text-gray-400 dark:text-gray-500 hover:bg-green-100 dark:hover:bg-green-900 hover:text-green-600 dark:hover:text-green-400'
            }`}
          >
            {isCompleted ? <FaCheckCircle size={20} /> : <FaCircle size={20} />}
          </button>

          {/* Edit Button */}
          <button
            onClick={() => onEdit(task)}
            title="Edit Task"
            className="p-2 rounded-full text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900 transition duration-200"
          >
            <FaEdit size={18} />
          </button>

          {/* Delete Button */}
          <button
            onClick={() => onDelete(task.id)}
            title="Delete Task"
            className="p-2 rounded-full text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 transition duration-200"
          >
            <FaTrash size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
