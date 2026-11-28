import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <h1>Мои задачи</h1>

      <form onSubmit={addTodo} className="form">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Что нужно сделать?"
        />
        <button type="submit">Добавить</button>
      </form>

      {todos.length === 0 ? (
        <p className="empty">Пока задач нет 🎉</p>
      ) : (
        <ul className="list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? "done" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button
                className="delete"
                onClick={() => removeTodo(todo.id)}
                aria-label="Удалить"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="counter">
        Выполнено: {todos.filter((t) => t.done).length} из {todos.length}
      </p>
    </div>
  );
}

export default App;
