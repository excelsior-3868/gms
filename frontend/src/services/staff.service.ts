import apiClient from '@/lib/api-client';

export const staffService = {
  getAll: async () => {
    const response = await apiClient.get('/users');
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/users', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.patch(`/users/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/users/${id}`);
    return response.data;
  },
};
