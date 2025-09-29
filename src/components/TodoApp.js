import React, { useState, useEffect } from 'react';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="todo-app">
      <div className="container">
        <header className="header">
          <h1>Simple Todo App</h1>
          <p>Stay organized and get things done</p>
        </header>

        <form onSubmit={addTodo} className="add-todo-form">
          <div className="input-group">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="todo-input"
            />
            <button type="submit" className="add-button">
              Add Todo
            </button>
          </div>
        </form>

        {todos.length > 0 && (
          <div className="filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({todos.length})
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({activeTodosCount})
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedTodosCount})
            </button>
          </div>
        )}

        <div className="todos-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              {filter === 'all' && todos.length === 0 && (
                <div>
                  <div className="empty-icon">📝</div>
                  <h3>No todos yet</h3>
                  <p>Add your first todo above to get started!</p>
                </div>
              )}
              {filter === 'active' && activeTodosCount === 0 && (
                <div>
                  <div className="empty-icon">🎉</div>
                  <h3>All done!</h3>
                  <p>You have no active todos. Great job!</p>
                </div>
              )}
              {filter === 'completed' && completedTodosCount === 0 && (
                <div>
                  <div className="empty-icon">⏳</div>
                  <h3>No completed todos</h3>
                  <p>Complete some todos to see them here.</p>
                </div>
              )}
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-content">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="delete-button"
                  title="Delete todo"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {completedTodosCount > 0 && (
          <div className="clear-completed">
            <button onClick={clearCompleted} className="clear-button">
              Clear Completed ({completedTodosCount})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;
