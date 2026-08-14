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

export const updateAccountApi = (fullName, email) => {
  return api.patch("/users/update-account", {
    fullName,
    email,
  });
};

export const changePasswordApi = (oldPassword, newPassword) => {
  return api.post("/users/change-password", {
    oldPassword,
    newPassword,
  });
};

export const updateAvatarApi = (file) => {
  const formData = new FormData();

  formData.append("avatar", file);

  return api.patch("/users/avatar", formData);
};

export const updateCoverImageApi = (file) => {
  const formData = new FormData();

  formData.append("coverImage", file);

  return api.patch("/users/cover-image", formData);
};
