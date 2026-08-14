import api from "./axios";

export const getVideosApi = (params = {}) => {
  return api.get("/videos", {
    params,
  });
};

export const getVideoByIdApi = (videoId) => {
  return api.get(`/videos/${videoId}`);
};

export const togglePublishVideoApi = (videoId) => {
  return api.patch(`/videos/toggle/publish/${videoId}`);
};

export const deleteVideoApi = (videoId) => {
  return api.delete(`/videos/${videoId}`);
};

export const uploadVideoApi = (formData, onUploadProgress) => {
  return api.post("/videos", formData, {
    onUploadProgress,
  });
};

export const updateVideoApi = (videoId, formData) => {
  return api.patch(`/videos/${videoId}`, formData);
};
