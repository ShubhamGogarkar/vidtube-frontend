import api from "./axios";

export const getCommentsApi = (
  videoId,
  page = 1,
  limit = 20
) => {
  return api.get(`/comments/${videoId}`, {
    params: {
      page,
      limit,
    },
  });
};

export const createCommentApi = (
  videoId,
  content
) => {
  return api.post(
    `/comments/${videoId}`,
    { content }
  );
};

export const updateCommentApi = (
  commentId,
  content
) => {
  return api.patch(
    `/comments/c/${commentId}`,
    { content }
  );
};

export const deleteCommentApi = (commentId) => {
  return api.delete(
    `/comments/c/${commentId}`
  );
};

export const toggleCommentLikeApi = (
  commentId
) => {
  return api.post(
    `/likes/toggle/c/${commentId}`
  );
};