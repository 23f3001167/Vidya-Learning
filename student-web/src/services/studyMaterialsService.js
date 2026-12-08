import axios from 'axios';
import { API_BASE_URL, extractErrorMessage } from '../lib/apiClient';
import { storage } from '../lib/storage';

export const getStudentMaterials = async (classId, subjectId, params) => {
  const res = await axios.get(
    `${API_BASE_URL}/api/v1/classes/${encodeURIComponent(classId)}/subjects/${encodeURIComponent(subjectId)}/materials`,
    {
      params,
      headers: { Authorization: `Bearer ${storage.getAccessToken()}` },
    }
  );
  return res.data;
};

/** The browser PDF viewer needs a URL; a short-lived JWT is passed in the query. */
export const buildStudentViewUrl = (id, { download = false } = {}) => {
  const params = new URLSearchParams();
  const token = storage.getAccessToken();
  if (token) params.set('access_token', token);
  if (download) params.set('download', '1');
  const query = params.toString();
  return `${API_BASE_URL}/api/v1/study-materials/${encodeURIComponent(id)}/view${query ? `?${query}` : ''}`;
};

export { extractErrorMessage };
