import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import {
  getWatchHistoryApi,
} from "../../api/auth.api";


export const fetchHistory =
  createAsyncThunk(
    "history/fetchHistory",
    async (
      _,
      { rejectWithValue }
    ) => {
      try {
        const response =
          await getWatchHistoryApi();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Unable to load history"
        );
      }
    }
  );


const initialState = {
  videos: [],
  loading: false,
  error: null,
};


const historySlice = createSlice({
  name: "history",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(
        fetchHistory.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchHistory.fulfilled,
        (state, action) => {
          state.loading = false;

          state.videos =
            action.payload || [];
        }
      )

      .addCase(
        fetchHistory.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      );
  },
});


export default historySlice.reducer;