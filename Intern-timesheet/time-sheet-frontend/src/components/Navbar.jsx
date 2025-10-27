import React from 'react';
import { LogOut, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import '../css/Navbar.css';

const Navbar = () => {
  const { user, logout, isManager } = useAuth();

  return (
    <nav className="navbar">
      <Link to={user ? (isManager ? '/manager' : '/intern') : '/'} className="navbar-brand">
        <Clock className="navbar-icon" />
        <span>Timesheet Management</span>
      </Link>

      {user && (
        <div className="navbar-right">
          <span className="navbar-user">
            {user.name} ({user.role})
          </span>
          <button onClick={logout} className="logout-btn">
            <LogOut className="logout-icon" /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
