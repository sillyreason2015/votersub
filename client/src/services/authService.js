import api from './api';

export const fetchCurrentUser = async () => {
  try {
    const { data } = await api.get('/auth/current-user');
    return data;
  } catch {
    return null;
  }
};

export const logout = async () => {
  try {
    await api.post('/auth/logout');
    localStorage.removeItem('guestpod_token');
  } catch (err) {
    // logout error silenced
  }
};
