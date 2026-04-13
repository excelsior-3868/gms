import apiClient from '../lib/api-client';

export const dashboardService = {
  async getOverview() {
    // This connects to the backend summary endpoints we created
    const [payments, attendance] = await Promise.all([
      apiClient.get('/payments/summary'),
      apiClient.get('/attendance/today')
    ]);

    return {
      revenue: payments.data.data.totalRevenue,
      recentPayments: payments.data.data.recentPayments,
      todayAttendance: attendance.data.data
    };
  }
};
