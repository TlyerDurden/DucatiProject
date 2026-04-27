import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('access_token') || null,
  user: null,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/token/`, {
        username: email,
        password,
      });
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
      set({ token: response.data.access, loading: false });
      return true;
    } catch (error) {
      set({ error: error.response?.data?.detail || 'Login failed', loading: false });
      return false;
    }
  },

  signup: async (email, password, fullName) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/users/signup/register/`, {
        email,
        password,
        full_name: fullName,
      });
      set({ loading: false });
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.email?.[0] || 
                       error.response?.data?.password?.[0] ||
                       error.response?.data?.full_name?.[0] ||
                       error.response?.data?.detail ||
                       'Signup failed';
      set({ error: errorMsg, loading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    set({ token: null, user: null });
  },
}));
