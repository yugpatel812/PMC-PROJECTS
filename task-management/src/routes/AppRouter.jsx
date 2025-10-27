import { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import { AuthContext } from '../context/AuthContext';

function AppRouter() {
  const { userEmail } = useContext(AuthContext);

  /*   
          Route for the root path "/"
          If user is logged in (userEmail exists), redirect to dashboard
          Otherwise, show the login page 
        */
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={userEmail ? <Navigate to="/dashboard" /> : <LoginPage />}
        />
        <Route
          path="/dashboard"
          element={userEmail ? <DashboardPage /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
