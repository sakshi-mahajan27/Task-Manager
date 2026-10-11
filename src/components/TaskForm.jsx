import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation: Title cannot be empty or purely whitespace
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    // Call parent callback with validated data
    onAddTask({
      title: title.trim(),
      priority,
    });

    // Reset controlled inputs and clear validation error
    setTitle("");
    setPriority("Medium");
    setError("");
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (error && e.target.value.trim()) {
      setError("");
    }
  };

  return (
    <section className="card form-card">
      <div className="card-header">
        <h2>Add New Task</h2>
        <span className="card-tag">Controlled Form</span>
      </div>

      <form onSubmit={handleSubmit} className="task-form" noValidate>
        <div className="form-group">
          <label htmlFor="task-title">Task Title</label>
          <input
            id="task-title"
            type="text"
            placeholder="e.g. Master React Hooks and useEffect"
            value={title}
            onChange={handleTitleChange}
            className={`form-input ${error ? "input-error" : ""}`}
          />
          {error && <p className="error-message" role="alert">{error}</p>}
        </div>

        <div className="form-row">
          <div className="form-group form-group-sm">
            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="form-select"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" id="btn-add-task">
              + Add Task
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
