/**
 * FilterControls Component
 * Allows users to filter and search tasks by:
 * - Search term (searches task titles)
 * - Status (All, Pending, Completed)
 * - Priority (All, Low, Medium, High)
 */

export default function FilterControls({ filters, setFilters }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md mb-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        🔍 Filter & Search Tasks
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Search Input - Full Width */}
        <div className="sm:col-span-3">
          <label htmlFor="search" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Search by Title
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-gray-400">🔎</span>
            <input
              type="text"
              id="search"
              name="search"
              placeholder="Type task title to search..."
              value={filters.search}
              onChange={handleInputChange}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Filter by Status */}
        <div>
          <label htmlFor="status" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={filters.status}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          >
            <option value="all">📋 All Tasks</option>
            <option value="pending">⏳ Pending</option>
            <option value="completed">✓ Completed</option>
          </select>
        </div>

        {/* Filter by Priority */}
        <div>
          <label htmlFor="priority" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={filters.priority}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          >
            <option value="all">All Priorities</option>
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>

        {/* Reset Filters Button */}
        <div className="flex items-end">
          <button
            onClick={() => setFilters({ status: 'all', priority: 'all', search: '' })}
            className="w-full py-2 px-3 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-100 font-semibold rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition"
          >
            🔄 Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}
