import "dotenv/config"
import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL ,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const api = {
  login: async (credentials) => {
    await apiClient.post("/auth/login", credentials);
  },

  signup: async (credentials) => {
    await apiClient.post("/auth/signup", credentials);
  },

  logout: async () => {
    await apiClient.post("/auth/logout");
  },

  getInfo: async () => {
    const {data} = await apiClient.get("/auth/me");
    return  data
  },

  getAllNotes: async () => {
    const {data} = await apiClient.get("/notes");
    return data;
  },

  createNote: async (note) => {
    const {data} = await apiClient.post("/notes", note);
    return data;
  },

  updateNote: async (id, note) => {
    const {data} = await apiClient.patch(`/notes/${id}`, note);
    return data;
  },

  deleteNote: async (id) => {
    const {data} = await apiClient.delete(`/notes/${id}`);
    return data;
  },

  deleteAllNotes: async () => {
    const {data} = await apiClient.delete("/notes");
    return data;
  },
};
