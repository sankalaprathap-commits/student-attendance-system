import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const loginUser = (userData) => {
  return API.post("/auth/login", userData);
};

export const registerUser = (userData) => {
  return API.post("/auth/register", userData);
};