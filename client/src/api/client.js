import axios from "axios";

const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((c) => {
  const t = localStorage.getItem("token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

api.interceptors.response.use((r) => r, (err) => {
  if (err.response?.status === 401) {
    localStorage.removeItem("token");
    if (window.location.pathname !== "/login") window.location.href = "/login";
  }
  return Promise.reject(err);
});

export const registerUser = (d) => api.post("/auth/register", d);
export const loginUser = (d) => api.post("/auth/login", d);
export const getMe = () => api.get("/auth/me");

export const getNotes = (params) => api.get("/notes", { params });
export const createNote = (d) => api.post("/notes", d);
export const updateNote = (id, d) => api.put(`/notes/${id}`, d);
export const deleteNote = (id) => api.delete(`/notes/${id}`);

export const getTags = () => api.get("/tags");
export const deleteTag = (id) => api.delete(`/tags/${id}`);

export default api;
