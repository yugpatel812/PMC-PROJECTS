// src/pages/LoginPage.jsx
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LoginForm from '../components/LoginForm';

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Save to Authcontext & Redirect Dashboard
  const handleLogin = email => {
    login(email);
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      <LoginForm onLogin={handleLogin} />
    </div>
  );
}

export default LoginPage;
