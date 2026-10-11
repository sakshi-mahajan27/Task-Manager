import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { fetchTasks } from "./api";
import "./App.css";

export default function App() {
  // --- Core State (Part 5) ---
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All"); // All | Pending | Completed
  const [priorityFilter, setPriorityFilter] = useState("All"); // All | High | Medium | Low
  const [searchTerm, setSearchTerm] = useState("");

  // --- Async & Status State (Part 11 & Part 12) ---
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Part 11 & 12: Load initial tasks asynchronously ---
  const loadInitialData = async (shouldFail = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchTasks(shouldFail);
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load tasks from server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData(false);
  }, []);

  // --- Part 10: useEffect to synchronize document tab title with tasks count ---
  useEffect(() => {
    const pendingCount = tasks.filter((t) => !t.completed).length;
    document.title = tasks.length > 0 
      ? `Tasks: ${tasks.length} (${pendingCount} pending)`
      : "Task Manager";
  }, [tasks]);

  // --- Part 4: Add Task (Immutable Update) ---
  const handleAddTask = ({ title, priority }) => {
    const newTask = {
      id: Date.now(), // Unique, stable key
      title,
      priority,
      completed: false,
    };

    // Immutable state update using array spread
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  // --- Part 6: Toggle Task Completion (Immutable Update) ---
  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // --- Bonus 2: Delete Task (Immutable Update) ---
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // --- Part 7 & Bonus 1, 3: Derived State (visibleTasks) ---
  // No separate useState for visibleTasks; computed during render from tasks + filter + search
  const visibleTasks = tasks.filter((task) => {
    // 1. Status Filter
    if (filter === "Completed" && !task.completed) return false;
    if (filter === "Pending" && task.completed) return false;

    // 2. Priority Filter
    if (priorityFilter !== "All" && task.priority !== priorityFilter) return false;

    // 3. Search Filter
    if (searchTerm.trim() !== "") {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase().trim());
      if (!matchesSearch) return false;
    }

    return true;
  });

  return (
    <div className="app-layout">
      <div className="app-container">
        <Header />

        {/* Global Action / Demo Toolbar to test Error State & Reset */}
        <div className="demo-toolbar">
          <span className="demo-label">Simulate Network States:</span>
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() => loadInitialData(false)}
            disabled={isLoading}
          >
            {isLoading ? "Reloading..." : "Reload Data (Success)"}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => loadInitialData(true)}
            disabled={isLoading}
          >
            Simulate Server Error
          </button>
        </div>

        {/* Part 12 UI State Handling: Loading vs Error vs App Content */}
        {isLoading ? (
          <div className="card status-display loading-state">
            <div className="spinner"></div>
            <h3>Loading tasks...</h3>
            <p>Simulating asynchronous network fetch (Promise &amp; setTimeout)...</p>
          </div>
        ) : error ? (
          <div className="card status-display error-state">
            <div className="error-icon">⚠️</div>
            <h3>Unable to load tasks</h3>
            <p className="error-text">{error}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => loadInitialData(false)}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Part 8: Task Statistics */}
            <TaskStats tasks={tasks} />

            {/* Part 4: Add Task Form */}
            <TaskForm onAddTask={handleAddTask} />

            {/* Part 2 & 7: Filterable Task List */}
            <TaskList
              tasks={visibleTasks}
              filter={filter}
              onFilterChange={setFilter}
              priorityFilter={priorityFilter}
              onPriorityFilterChange={setPriorityFilter}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          </>
        )}
      </div>
    </div>
  );
}
