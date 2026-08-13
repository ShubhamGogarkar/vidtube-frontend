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
  return api.patch(
    `/videos/toggle/publish/${videoId}`
  );
};

export const deleteVideoApi = (videoId) => {
  return api.delete(`/videos/${videoId}`);
};