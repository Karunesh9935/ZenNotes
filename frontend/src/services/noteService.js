import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

export const getNotes = () => api.get("/notes");
export const getNoteById = (id) => api.get(`/notes/${id}`);
export const createNote = (data) => api.post("/notes", data);
export const updateNote = (id, data) => api.put(`/notes/${id}`, data);
export const deleteNote = (id) => api.delete(`/notes/${id}`);
