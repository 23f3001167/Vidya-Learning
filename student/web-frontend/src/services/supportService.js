import { apiClient } from '../lib/apiClient';

export const supportService = {
  /** File a support ticket. Returns the created ticket (with ticket_ref). */
  async createComplaint(payload) {
    const res = await apiClient.post('/api/v1/support/complaints', payload);
    return res.data;
  },

  /** Tickets filed by the logged-in student, straight from the backend. */
  async getMyComplaints() {
    const res = await apiClient.get('/api/v1/support/my-complaints');
    return Array.isArray(res.data) ? res.data : [];
  },
};
