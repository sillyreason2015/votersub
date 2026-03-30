import api from './api';

export const createPoll = async (data) => {
  const res = await api.post('/api/polls', data);
  return res.data;
};

export const getPolls = async () => {
  const res = await api.get('/api/polls');
  return res.data;
};

export const getPoll = async (id) => {
  const res = await api.get(`/api/polls/${id}`);
  return res.data;
};
