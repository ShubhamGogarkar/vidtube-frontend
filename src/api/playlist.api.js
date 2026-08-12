import api from "./axios";


export const getUserPlaylistsApi = (
  userId
) => {
  return api.get(
    `/playlists/user/${userId}`
  );
};


export const createPlaylistApi = (
  name,
  description
) => {
  return api.post("/playlists", {
    name,
    description,
  });
};


export const getPlaylistByIdApi = (
  playlistId
) => {
  return api.get(
    `/playlists/${playlistId}`
  );
};


export const removeVideoFromPlaylistApi = (
  videoId,
  playlistId
) => {
  return api.patch(
    `/playlists/remove/${videoId}/${playlistId}`
  );
};


export const deletePlaylistApi = (
  playlistId
) => {
  return api.delete(
    `/playlists/${playlistId}`
  );
};

export const addVideoToPlaylistApi = (
  videoId,
  playlistId
) => {
  return api.patch(
    `/playlists/add/${videoId}/${playlistId}`
  );
};