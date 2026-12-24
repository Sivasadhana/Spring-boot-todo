
import { useState, useEffect } from "react";
import "./App.css";

import {
  getAllTodos,
  addTodo as addTodoAPI,
  updateTodo,
  deleteTodo as deleteTodoAPI,
} from "./api/todoApi";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await getAllTodos();
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
      alert("Unable to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async () => {
    if (!title.trim()) {
      alert("Please enter a task title");
      return;
    }

    const newTodo = {
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    try {
      await addTodoAPI(newTodo);
      setTitle("");
      setDescription("");
      await fetchTodos();
    } catch (error) {
      console.error(error);
      alert("Unable to add task");
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await updateTodo(todo.id, {
        title: todo.title,
        description: todo.description,
        completed: !todo.completed,
      });
      await fetchTodos();
    } catch (error) {
      console.error(error);
      alert("Unable to update task");
    }
  };

  const deleteTodo = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTodoAPI(id);
      await fetchTodos();
    } catch (error) {
      console.error(error);
      alert("Unable to delete task");
    }
  };

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.length - completedCount;

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch =
      todo.title.toLowerCase().includes(search.toLowerCase()) ||
      (todo.description || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && todo.completed) ||
      (filter === "Pending" && !todo.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <div className="container">

        <header className="header">
          <div>
            <p className="welcome">WELCOME BACK</p>
            <h1>My Task Dashboard</h1>
            <p className="subtitle">
              Manage your daily activities efficiently.
            </p>
          </div>
          <div className="header-icon">✓</div>
        </header>

        <section className="stats">

          <div className="stat-card total">
            <p>Total Tasks</p>
            <h2>{todos.length}</h2>
            <span>All your tasks</span>
          </div>

          <div className="stat-card completed-stat">
            <p>Completed</p>
            <h2>{completedCount}</h2>
            <span>Successfully finished</span>
          </div>

          <div className="stat-card pending-stat">
            <p>Pending</p>
            <h2>{pendingCount}</h2>
            <span>Tasks to complete</span>
          </div>

        </section>

        <section className="todo-form">
          <h2>Create New Task</h2>

          <input
            type="text"
            placeholder="Enter task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="add-btn" onClick={addTodo}>
            + Add New Task
          </button>
        </section>

        <section className="task-section">

          <div className="task-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Track and manage your activities</p>
            </div>
            <span className="task-count">
              {filteredTodos.length} Tasks
            </span>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filter-buttons">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active-filter" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : filteredTodos.length === 0 ? (
            <p className="empty">No matching tasks found!</p>
          ) : (
            <div className="todo-list">
              {filteredTodos.map((todo) => (
                <div className="todo-card" key={todo.id}>

                  <div className="todo-content">
                    <h3 className={todo.completed ? "completed" : ""}>
                      {todo.title}
                    </h3>

                    <p>{todo.description}</p>

                    <span className={
                      todo.completed ? "status done" : "status pending"
                    }>
                      {todo.completed ? "Completed" : "Pending"}
                    </span>
                  </div>

                  <div className="actions">
                    <button
                      className="complete-btn"
                      onClick={() => toggleTodo(todo)}
                    >
                      {todo.completed ? "Undo" : "Complete"}
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

        </section>

      </div>
    </div>
  );
}

export default App;
