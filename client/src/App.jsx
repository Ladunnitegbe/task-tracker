import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  function addTask(e) {
    e.preventDefault();
    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title, priority: priority, due_date: dueDate }),
    })
      .then((res) => res.json())
      .then((task) => {
        setTasks([task, ...tasks]);
        setTitle("");
        setPriority("medium");
        setDueDate("");
      });
  }

  function toggleDone(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: t.title, priority: t.priority, due_date: t.due_date, done: !t.done }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
      });
  }

  function saveEdit(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, priority: t.priority, due_date: t.due_date, done: t.done }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
        setEditingId(null);
      });
  }

  function deleteTask(id) {
    fetch("/api/tasks/" + id, { method: "DELETE" }).then(() => {
      setTasks(tasks.filter((x) => x.id !== id));
    });
  }

  let shown = tasks;
  if (filter === "active") shown = tasks.filter((t) => !t.done);
  if (filter === "done") shown = tasks.filter((t) => t.done);
  const remaining = tasks.filter((t) => !t.done).length;
  const completed = tasks.length - remaining;

  return (
    <div className="app">
      {/* Top navigation (static, presentational only) */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="logo">
            <span className="logo-icon">✓</span>
            <span className="logo-text">Plasma</span>
          </div>
          <nav className="nav-links">
            <span className="nav-link active">Tasks</span>
            <span className="nav-link">Details &amp; Settings</span>
          </nav>
        </div>
      </header>

      <main className="main">
        {/* Page heading */}
        <h1 className="page-title">Your Tasks</h1>
        <p className="page-subtitle">Stay organized. Keep it simple.</p>

        {/* Task summary (counts come from the existing tasks list) */}
        <div className="summary">
          <span className="summary-item">
            <span className="summary-dot" /> Total <strong>{tasks.length}</strong>
          </span>
          <span className="summary-item">
            <span className="summary-dot done" /> Completed <strong>{completed}</strong>
          </span>
          <span className="summary-item">
            <span className="summary-dot pending" /> Pending <strong>{remaining}</strong>
          </span>
        </div>

        {/* Add task form */}
        <form className="task-form" onSubmit={addTask}>
          <input
            className="task-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
          />
          <button className="add-button" type="submit">+ Add Task</button>
          <div className="task-options">
            <select className="task-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
            <input className="task-date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
        </form>

        {/* Filters */}
        <div className="filters">
          <button onClick={() => setFilter("all")} className={filter === "all" ? "filter-button selected" : "filter-button"}>All</button>
          <button onClick={() => setFilter("active")} className={filter === "active" ? "filter-button selected" : "filter-button"}>Pending</button>
          <button onClick={() => setFilter("done")} className={filter === "done" ? "filter-button selected" : "filter-button"}>Completed</button>
          <span className="remaining">{remaining} left</span>
        </div>

        {/* Task cards (replaces the old table) */}
        <ul className="task-list">
          {shown.map((t) => (
            <li key={t.id} className={t.done ? "task-card done" : "task-card"}>
              <input
                className="task-checkbox"
                type="checkbox"
                checked={!!t.done}
                onChange={() => toggleDone(t)}
              />

              <div className="task-body">
                <div className={t.done ? "task-title done" : "task-title"}>
                  {editingId === t.id ? (
                    <span className="edit-row">
                      <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                      <button className="action-button" onClick={() => saveEdit(t)}>Save</button>
                      <button className="action-button" onClick={() => setEditingId(null)}>Cancel</button>
                    </span>
                  ) : (
                    t.title
                  )}
                </div>
                <div className="task-meta">
                  {t.due_date && <span>{t.due_date}</span>}
                  <span className={t.done ? "status done" : "status"}>{t.done ? "Completed" : "Pending"}</span>
                  <span className={`priority ${t.priority}`}>{t.priority}</span>
                </div>
              </div>

              <div className="task-actions">
                <button className="action-button" onClick={() => { setEditingId(t.id); setEditTitle(t.title); }}>Edit</button>
                <button className="action-button danger" onClick={() => deleteTask(t.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </main>

      {/* Footer */}
      <footer className="footer">
        Built with care by <strong>Plasma-App</strong> · Simple task management, beautifully done.
      </footer>
    </div>
  );
}
