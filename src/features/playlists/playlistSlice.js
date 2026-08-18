import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getUserPlaylistsApi,
  createPlaylistApi,
  getPlaylistByIdApi,
  removeVideoFromPlaylistApi,
  deletePlaylistApi,
  addVideoToPlaylistApi,
} from "../../api/playlist.api";

export const addVideoToPlaylist = createAsyncThunk(
  "playlists/addVideo",
  async ({ videoId, playlistId }, { rejectWithValue }) => {
    try {
      await addVideoToPlaylistApi(videoId, playlistId);

      return {
        videoId,
        playlistId,
        added: true,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to add video to playlist",
      );
    }
  },
);

export const fetchPlaylists = createAsyncThunk(
  "playlists/fetchPlaylists",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await getUserPlaylistsApi(userId);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load playlists",
      );
    }
  },
);

export const createPlaylist = createAsyncThunk(
  "playlists/createPlaylist",
  async ({ name, description }, { rejectWithValue }) => {
    try {
      const response = await createPlaylistApi(name, description);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to create playlist",
      );
    }
  },
);

export const fetchPlaylist = createAsyncThunk(
  "playlists/fetchPlaylist",
  async (playlistId, { rejectWithValue }) => {
    try {
      const response = await getPlaylistByIdApi(playlistId);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load playlist",
      );
    }
  },
);

export const removeVideoFromPlaylist = createAsyncThunk(
  "playlists/removeVideo",
  async ({ videoId, playlistId }, { rejectWithValue }) => {
    try {
      await removeVideoFromPlaylistApi(videoId, playlistId);

      return videoId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to remove video",
      );
    }
  },
);

export const deletePlaylist = createAsyncThunk(
  "playlists/deletePlaylist",
  async (playlistId, { rejectWithValue }) => {
    try {
      await deletePlaylistApi(playlistId);

      return playlistId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to delete playlist",
      );
    }
  },
);

const getMembershipKey = (videoId, playlistId) => `${videoId}:${playlistId}`;

const initialState = {
  playlists: [],
  currentPlaylist: null,
  loading: false,
  detailLoading: false,
  submitting: false,
  error: null,
  playlistMembership: {},
};

const playlistSlice = createSlice({
  name: "playlists",

  initialState,

  reducers: {
    clearCurrentPlaylist: (state) => {
      state.currentPlaylist = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPlaylists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlaylists.fulfilled, (state, action) => {
        state.loading = false;
        state.playlists = action.payload || [];
      })
      .addCase(fetchPlaylists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createPlaylist.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(createPlaylist.fulfilled, (state, action) => {
        state.submitting = false;
        state.playlists.unshift(action.payload);
      })
      .addCase(createPlaylist.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })
      .addCase(fetchPlaylist.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(fetchPlaylist.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.currentPlaylist = action.payload;
      })
      .addCase(fetchPlaylist.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = action.payload;
      })
      .addCase(removeVideoFromPlaylist.fulfilled, (state, action) => {
        const videoId = String(action.payload);
        if (state.currentPlaylist?.video) {
          state.currentPlaylist.video = state.currentPlaylist.video.filter(
            (video) => String(video._id) !== videoId,
          );
        }
        const { videoId: originalVideoId, playlistId } = action.meta.arg;
        state.playlistMembership[
          getMembershipKey(originalVideoId, playlistId)
        ] = false;
      })
      .addCase(deletePlaylist.fulfilled, (state, action) => {
        state.playlists = state.playlists.filter(
          (playlist) => playlist._id !== action.payload,
        );

        state.currentPlaylist = null;
      })
      .addCase(addVideoToPlaylist.fulfilled, (state, action) => {
        const { videoId, playlistId } = action.payload;

        state.playlistMembership[getMembershipKey(videoId, playlistId)] = true;
      });
  },
});

export const { clearCurrentPlaylist } = playlistSlice.actions;

export default playlistSlice.reducer;
