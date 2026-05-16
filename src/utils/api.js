import axios from 'axios';
import { StorageService } from './storage';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.styledrive.com/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  async (config) => {
    const token = await StorageService.getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired, clear storage and redirect to login
      await StorageService.clearAll();
      // Trigger logout action in Redux
    }
    return Promise.reject(error);
  }
);

export const ApiService = {
  // Auth
  async login(email, password) {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const { token, user } = response.data;
      await StorageService.setAuthToken(token);
      await StorageService.setUser(user);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  async signup(userData) {
    try {
      const response = await apiClient.post('/auth/signup', userData);
      const { token, user } = response.data;
      await StorageService.setAuthToken(token);
      await StorageService.setUser(user);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  // Barbers
  async getNearbyBarbers(latitude, longitude, radius = 5) {
    try {
      const response = await apiClient.get('/barbers/nearby', {
        params: { latitude, longitude, radius },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  async getBarberDetails(barberId) {
    try {
      const response = await apiClient.get(`/barbers/${barberId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  // Requests
  async createRequest(requestData) {
    try {
      const response = await apiClient.post('/requests', requestData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  async getActiveBids(requestId) {
    try {
      const response = await apiClient.get(`/requests/${requestId}/bids`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  // Trips
  async acceptBid(requestId, barberId, bidAmount) {
    try {
      const response = await apiClient.post(
        `/requests/${requestId}/accept-bid`,
        { barberId, bidAmount }
      );
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  async getActiveTrip() {
    try {
      const response = await apiClient.get('/trips/active');
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  async completeTip(tripId, rating, review) {
    try {
      const response = await apiClient.post(`/trips/${tripId}/complete`, {
        rating,
        review,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  // Profile
  async updateProfile(userData) {
    try {
      const response = await apiClient.put('/users/profile', userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  async getTripHistory(page = 1, limit = 10) {
    try {
      const response = await apiClient.get('/trips/history', {
        params: { page, limit },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },
};

export default ApiService;
