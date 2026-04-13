import apiClient from '@/lib/api-client';

export const attendanceService = {
  checkIn: async (membershipId: string) => {
    const response = await apiClient.post('/attendance/check-in', { membershipId });
    return response.data;
  },
  getToday: async () => {
    const response = await apiClient.get('/attendance/today');
    return response.data;
  },
  getHeatmap: async (memberId?: string) => {
    const url = memberId ? `/attendance/heatmap?memberId=${memberId}` : '/attendance/heatmap';
    const response = await apiClient.get(url);
    return response.data;
  },
};
