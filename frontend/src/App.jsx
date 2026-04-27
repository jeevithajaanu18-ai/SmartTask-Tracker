import { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api';
import { FiPlus, FiCheck, FiTrash2, FiEdit2 } from 'react-icons/fi';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      if (editingTask) {
        const res = await updateTask(editingTask._id, { title: newTaskTitle });
        setTasks(tasks.map(t => t._id === editingTask._id ? res.data : t));
        setEditingTask(null);
      } else {
        const res = await createTask({ title: newTaskTitle });
        setTasks([res.data, ...tasks]);
      }
      setNewTaskTitle('');
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleToggle = async (task) => {
    try {
      const res = await updateTask(task._id, { completed: !task.completed });
      setTasks(tasks.map(t => t._id === task._id ? res.data : t));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setNewTaskTitle(task.title);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>SmartTask</h1>
        <p>Manage your daily tasks efficiently</p>
      </header>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type="submit" className="btn-add">
          {editingTask ? <FiEdit2 /> : <FiPlus />}
          {editingTask ? 'Update' : 'Add Task'}
        </button>
      </form>

      {isLoading ? (
        <div className="empty-state">
          <p>Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✨</div>
          <p>You're all caught up! Add a new task above.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map(task => (
            <div key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className="task-content">
                <button 
                  className="checkbox"
                  onClick={() => handleToggle(task)}
                >
                  {task.completed && <FiCheck />}
                </button>
                <span className="task-text">{task.title}</span>
              </div>
              <div className="task-actions">
                <button 
                  className="btn-icon edit"
                  onClick={() => handleEdit(task)}
                  disabled={task.completed}
                >
                  <FiEdit2 />
                </button>
                <button 
                  className="btn-icon delete"
                  onClick={() => handleDelete(task._id)}
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
