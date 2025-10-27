import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import InternPage from './pages/InternPage';
import ManagerPage from './pages/ManagerPage';

// Component to protect routes based on login status and role
const ProtectedRoute = ({ element, requiredRole }) => {
    const { isLoggedIn, isManager, loading } = useAuth();

    if (loading) {
        return <div className="text-center mt-20 text-lg font-semibold text-gray-600">Loading authentication...</div>;
    }

    if (!isLoggedIn) {
        return <Navigate to="/" replace />;
    }

    // Role check: If requiredRole is Manager, block Interns
    if (requiredRole === 'Manager' && !isManager) {
        return <Navigate to="/intern" replace />;
    }
    
    // Allows access
    return element;
};

const AppRoutes = () => {
    const { isLoggedIn, isManager } = useAuth();
    
    // Determine the default dashboard route
    let defaultRoute = '/';
    if (isLoggedIn) {
        defaultRoute = isManager ? '/manager' : '/intern';
    }

    return (
        <Router>
            <Navbar />
            <Routes>
                {/* Public Route (Login/Register) */}
                <Route path="/" element={isLoggedIn ? <Navigate to={defaultRoute} replace /> : <LoginPage />} />

                {/* Protected Routes */}
                <Route path="/intern" element={<ProtectedRoute element={<InternPage />} requiredRole="Intern" />} />
                <Route path="/manager" element={<ProtectedRoute element={<ManagerPage />} requiredRole="Manager" />} />

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to={defaultRoute} replace />} />
            </Routes>
        </Router>
    );
};

const App = () => (
    <AuthProvider>
        <AppRoutes />
    </AuthProvider>
);

export default App;