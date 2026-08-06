import { createAsyncThunk, createSlice,} from "@reduxjs/toolkit";

import { getVideosApi } from "../../api/video.api";

const initialState = {
  videoData: null,
  loading: false,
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
        error.response?.data?.message ||
          "Unable to fetch videos."
      );
    }
  }
);

const videoSlice = createSlice({
  name: "video",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
.addCase(fetchVideos.pending, (state) => {
    state.loading = true;
    state.error = null;
}).addCase(fetchVideos.fulfilled, (state, action) => {
    state.loading = false;

    state.videoData = action.payload;
}).addCase(fetchVideos.rejected, (state, action) => {

    state.loading = false;
    state.videoData = null;
    state.error = action.payload;
});

  },
});

export default videoSlice.reducer;