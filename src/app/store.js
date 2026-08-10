import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import videoReducer from "../features/video/videoSlice";
import watchReducer from "../features/watch/watchSlice";
import commentReducer from "../features/comment/commentSlice";
import channelReducer from "../features/channel/channelSlice";
import subscriptionReducer from "../features/subscription/subscriptionSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    watch: watchReducer,
    comment: commentReducer,
    channel: channelReducer,
    subscription: subscriptionReducer,
  },
});