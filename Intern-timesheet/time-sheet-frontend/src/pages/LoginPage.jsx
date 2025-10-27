import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { registerUser } from '../api/timesheetService';
import Alert from '../components/Alert';
import { LogIn, UserPlus } from 'lucide-react';

const Login = ({ onSwitchToRegister }) => {
    const { login } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        setLoading(true);
        try {
            await login(formData.email, formData.password);
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-box">
            <h2 className="auth-title">
                <LogIn style={{ color: '#0056b3', marginRight: '10px' }} size={24}/> Welcome Back
            </h2>
            <Alert message={message} type="error" />
            
            <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
                </div>
                <div className="form-group">
                    <label className="form-label">Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required className="form-input" />
                </div>
                
                <button
                    type="submit"
                    disabled={loading}
                    className="auth-button login-button"
                >
                    {loading ? 'Authenticating...' : 'Log In'}
                </button>
            </form>

            <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9em' }}>
                Don't have an account? 
                <button type="button" onClick={onSwitchToRegister} style={{ color: '#0056b3', marginLeft: '5px', textDecoration: 'underline', cursor: 'pointer', border: 'none', background: 'none', fontWeight: 'bold' }}>
                    Register Here
                </button>
            </p>
        </div>
    );
};

const Register = ({ onSwitchToLogin }) => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Intern' });
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState('success');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        setLoading(true);
        try {
            await registerUser(formData);
            setMessage('Registration successful! Please log in.');
            setMessageType('success');
            setFormData({ name: '', email: '', password: '', role: 'Intern' });
            setTimeout(onSwitchToLogin, 2000);
        } catch (error) {
            setMessage(error.message);
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-box">
            <h2 className="auth-title">
                <UserPlus style={{ color: '#6f42c1', marginRight: '10px' }} size={24}/> Register User
            </h2>
            <Alert message={message} type={messageType} />
            
            <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-input" />
                </div>
                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
                </div>
                <div className="form-group">
                    <label className="form-label">Password (min 6 chars)</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required minLength="6" className="form-input" />
                </div>
                <div className="form-group">
                    <label className="form-label">Role</label>
                    <select name="role" value={formData.role} onChange={handleChange} className="form-select">
                        <option value="Intern">Intern</option>
                        <option value="Manager">Manager</option>
                    </select>
                </div>
                
                <button
                    type="submit"
                    disabled={loading}
                    className="auth-button register-button"
                >
                    {loading ? 'Registering...' : 'Register Account'}
                </button>
            </form>

            <p style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9em' }}>
                Already have an account? 
                <button type="button" onClick={onSwitchToLogin} style={{ color: '#0056b3', marginLeft: '5px', textDecoration: 'underline', cursor: 'pointer', border: 'none', background: 'none', fontWeight: 'bold' }}>
                    Log in
                </button>
            </p>
        </div>
    );
};

const LoginPage = () => {
    const [authView, setAuthView] = useState('login'); 

    return (
        <div className="auth-page">
            {authView === 'login' ? (
                <Login onSwitchToRegister={() => setAuthView('register')} />
            ) : (
                <Register onSwitchToLogin={() => setAuthView('login')} />
            )}
        </div>
    );
};

export default LoginPage;