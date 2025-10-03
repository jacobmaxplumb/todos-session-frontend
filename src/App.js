import { useState } from "react";
import axios from "axios";

function App() {
  const [view, setView] = useState('login'); // 'login', 'register', 'todos'
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      await axios.post('https://todos-session-auth.onrender.com/register', formData);
      setView('login');
      setError('');
    } catch (err) {
      setError('Registration failed. Try again.');
    }
  };

  const handleLogin = async () => {
    try {
      await axios.post('https://todos-session-auth.onrender.com/login', formData, { withCredentials: true });
      setView('todos');
      setError('');
      fetchTodos();
    } catch (err) {
      setError('Login failed. Check your credentials.');
    }
  };

  const fetchTodos = async () => {
    try {
      const response = await axios.get('https://todos-session-auth.onrender.com/todos', { withCredentials: true });
      setTodos(response.data);
    } catch (err) {
      setError('Failed to fetch todos.');
    }
  };

  const handleAddTodo = async () => {
    try {
      await axios.post('https://todos-session-auth.onrender.com/todos', { text: newTodo }, { withCredentials: true });
      setNewTodo('');
      fetchTodos();
    } catch (err) {
      setError('Failed to add todo.');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get('https://todos-session-auth.onrender.com/logout', { withCredentials: true });
      setView('login');
      setFormData({ username: '', password: '' });
      setTodos([]);
      setError('');
    } catch (err) {
      setError('Logout failed.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo App</h1>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {view === 'register' && (
          <div>
            <h2>Register</h2>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleInputChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
            />
            <button onClick={handleRegister}>Register</button>
            <button onClick={() => setView('login')}>Back to Login</button>
          </div>
        )}
        {view === 'login' && (
          <div>
            <h2>Login</h2>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleInputChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
            />
            <button onClick={handleLogin}>Login</button>
            <button onClick={() => setView('register')}>Register</button>
          </div>
        )}
        {view === 'todos' && (
          <div>
            <h2>Your Todos</h2>
            <ul>
              {todos.map((todo, index) => (
                <li key={index}>{todo.text}</li>
              ))}
            </ul>
            <input
              type="text"
              placeholder="New Todo"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
            <button onClick={handleAddTodo}>Add Todo</button>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;