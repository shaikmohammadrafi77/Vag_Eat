import { STORAGE_KEYS } from '../utils/constants.js';

export const auth = {
  login(token, user) {
    localStorage.setItem(STORAGE_KEYS.token, token);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.user);
  },
  getToken() {
    return localStorage.getItem(STORAGE_KEYS.token);
  },
  getUser() {
    const raw = localStorage.getItem(STORAGE_KEYS.user);
    return raw ? JSON.parse(raw) : null;
  },
  isAuthenticated() {
    return Boolean(this.getToken());
  },
};
