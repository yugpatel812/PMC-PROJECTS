import { createContext, useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
// Import task-related service functions for CRUD operations
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../services/taskService';

const TaskContext = createContext();

function TaskProvider({ children }) {
  const { userEmail } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  //load Task based On  or return empty list of tasks
  useEffect(() => {
    if (userEmail) {
      const loadedTasks = fetchTasks(userEmail);
      setTasks(loadedTasks);
    } else {
      setTasks([]);
    }
  }, [userEmail]);

  // CRUD Operations via service layer
  const addTask = text => {
    const newTask = createTask(userEmail, { text });
    setTasks(prev => [...prev, newTask]);
  };

  const updateTaskById = (id, updates) => {
    updateTask(userEmail, id, updates);
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTaskById = id => {
    deleteTask(userEmail, id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTaskById, deleteTaskById }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export { TaskContext, TaskProvider };
