import api from "./axios";

export const registerUserApi = (formData) => {
  return api.post("/users/register", formData);
};

export const loginUserApi = (credentials) => {
  return api.post("/users/login", credentials);
};

export const logoutUserApi = () => {
  return api.post("/users/logout");
};

export const refreshAccessTokenApi = () => {
  return api.post("/users/refresh-token");
};

export const getCurrentUserApi = () => {
  return api.get("/users/current-user");
};

export const getChannelProfileApi = (username) => {
  return api.get(`/users/c/${username}`);
};

export const getUserChannelProfileApi = (username) => {
  return api.get(`/users/c/${username}`);
};

export const getWatchHistoryApi = () => {
  return api.get("/users/history");
};