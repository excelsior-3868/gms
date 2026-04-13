import apiClient from '@/lib/api-client';

export const paymentService = {
  getLatest: async (limit = 50) => {
    const response = await apiClient.get(`/payments?limit=${limit}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/payments', data);
    return response.data;
  },
  getStats: async () => {
    const response = await apiClient.get('/payments/stats');
    return response.data;
  },
};
