import api from "./axios";

export const getLikedVideosApi = () => {
  return api.get("/likes/videos");
};

export const toggleVideoLikeApi = (videoId) => {
  return api.post(`/likes/toggle/v/${videoId}`);
};
