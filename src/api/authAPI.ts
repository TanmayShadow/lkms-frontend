import { LoginFormData, RegisterFormData } from '../types/auth';

export const authAPI = {
  login: async (data: LoginFormData) => {
    // Replace with your actual API call
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  register: async (data: RegisterFormData) => {
    // Replace with your actual API call
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};