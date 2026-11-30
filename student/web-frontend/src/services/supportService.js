import { apiClient, API_BASE_URL } from '../lib/apiClient';

export const CONTACT_API_BASE_URL =
  (import.meta.env.VITE_CONTACT_API_BASE_URL ||
    import.meta.env.VITE_CONTACT_API_URL ||
    API_BASE_URL).replace(/\/$/, '');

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

  /** Track complaint by ticket reference. */
  async trackComplaint(ticketRef, email) {
    const res = await apiClient.get(
      `/api/v1/support/complaints/${encodeURIComponent(ticketRef)}`,
      { params: { email } }
    );
    return res.data;
  },
};

export const submitComplaint = (payload) => supportService.createComplaint(payload);
export const trackComplaint = (ticketRef, email) => supportService.trackComplaint(ticketRef, email);
export const createComplaint = (payload) => supportService.createComplaint(payload);
export const getMyComplaints = () => supportService.getMyComplaints();
