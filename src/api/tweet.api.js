import api from "./axios";


export const createTweetApi = (
  content
) => {
  return api.post("/tweets", {
    content,
  });
};


export const getUserTweetsApi = (
  userId
) => {
  return api.get(
    `/tweets/user/${userId}`
  );
};


export const updateTweetApi = (
  tweetId,
  content
) => {
  return api.patch(
    `/tweets/${tweetId}`,
    { content }
  );
};


export const deleteTweetApi = (
  tweetId
) => {
  return api.delete(
    `/tweets/${tweetId}`
  );
};


export const toggleTweetLikeApi = (
  tweetId
) => {
  return api.post(
    `/likes/toggle/t/${tweetId}`
  );
};