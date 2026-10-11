export default function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const { id, title, priority, completed } = task;

  const priorityBadgeClass = {
    High: "badge-high",
    Medium: "badge-medium",
    Low: "badge-low",
  }[priority] || "badge-medium";

  return (
    <li className={`task-item ${completed ? "task-completed" : "task-pending"}`}>
      <div className="task-content">
        <label className="checkbox-container">
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggleTask(id)}
            aria-label={`Mark "${title}" as ${completed ? "pending" : "complete"}`}
          />
          <span className="checkmark"></span>
        </label>

        <div className="task-details">
          <span className={`task-title ${completed ? "line-through" : ""}`}>
            {title}
          </span>
          <div className="task-meta">
            <span className={`badge ${priorityBadgeClass}`}>{priority}</span>
            <span className={`status-pill ${completed ? "status-done" : "status-active"}`}>
              {completed ? "Completed" : "Pending"}
            </span>
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          onClick={() => onToggleTask(id)}
          className={`btn btn-sm ${completed ? "btn-outline" : "btn-complete"}`}
          title={completed ? "Mark as Pending" : "Mark as Completed"}
        >
          {completed ? "Mark Pending" : "Complete"}
        </button>

        {onDeleteTask && (
          <button
            type="button"
            onClick={() => onDeleteTask(id)}
            className="btn btn-sm btn-delete"
            title="Delete Task"
            aria-label={`Delete task ${title}`}
          >
            Delete
          </button>
        )}
      </div>
    </li>
  );
}
