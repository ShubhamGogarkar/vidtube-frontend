import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import videoReducer from "../features/video/videoSlice";
import watchReducer from "../features/watch/watchSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    watch: watchReducer,
  },
});