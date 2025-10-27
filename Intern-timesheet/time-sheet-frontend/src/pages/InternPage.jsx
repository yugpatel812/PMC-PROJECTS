import React, { useState, useEffect } from 'react';
import { fetchTimesheets, logHours } from '../api/timesheetService';
import TimesheetTable from '../components/TimesheetTable';
import Alert from '../components/Alert';
import { Clock, Calendar, Save, ListChecks } from 'lucide-react';

const TabButton = ({ isActive, label, onClick }) => (
    <button
        onClick={onClick}
        // Uses inline style for active/inactive state, as the CSS only defines basic button look
        style={{
            padding: '8px 15px',
            borderRadius: '6px',
            fontWeight: 'bold',
            border: '1px solid #ccc',
            backgroundColor: isActive ? '#0056b3' : '#f0f0f0',
            color: isActive ? 'white' : '#333',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
        }}
    >
        {label}
    </button>
);

const LogHoursForm = ({ onLogSuccess }) => {
    const [formData, setFormData] = useState({ 
        date: new Date().toISOString().split('T')[0], 
        hours: 8.0 
    });
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState('success');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        let { name, value } = e.target;
        if (name === 'hours') {
            value = parseFloat(value) || 0;
        }
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setMessage(null);
        setLoading(true);
        try {
            await logHours(formData); 
            
            setMessage(`Successfully logged ${formData.hours} hours!`);
            setMessageType('success');
            
            await new Promise(resolve => setTimeout(resolve, 500)); 
            
            onLogSuccess();
        } catch (error) {
            setMessage(error.message); 
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="timesheet-card">
            <h3 style={{ fontSize: '1.6em', fontWeight: 'bold', color: '#333', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Calendar style={{ color: '#28a745' }} size={24}/> Log Working Hours
            </h3>
            <Alert message={message} type={messageType} />
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div className="form-group">
                    <label className="form-label">Date</label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required className="form-input" />
                </div>
                <div className="form-group">
                    <label className="form-label">Hours Worked (min 0.5)</label>
                    <input type="number" name="hours" value={formData.hours} onChange={handleChange} required min="0.5" max="24" step="0.5" className="form-input" />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="auth-button login-button" 
                    style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                >
                    <Save size={18}/> 
                    <span>{loading ? 'Saving...' : 'Log Hours'}</span>
                </button>
            </form>
        </div>
    );
};


const InternPage = () => {
    const [view, setView] = useState('log');
    const [timesheets, setTimesheets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const loadTimesheets = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchTimesheets(); 
            setTimesheets(data);
            
            
        } catch (e) {
            setError(e.message);
            setTimesheets([]);
            console.error("Intern Dashboard: Error fetching data.", e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (view === 'view') {
            loadTimesheets();
        }
    }, [view, refreshTrigger]);

    const handleLogSuccess = () => {
        setView('view'); 
        setRefreshTrigger(prev => prev + 1);
    };

    const renderContent = () => {
        if (view === 'log') {
            return <LogHoursForm onLogSuccess={handleLogSuccess} />;
        }
        
        if (loading) return <p style={{ textAlign: 'center', marginTop: '30px', color: '#666' }}>Loading your timesheets...</p>;
        if (error) return <Alert message={`Failed to load timesheets: ${error}`} type="error" />;
        
        return <TimesheetTable timesheets={timesheets} title="Your Logged Hours" />;
    };

    return (
        <div className="app-container">
            <h2 style={{ fontSize: '2em', fontWeight: 'bold', color: '#333', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Clock style={{ color: '#0056b3' }} size={30}/> Intern Dashboard
            </h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>Manage your daily work hours.</p>
            
            <div style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
                <TabButton 
                    label="Log Hours" 
                    isActive={view === 'log'} 
                    onClick={() => setView('log')} 
                />
                <TabButton 
                    label={`View Timesheets`} 
                    isActive={view === 'view'} 
                    onClick={() => setView('view')} 
                />
            </div>
            
            {renderContent()}
        </div>
    );
};

export default InternPage;
