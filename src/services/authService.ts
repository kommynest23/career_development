import apiClient from '../network/connection';

export const authService = {
  async login(credentials: { email: string; password: string }) {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data.token;
  }
};