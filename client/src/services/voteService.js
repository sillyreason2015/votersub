import api from './api';

export const castVote = async (pollId, optionId) => {
  const res = await api.post('/api/votes', { pollId, optionId });
  return res.data;
};

export const getResults = async (pollId) => {
  const res = await api.get(`/api/votes/${pollId}`);
  return res.data;
};
