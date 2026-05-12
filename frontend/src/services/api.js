import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const getNotes = () => API.get('/notes');
export const createNote = (noteData) => API.post('/notes', noteData);
export const deleteNote = (id) => API.delete(`/notes/${id}`);
export const updateNote = (id, noteData) => API.put(`/notes/${id}`, noteData);

export default API;
