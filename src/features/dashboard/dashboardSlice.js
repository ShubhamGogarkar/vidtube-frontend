import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  getDashboardStatsApi,
  getDashboardVideosApi,
} from "../../api/dashboard.api";
import { togglePublishVideoApi, deleteVideoApi } from "../../api/video.api";

export const fetchDashboardStats = createAsyncThunk(
  "dashboard/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getDashboardStatsApi();

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load dashboard stats.",
      );
    }
  },
);

export const fetchDashboardVideos = createAsyncThunk(
  "dashboard/fetchVideos",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getDashboardVideosApi();

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load your videos.",
      );
    }
  },
);

export const togglePublishVideo = createAsyncThunk(
  "dashboard/togglePublish",
  async (videoId, { rejectWithValue }) => {
    try {
      const response = await togglePublishVideoApi(videoId);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to change publish status.",
      );
    }
  },
);

export const deleteDashboardVideo = createAsyncThunk(
  "dashboard/deleteVideo",
  async (videoId, { rejectWithValue }) => {
    try {
      await deleteVideoApi(videoId);

      return videoId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to delete video.",
      );
    }
  },
);

const initialState = {
  stats: {
    totalVideos: 0,
    totalSubscribers: 0,
    totalViews: 0,
    totalLikes: 0,
  },
  videos: [],
  statsLoading: false,
  videosLoading: false,
  actionLoading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
  .addCase(
    fetchDashboardStats.pending,
    (state) => {
      state.statsLoading = true;
      state.error = null;
    }
  )

  .addCase(
    fetchDashboardStats.fulfilled,
    (state, action) => {
      state.statsLoading = false;

      state.stats =
        action.payload;
    }
  )

  .addCase(
    fetchDashboardStats.rejected,
    (state, action) => {
      state.statsLoading = false;
      state.error = action.payload;
    }
  );

  builder
  .addCase(
    fetchDashboardVideos.pending,
    (state) => {
      state.videosLoading = true;
      state.error = null;
    }
  )

  .addCase(
    fetchDashboardVideos.fulfilled,
    (state, action) => {
      state.videosLoading = false;

      state.videos =
        action.payload || [];
    }
  )

  .addCase(
    fetchDashboardVideos.rejected,
    (state, action) => {
      state.videosLoading = false;
      state.error = action.payload;
    }
  );

  builder
  .addCase(
    togglePublishVideo.pending,
    (state) => {
      state.actionLoading = true;
      state.error = null;
    }
  )

  .addCase(
    togglePublishVideo.fulfilled,
    (state, action) => {
      state.actionLoading = false;

      const updatedVideo =
        action.payload;

      const index =
        state.videos.findIndex(
          (video) =>
            video._id ===
            updatedVideo._id
        );

      if (index !== -1) {
        state.videos[index] =
          updatedVideo;
      }
    }
  )

  .addCase(
    togglePublishVideo.rejected,
    (state, action) => {
      state.actionLoading = false;
      state.error = action.payload;
    }
  );

  builder
  .addCase(
    deleteDashboardVideo.pending,
    (state) => {
      state.actionLoading = true;
      state.error = null;
    }
  )

  .addCase(
    deleteDashboardVideo.fulfilled,
    (state, action) => {
      state.actionLoading = false;

      state.videos =
        state.videos.filter(
          (video) =>
            video._id !==
            action.payload
        );
    }
  )

  .addCase(
    deleteDashboardVideo.rejected,
    (state, action) => {
      state.actionLoading = false;
      state.error = action.payload;
    }
  );
    },
});

export default dashboardSlice.reducer;