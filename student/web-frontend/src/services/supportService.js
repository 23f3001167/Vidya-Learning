import { apiClient, API_BASE_URL } from '../lib/apiClient';

export const CONTACT_API_BASE_URL =
  (import.meta.env.VITE_CONTACT_API_BASE_URL ||
    import.meta.env.VITE_CONTACT_API_URL ||
    API_BASE_URL).replace(/\/$/, '');

export const submitComplaint = async (payload) => {
  const { data } = await apiClient.post('/api/v1/support/complaints', payload);
  return data;
};

export const trackComplaint = async (ticketRef, email) => {
  const { data } = await apiClient.get(
    `/api/v1/support/complaints/${encodeURIComponent(ticketRef)}`,
    { params: { email } }
  );
  return data;
};
