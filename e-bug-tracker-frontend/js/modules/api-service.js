import { API_BASE_URL } from '../utils/constants.js';
import { auth } from './auth.js';

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  const token = auth.getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  const contentType = response.headers.get('content-type') || '';
  return contentType.includes('application/json') ? response.json() : response.text();
}

export const api = {
  getBugs() {
    return request('/bugs');
  },
  createBug(payload) {
    return request('/bugs', { method: 'POST', body: JSON.stringify(payload) });
  },
  updateBug(id, payload) {
    return request(`/bugs/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  },
  deleteBug(id) {
    return request(`/bugs/${id}`, { method: 'DELETE' });
  },
};
