import axios from 'axios';

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// AI Service API calls
export const aiService = {
  // Generate AI schedule
  generateSchedule: async (staffIds, constraints, weekStart, weekEnd) => {
    try {
      const response = await api.post('/ai/generate-schedule', {
        staffIds,
        constraints,
        weekStart,
        weekEnd
      });
      return response.data;
    } catch (error) {
      console.error('AI Schedule Generation Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to generate schedule');
    }
  },

  // Get staff recommendations
  getStaffRecommendations: async (staffIds, requirements) => {
    try {
      const response = await api.post('/ai/staff-recommendations', {
        staffIds,
        requirements
      });
      return response.data;
    } catch (error) {
      console.error('AI Recommendations Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get recommendations');
    }
  },

  // Validate OpenAI API key
  validateAPIKey: async () => {
    try {
      const response = await api.get('/ai/validate-api-key');
      return response.data;
    } catch (error) {
      console.error('API Key Validation Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to validate API key');
    }
  },

  // Get AI usage statistics
  getUsageStats: async () => {
    try {
      const response = await api.get('/ai/usage-stats');
      return response.data;
    } catch (error) {
      console.error('Usage Stats Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get usage statistics');
    }
  },

  // Optimize existing schedule
  optimizeSchedule: async (scheduleId) => {
    try {
      const response = await api.post(`/ai/optimize-schedule/${scheduleId}`);
      return response.data;
    } catch (error) {
      console.error('Schedule Optimization Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to optimize schedule');
    }
  }
};

// Staff Service API calls
export const staffService = {
  // Get all staff
  getAllStaff: async () => {
    try {
      const response = await api.get('/staff');
      return response.data;
    } catch (error) {
      console.error('Get Staff Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get staff');
    }
  },

  // Get staff by ID
  getStaffById: async (id) => {
    try {
      const response = await api.get(`/staff/${id}`);
      return response.data;
    } catch (error) {
      console.error('Get Staff by ID Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get staff member');
    }
  },

  // Create new staff
  createStaff: async (staffData) => {
    try {
      const response = await api.post('/staff', staffData);
      return response.data;
    } catch (error) {
      console.error('Create Staff Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to create staff member');
    }
  },

  // Update staff
  updateStaff: async (id, staffData) => {
    try {
      const response = await api.put(`/staff/${id}`, staffData);
      return response.data;
    } catch (error) {
      console.error('Update Staff Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update staff member');
    }
  },

  // Delete staff
  deleteStaff: async (id) => {
    try {
      const response = await api.delete(`/staff/${id}`);
      return response.data;
    } catch (error) {
      console.error('Delete Staff Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete staff member');
    }
  }
};

// Schedule Service API calls
export const scheduleService = {
  // Get all schedules
  getAllSchedules: async () => {
    try {
      const response = await api.get('/schedule');
      return response.data;
    } catch (error) {
      console.error('Get Schedules Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get schedules');
    }
  },

  // Get schedule by ID
  getScheduleById: async (id) => {
    try {
      const response = await api.get(`/schedule/${id}`);
      return response.data;
    } catch (error) {
      console.error('Get Schedule by ID Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get schedule');
    }
  },

  // Create new schedule
  createSchedule: async (scheduleData) => {
    try {
      const response = await api.post('/schedule', scheduleData);
      return response.data;
    } catch (error) {
      console.error('Create Schedule Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to create schedule');
    }
  },

  // Update schedule
  updateSchedule: async (id, scheduleData) => {
    try {
      const response = await api.put(`/schedule/${id}`, scheduleData);
      return response.data;
    } catch (error) {
      console.error('Update Schedule Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to update schedule');
    }
  },

  // Delete schedule
  deleteSchedule: async (id) => {
    try {
      const response = await api.delete(`/schedule/${id}`);
      return response.data;
    } catch (error) {
      console.error('Delete Schedule Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete schedule');
    }
  },

  // Get schedules by week
  getSchedulesByWeek: async (startDate, endDate) => {
    try {
      const response = await api.get('/schedule/week', {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Get Schedules by Week Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get schedules by week');
    }
  }
};

// Auth Service API calls
export const authService = {
  // Login
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('Login Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to login');
    }
  },

  // Register
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('Register Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to register');
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken');
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Get Current User Error:', error);
      throw new Error(error.response?.data?.message || 'Failed to get current user');
    }
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health Check Error:', error);
    throw new Error('Backend service is not available');
  }
};

export default api; 