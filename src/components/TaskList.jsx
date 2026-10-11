import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  filter,
  onFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  searchTerm,
  onSearchChange,
  onToggleTask,
  onDeleteTask,
}) {
  return (
    <section className="card list-card">
      <div className="list-controls-header">
        <div className="list-title-group">
          <h2>Tasks</h2>
          <span className="count-bubble">{tasks.length}</span>
        </div>

        {/* Filter Controls Row */}
        <div className="filters-container">
          {/* Search Input (Bonus 1) */}
          <div className="filter-item search-box">
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="form-input form-input-sm"
              aria-label="Search tasks"
            />
          </div>

          {/* Status Filter (Part 7) */}
          <div className="filter-item">
            <label htmlFor="status-filter" className="sr-only">Filter by status</label>
            <select
              id="status-filter"
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="form-select form-select-sm"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending Only</option>
              <option value="Completed">Completed Only</option>
            </select>
          </div>

          {/* Priority Filter (Bonus 3) */}
          <div className="filter-item">
            <label htmlFor="priority-filter" className="sr-only">Filter by priority</label>
            <select
              id="priority-filter"
              value={priorityFilter}
              onChange={(e) => onPriorityFilterChange(e.target.value)}
              className="form-select form-select-sm"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task List Rendering or Empty State */}
      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No tasks found</h3>
          <p>
            {searchTerm || filter !== "All" || priorityFilter !== "All"
              ? "No tasks match your current filter criteria."
              : "You have no tasks in your list. Add one above to get started!"}
          </p>
        </div>
      ) : (
        <ul className="task-items-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
