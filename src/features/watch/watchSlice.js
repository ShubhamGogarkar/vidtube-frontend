import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getVideoByIdApi } from "../../api/video.api";
import { getChannelProfileApi } from "../../api/auth.api";
import { getLikedVideosApi, toggleVideoLikeApi } from "../../api/like.api";
import { toggleSubscriptionApi } from "../../api/subscription.api";

const initialState = {
  video: null,
  channel: null,
  isLiked: false,
  loading: false,
  likeLoading: false,
  error: null,
};

export const fetchWatchData = createAsyncThunk(
  "watch/fetchWatchData",

  async (videoId, { rejectWithValue }) => {
    try {
      const videoResponse = await getVideoByIdApi(videoId);

      const video = videoResponse.data.data;

      const channelResponse = await getChannelProfileApi(video.owner.username);

      const channel = channelResponse.data.data;

      const likesResponse = await getLikedVideosApi();

      const likedVideos = likesResponse.data.data.likedVideos || [];

      const isLiked = likedVideos.some(
      (likedVideo) =>
      String(likedVideo.video?._id) === String(videoId)
      );

      return {
        video,
        channel,
        isLiked,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load this video.",
      );
    }
  },
);

export const toggleLike = createAsyncThunk(
  "watch/toggleLike",

  async (videoId, { rejectWithValue }) => {
    try {
      const response = await toggleVideoLikeApi(videoId);

      return response.data.data.isLiked;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to update like.",
      );
    }
  },
);

const watchSlice = createSlice({
  name: "watch",

  initialState,

  reducers: {
    clearWatchError: (state) => {
      state.error = null;
    },
     optimisticallyToggleLike: (state) => {
    state.isLiked = !state.isLiked;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchWatchData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchWatchData.fulfilled, (state, action) => {
        state.loading = false;

        state.video = action.payload.video;

        state.channel = action.payload.channel;

        state.isLiked = action.payload.isLiked;
      })

      .addCase(fetchWatchData.rejected, (state, action) => {
        state.loading = false;
        state.video = null;
        state.channel = null;
        state.isLiked = false;
        state.error = action.payload;
      })
      .addCase(toggleLike.pending, (state) => {
        state.likeLoading = true;
        state.error = null;
      })

      .addCase(toggleLike.fulfilled, (state, action) => {
        state.likeLoading = false;
        state.isLiked = action.payload;
      })

      .addCase(toggleLike.rejected, (state, action) => {
        state.likeLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearWatchError,  optimisticallyToggleLike, } = watchSlice.actions;

export default watchSlice.reducer;
