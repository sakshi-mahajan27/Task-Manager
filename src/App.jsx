import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { fetchTasks } from "./api";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  // Load initial tasks asynchronously using Promise and useEffect
  useEffect(() => {
    fetchTasks().then((data) => {
      setTasks(data);
      setIsLoading(false);
    });
  }, []);

  // Synchronize document.title with the task count
  useEffect(() => {
    document.title = tasks.length > 0 ? `Tasks: ${tasks.length}` : "Task Manager";
  }, [tasks]);

  // Add task handler (immutable array update)
  const handleAddTask = ({ title, priority }) => {
    const newTask = {
      id: Date.now(),
      title,
      priority,
      completed: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Toggle completed status (immutable array update)
  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task handler
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Derive visible tasks from tasks + filter
  const visibleTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  return (
    <div className="app-container">
      <Header />

      {isLoading ? (
        <div className="loading-message">Loading tasks...</div>
      ) : (
        <>
          <TaskStats tasks={tasks} />
          <TaskForm onAddTask={handleAddTask} />
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            onFilterChange={setFilter}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        </>
      )}
    </div>
  );
}
