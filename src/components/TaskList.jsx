import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  filter,
  onFilterChange,
  onToggleTask,
  onDeleteTask,
}) {
  return (
    <div className="task-list-section">
      <div className="filter-bar">
        <label htmlFor="task-filter">Filter: </label>
        <select
          id="task-filter"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="form-select filter-select"
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-message">No tasks found.</div>
      ) : (
        <ul className="task-list">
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
    </div>
  );
}
