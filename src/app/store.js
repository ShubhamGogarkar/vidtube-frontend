import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import videoReducer from "../features/video/videoSlice";
import watchReducer from "../features/watch/watchSlice";
import commentReducer from "../features/comment/commentSlice";
import channelReducer from "../features/channel/channelSlice";
import subscriptionReducer from "../features/subscription/subscriptionSlice";
import likedVideosReducer from "../features/likedVideos/likedVideosSlice";
import playlistReducer from "../features/playlists/playlistSlice";
import tweetReducer from "../features/tweets/tweetSlice";
import historyReducer from "../features/history/historySlice";
import dashboardReducer from "../features/dashboard/dashboardSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    watch: watchReducer,
    comment: commentReducer,
    channel: channelReducer,
    subscription: subscriptionReducer,
    likedVideos: likedVideosReducer,
    playlists: playlistReducer,
    tweets: tweetReducer,
    history: historyReducer,
    dashboard: dashboardReducer,
  },
});
