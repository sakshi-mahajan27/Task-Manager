import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    onAddTask({
      title: title.trim(),
      priority,
    });

    setTitle("");
    setPriority("Low");
    setError("");
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (error && e.target.value.trim()) {
      setError("");
    }
  };

  return (
    <div className="task-form-container">
      <h3>Add Task</h3>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-row">
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={handleTitleChange}
            className={`form-input ${error ? "input-error" : ""}`}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="form-select"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </div>

        {error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
}
