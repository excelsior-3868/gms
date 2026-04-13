import apiClient from '../lib/api-client';

export const authService = {
  async signin(dto: any) {
    const response = await apiClient.post('/auth/signin', dto);
    return response.data; // Our interceptor in NestJS wraps this in { success, data }
  },

  async signup(dto: any) {
    const response = await apiClient.post('/auth/signup', dto);
    return response.data;
  },
};
