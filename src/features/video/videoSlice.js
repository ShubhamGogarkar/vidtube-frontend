import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { getVideosApi } from "../../api/video.api";

const initialState = {
  videoData: null,
  loading: false,
  loadingMore: false,
  error: null,
};

export const fetchVideos = createAsyncThunk(
  "video/fetchVideos",

  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await getVideosApi(params);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to fetch videos.",
      );
    }
  },
);

const videoSlice = createSlice({
  name: "video",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchVideos.pending, (state, action) => {
        const page = action.meta.arg?.page || 1;

        if (page === 1) {
          state.loading = true;
        } else {
          state.loadingMore = true;
        }
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        const page = action.meta.arg?.page || 1;
        state.loading = false;
        state.loadingMore = false;

        if (page === 1 || !state.videoData) {
          state.videoData = action.payload;
          return;
        }

        state.videoData = {
          ...action.payload,
          docs: [
            ...(state.videoData.docs || []),
            ...(action.payload.docs || []),
          ],
        };
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        const page = action.meta.arg?.page || 1;
        state.loading = false;
        state.loadingMore = false;
        state.error = action.payload;
        if (page === 1) {
          state.videoData = null;
        }
      });
  },
});

export default videoSlice.reducer;
