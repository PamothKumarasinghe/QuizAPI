import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

//  api client
export const startQuiz = () => axios.get(`${API_BASE_URL}/quiz/start`);
export const submitQuiz = (submission) => axios.post(`${API_BASE_URL}/quiz/submit`, submission);
export const getHistory = () => axios.get(`${API_BASE_URL}/quiz/history`);
export const addQuestion = (question) => axios.post(`${API_BASE_URL}/admin/questions`, question);