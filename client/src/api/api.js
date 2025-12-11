import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const bookAPI = {
  getAll: () => axios.get(`${API_BASE_URL}/books`),
  getById: (id) => axios.get(`${API_BASE_URL}/books/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/books`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/books/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/books/${id}`)
};

export const memberAPI = {
  getAll: () => axios.get(`${API_BASE_URL}/members`),
  getById: (id) => axios.get(`${API_BASE_URL}/members/${id}`),
  register: (data) => axios.post(`${API_BASE_URL}/members/register`, data),
  login: (data) => axios.post(`${API_BASE_URL}/members/login`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/members/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/members/${id}`)
};

export const borrowingAPI = {
  borrowBook: (data) => axios.post(`${API_BASE_URL}/borrowing/borrow`, data),
  returnBook: (data) => axios.post(`${API_BASE_URL}/borrowing/return`, data),
  getHistory: (memberId) => axios.get(`${API_BASE_URL}/borrowing/history/${memberId}`),
  getActive: (memberId) => axios.get(`${API_BASE_URL}/borrowing/active/${memberId}`)
};
