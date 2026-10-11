export default function TaskStats({ tasks }) {
  // Deriving statistics directly from the tasks array using array methods
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter((t) => t.priority === "High" && !t.completed).length;

  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="stats-container">
      <div className="stat-card">
        <span className="stat-label">Total Tasks</span>
        <span className="stat-value">{total}</span>
        <span className="stat-sub">Tracked in state</span>
      </div>

      <div className="stat-card stat-completed">
        <span className="stat-label">Completed</span>
        <span className="stat-value">{completed}</span>
        <span className="stat-sub">{completionPercentage}% done</span>
      </div>

      <div className="stat-card stat-pending">
        <span className="stat-label">Pending</span>
        <span className="stat-value">{pending}</span>
        <span className="stat-sub">Awaiting action</span>
      </div>

      <div className="stat-card stat-urgent">
        <span className="stat-label">High Priority Active</span>
        <span className="stat-value">{highPriority}</span>
        <span className="stat-sub">Requires attention</span>
      </div>
    </section>
  );
}
