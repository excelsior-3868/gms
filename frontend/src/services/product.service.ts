import apiClient from '@/lib/api-client';

export const productService = {
  getAll: async (branchId?: string, lowStock?: boolean) => {
    let url = '/products';
    const params = new URLSearchParams();
    if (branchId) params.append('branchId', branchId);
    if (lowStock) params.append('lowStock', 'true');
    if (params.toString()) url += `?${params.toString()}`;
    
    const response = await apiClient.get(url);
    return response.data;
  },
  getAlerts: async () => {
    const response = await apiClient.get('/products/alerts');
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/products', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.patch(`/products/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/products/${id}`);
    return response.data;
  },
};
