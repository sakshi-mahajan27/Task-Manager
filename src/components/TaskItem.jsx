export default function TaskItem({ task, onToggleTask, onDeleteTask }) {
  const { id, title, priority, completed } = task;

  return (
    <li className={`task-item ${completed ? "completed" : ""}`}>
      <span className="task-title">{title}</span>
      <span className={`task-priority priority-${priority.toLowerCase()}`}>
        {priority}
      </span>
      <span className="task-status">
        {completed ? "Completed" : "Pending"}
      </span>

      <div className="task-actions">
        <button
          type="button"
          onClick={() => onToggleTask(id)}
          className="btn btn-sm btn-toggle"
        >
          {completed ? "Undo" : "Complete"}
        </button>

        <button
          type="button"
          onClick={() => onDeleteTask(id)}
          className="btn btn-sm btn-delete"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
