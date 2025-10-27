import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { TaskContext } from '../context/TaskContext';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import Navbar from '../components/Navbar';

function DashboardPage() {
  const { userEmail, logout } = useContext(AuthContext);
  const { tasks, addTask, updateTaskById, deleteTaskById } =
    useContext(TaskContext);

  // Separate tasks into uncompleted and completed lists
  const uncompleted = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  return (
    <div>
      {/* navbar */}
      <Navbar userEmail={userEmail} onLogout={logout} />

      <div className="dashboard-container">
        {/* TaskForm Component */}
        <TaskForm onSubmit={addTask} />

        {/* Uncompleted tasks List */}
        <h3>Uncompleted</h3>
        <TaskList
          tasks={uncompleted}
          onUpdate={updateTaskById}
          onDelete={deleteTaskById}
        />

        {/* Completed tasks List */}
        <h3>Completed</h3>
        <TaskList
          tasks={completed}
          onUpdate={updateTaskById}
          onDelete={deleteTaskById}
        />
      </div>
    </div>
  );
}

export default DashboardPage;
