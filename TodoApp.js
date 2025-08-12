import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function TodoApp() {
  const [todos, setTodos] = useState([]); // { id, text, done }
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  // Для редактирования
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  function startEdit(todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return; // не добавлять пустые
    const newTodo = {
      id: Date.now(),
      text,
      done: false
    };
    setTodos([...todos, newTodo]);
    setText('');
  }

  function deleteTodo(id) {
    console.log(id);
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function saveEdit(id) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: editingText } : todo
    ));
    setEditingId(null);
}


  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.done;
    if (filter === 'done') return todo.done;
    return true; // all
  });

  const changeStatus = (id) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, done: !todo.done }
      }
      return todo;
    }));
  }

  const itemList = filteredTodos.map(todo => (
    <li
      key={todo.id}
      className="list-group-item d-flex align-items-center justify-content-between"
    >
      <input
        type="checkbox"
        className="form-check-input me-2"
        checked={todo.done}
        onChange={() => changeStatus(todo.id)}
        id={`todo-${todo.id}`}
      />
      {editingId === todo.id ? (
          <input
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
          />
      ) : (
          <label
            htmlFor={`todo-${todo.id}`}
            className={todo.done ? "text-decoration-line-through mb-0" : "mb-0"}
            style={{ cursor: "pointer" }}
          >
            {todo.text}
          </label>
      )}
      {editingId === todo.id ? (
          <button onClick={() => saveEdit(todo.id)} className="btn btn-success">Сохранить</button>
      ) : (
          <button onClick={() => startEdit(todo)} className="btn btn-warning">Редактировать</button>
      )}
      <button onClick={() => deleteTodo(todo.id)} className="btn btn-danger">Удалить</button>
    </li>
  ));

  return (
    <div className="container min-vh-100 d-flex justify-content-center">
      <div className="w-100" style={{ maxWidth: "480px" }}>
        <h1 className="text-center mb-4">Todo List</h1>

        <div className="mb-3 text-center">
          <span className="me-2">Количество задач: <strong>{todos.length}</strong></span>
        </div>

        <div className="mb-4 d-flex justify-content-center gap-2">
          <button
            className={filter === 'all' ? 'btn btn-primary' : 'btn btn-outline-primary'}
            onClick={() => setFilter('all')}
          >
            Все
          </button>
          <button
            className={filter === 'active' ? 'btn btn-primary' : 'btn btn-outline-primary'}
            onClick={() => setFilter('active')}
          >
            Активные
          </button>
          <button
            className={filter === 'done' ? 'btn btn-primary' : 'btn btn-outline-primary'}
            onClick={() => setFilter('done')}
          >
            Завершенные
          </button>
        </div>

        <form onSubmit={addTodo} className="input-group mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Введите новую задачу..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn btn-success" type="submit">Добавить</button>
        </form>

        <ul className="list-group">
          {itemList.length > 0 ? itemList : <li className="list-group-item text-center text-muted">Нет задач</li>}
        </ul>
      </div>
    </div>
  );
}
