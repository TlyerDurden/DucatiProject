import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const getHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem('access_token')}`,
});

export const useDashboardStore = create((set) => ({
  profile: null,
  activities: [],
  progress: null,
  loading: false,
  error: null,

  fetchProfile: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/users/profile/me/`, {
        headers: getHeaders(),
      });
      set({ profile: response.data, loading: false });
    } catch (error) {
      const errorMsg = error.response?.data?.detail || error.message || 'Failed to load profile';
      set({ error: errorMsg, loading: false });
    }
  },

  fetchActivities: async () => {
    try {
      const response = await axios.get(`${API_URL}/users/activities/`, {
        headers: getHeaders(),
      });
      set({ activities: response.data });
    } catch (error) {
      set({ error: error.message });
    }
  },

  fetchProgress: async () => {
    try {
      const response = await axios.get(`${API_URL}/dashboard/progress/my_progress/`, {
        headers: getHeaders(),
      });
      set({ progress: response.data });
    } catch (error) {
      set({ error: error.message });
    }
  },

  addPoints: async (points) => {
    try {
      const response = await axios.post(
        `${API_URL}/users/profile/add_points/`,
        { points },
        { headers: getHeaders() }
      );
      set({ profile: response.data });
    } catch (error) {
      set({ error: error.message });
    }
  },
}));
