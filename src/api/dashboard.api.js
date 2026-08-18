import api from "./axios";

export const getDashboardStatsApi = () => {
  return api.get("/dashboards/stats");
};

export const getDashboardVideosApi = () => {
  return api.get("/dashboards/videos");
};
