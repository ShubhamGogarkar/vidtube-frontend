import api from "./axios";

export const getVideosApi = (params = {}) => {
  return api.get("/videos", {
    params,
  });
};

export const getVideoByIdApi = (videoId) => {
  return api.get(`/videos/${videoId}`);
};