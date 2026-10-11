export default function TaskStats({ tasks }) {
  // Deriving values from task state directly
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="task-stats">
      <span>Total: <strong>{total}</strong></span>
      <span>Completed: <strong>{completed}</strong></span>
      <span>Pending: <strong>{pending}</strong></span>
    </div>
  );
}
