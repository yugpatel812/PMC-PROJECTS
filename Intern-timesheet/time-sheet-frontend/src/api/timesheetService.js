import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';
const AUTH_STORAGE_KEY = 'pmc_timesheet_auth';

// Utility to get auth headers from local storage (stateless auth)
const getAuthHeaders = () => {
    try {
        const storedUser = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY));
        if (storedUser && storedUser.id && storedUser.role) {
            return {
                'X-User-Id': storedUser.id,
                'X-User-Role': storedUser.role,
            };
        }
    } catch (e) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    return {};
};

// Custom Axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

// Interceptor to update headers before EVERY request
api.interceptors.request.use(config => {
    config.headers = {
        ...config.headers,
        ...getAuthHeaders(),
    };
    return config;
}, error => {
    return Promise.reject(error);
});


// Centralized Error Handling Function (Returns the exact backend error message)
export const formatApiError = (error) => {
    if (error.response && error.response.data && error.response.data.message) {
        return error.response.data.message;
    }
    
    if (error.code === 'ERR_NETWORK') {
        return 'Could not connect to the backend server. Please ensure the backend is running on port 3000.';
    }
    
    return 'An unexpected error occurred during the API request.';
};


// --- API Endpoints ---

// Auth
export const loginUser = async (email, password) => {
    try {
        const response = await api.post('/auth/login', { email, password });
        return response.data.data;
    } catch (error) {
        throw new Error(formatApiError(error));
    }
};

export const registerUser = async (data) => {
    try {
        const response = await api.post('/auth/register', data);
        return response.data.data;
    } catch (error) {
        throw new Error(formatApiError(error));
    }
};

// Intern / Manager
export const fetchInterns = async () => {
    try {
        const response = await api.get('/interns');
        return response.data.data;
    } catch (error) {
        throw new Error(formatApiError(error));
    }
};

// Timesheet Management
export const fetchTimesheets = async (params = {}) => {
    try {
        // --- ADD DEBUGGING LOG HERE ---
        const headers = getAuthHeaders();
        console.log("FETCH HEADERS CHECK:", headers); 
        // -----------------------------

        const response = await api.get('/timesheets', { params });
        return response.data.data;
    } catch (error) {
        throw new Error(formatApiError(error));
    }
};

export const logHours = async (data) => {
    try {
        const response = await api.post('/timesheets', data);
        return response.data.data;
    } catch (error) {
        throw new Error(formatApiError(error));
    }
};
