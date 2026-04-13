import apiClient from '@/lib/api-client';

export const memberService = {
  getAll: async () => {
    const response = await apiClient.get('/members');
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/members/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/members', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.patch(`/members/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/members/${id}`);
    return response.data;
  },
};
