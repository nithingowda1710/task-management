import TaskItem from './TaskItem';

/**
 * TaskList Component
 * Displays a list of task items
 * Shows an empty state message when no tasks match the current filters
 */

export default function TaskList({
  tasks,
  onToggleComplete,
  onDelete,
  onEdit,
}) {
  // Empty state when no tasks match the filters
  if (tasks.length === 0) {
    return (
      <div className="p-12 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center border-2 border-dashed border-gray-300 dark:border-gray-600">
        <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
          📭 No tasks found
        </p>
        <p className="text-gray-400 dark:text-gray-500 text-sm">
          Try adjusting your filters or create a new task to get started!
        </p>
      </div>
    );
  }

  // Render list of tasks
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
