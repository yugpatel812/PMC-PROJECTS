import React, { useState, useEffect } from 'react';
import { fetchTimesheets, fetchInterns } from '../api/timesheetService';
import TimesheetTable from '../components/TimesheetTable';
import Alert from '../components/Alert';
import FilterBar from '../components/FilterBar';
import { Briefcase, RefreshCcw } from 'lucide-react';

const ManagerPage = () => {
    const [timesheets, setTimesheets] = useState([]);
    const [interns, setInterns] = useState([]);
    const [filters, setFilters] = useState({ internId: '', date: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    // 1. Fetch Interns (Runs once on mount)
    useEffect(() => {
        const loadInterns = async () => {
            try {
                const data = await fetchInterns();
                setInterns(data);
            } catch (e) {
                // Display error but don't block the page
                console.error("Failed to load intern list:", e.message);
            }
        };
        loadInterns();
    }, []);

    // 2. Fetch Timesheets (Main data loading function)
    const loadTimesheets = async () => {
        setLoading(true);
        setError(null);
        try {
            // Filter out empty values (e.g., date: '')
            const activeFilters = Object.fromEntries(
                Object.entries(filters).filter(([_, v]) => v)
            );
            const data = await fetchTimesheets(activeFilters);
            setTimesheets(data);
        } catch (e) {
            setError(e.message);
            setTimesheets([]);
        } finally {
            setLoading(false);
            setIsInitialLoad(false);
        }
    };

    // Load initial data on mount
    useEffect(() => {
        loadTimesheets();
    }, []);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleClearFilters = () => {
        setFilters({ internId: '', date: '' });
        loadTimesheets(); // Refresh table immediately after clearing
    };

    const totalHours = timesheets.reduce((sum, t) => sum + (parseFloat(t.hours) || 0), 0).toFixed(2);

    return (
        <div className="app-container">
            <h2 style={{ fontSize: '2em', fontWeight: 'bold', color: '#333', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Briefcase style={{ color: '#dc3545' }} size={30}/> Manager Dashboard
            </h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>Review and filter timesheets for all interns.</p>

            {error && <Alert message={`Error loading data: ${error}`} type="error" />}

            <div className="timesheet-card">
                <FilterBar
                    interns={interns}
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                    onSearch={loadTimesheets}
                    loading={loading}
                />
            </div>
            
            <div style={{ marginTop: '20px', fontWeight: '600', color: '#555', padding: '10px 0' }}>
                Displaying: {timesheets.length} entries | Total Filtered Hours: <span style={{ color: '#0056b3' }}>{totalHours} hours</span>
            </div>

            {loading && !isInitialLoad && (
                <p style={{ textAlign: 'center', marginTop: '30px', color: '#666', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <RefreshCcw style={{ animation: 'spin 1s linear infinite' }} size={18}/> Loading records...
                </p>
            )}

            {!loading && <TimesheetTable timesheets={timesheets} title="" />}

            {/* Simple CSS animation keyframes for the spinner */}
            <style jsx="true">{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default ManagerPage;
