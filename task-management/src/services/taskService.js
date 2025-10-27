const STORAGE_PREFIX = 'tasks_';

function getStorageKey(userEmail) {
  return `${STORAGE_PREFIX}${userEmail}`;
}

// CRUD operations:

function fetchTasks(userEmail) {
  const key = getStorageKey(userEmail);
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Could not parse tasks for user', userEmail, err);
    return [];
  }
}

function saveTasks(userEmail, tasks) {
  const key = getStorageKey(userEmail);
  window.localStorage.setItem(key, JSON.stringify(tasks)); //key & task(value)
}

function createTask(userEmail, task) {
  const tasks = fetchTasks(userEmail);
  const newTask = {
    id: Date.now().toString(),
    text: task.text,
    completed: false,
  };
  const updated = [...tasks, newTask]; // Add New Task to TaskList
  saveTasks(userEmail, updated); //save
  return newTask;
}

function updateTask(userEmail, taskId, updates) {
  const tasks = fetchTasks(userEmail);
  const updated = tasks.map(t => (t.id === taskId ? { ...t, ...updates } : t)); //find & replace with new task update
  saveTasks(userEmail, updated);
  return updated.find(t => t.id === taskId);
}

function deleteTask(userEmail, taskId) {
  const tasks = fetchTasks(userEmail);
  const updated = tasks.filter(t => t.id !== taskId);
  saveTasks(userEmail, updated);
  return updated;
}

export { fetchTasks, createTask, updateTask, deleteTask, saveTasks };
