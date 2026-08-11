import {createAsyncThunk, createSlice,} from "@reduxjs/toolkit";
import {getLikedVideosApi,} from "../../api/like.api";

export const fetchLikedVideos =
  createAsyncThunk("likedVideos/fetchLikedVideos", async (_, { rejectWithValue }) => {
      try {
        const response =
          await getLikedVideosApi();

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Unable to load liked videos"
        );
      }
    }
  );


const initialState = {
  videos: [],
  loading: false,
  error: null,
};


const likedVideosSlice = createSlice({
  name: "likedVideos",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(
        fetchLikedVideos.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchLikedVideos.fulfilled,
        (state, action) => {
          state.loading = false;

          state.videos =
            action.payload.likedVideos || [];
        }
      )

      .addCase(
        fetchLikedVideos.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      );
  },
});


export default likedVideosSlice.reducer;