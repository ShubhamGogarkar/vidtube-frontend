import api from "./axios";

export const toggleSubscriptionApi = (channelId) => {
  return api.post(`/subscriptions/u/${channelId}`);
};

export const getSubscribedChannelsApi = (subscriberId) => {
  return api.get(`/subscriptions/c/${subscriberId}`);
};
