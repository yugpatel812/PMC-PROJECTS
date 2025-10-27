// src/App.js
import { AuthProvider } from './context/AuthContext';
import AppRouter from './routes/AppRouter';
import { TaskProvider } from './context/TaskContext';
function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <AppRouter />
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;
