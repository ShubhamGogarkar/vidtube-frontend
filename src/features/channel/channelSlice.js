import {createAsyncThunk, createSlice,} from "@reduxjs/toolkit";
import {getUserChannelProfileApi,} from "../../api/auth.api";
import {getVideosApi,} from "../../api/video.api";
import {toggleSubscriptionApi,} from "../../api/subscription.api";


export const fetchChannel = createAsyncThunk(
  "channel/fetchChannel",
  async (username, { rejectWithValue }) => {
    try {
      const response =
        await getUserChannelProfileApi(username);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to load channel"
      );
    }
  }
);


export const fetchChannelVideos =
  createAsyncThunk(
    "channel/fetchChannelVideos",
    async (channelId, { rejectWithValue }) => {
      try {
        const response = await getVideosApi({
          userId: channelId,
          page: 1,
          limit: 20,
        });

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Unable to load channel videos"
        );
      }
    }
  );


export const toggleChannelSubscription =
  createAsyncThunk(
    "channel/toggleChannelSubscription",
    async (channelId, { rejectWithValue }) => {
      try {
        const response =
          await toggleSubscriptionApi(channelId);

        return {
          channelId,
          ...response.data.data,
        };
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Unable to update subscription"
        );
      }
    }
  );


  const initialState = {
  profile: null,
  videos: [],

  loading: false,
  videosLoading: false,

  subscriptionLoading: false,

  error: null,
};


const channelSlice = createSlice({
  name: "channel",

  initialState,

  reducers: {
    clearChannel: (state) => {
      state.profile = null;
      state.videos = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchChannel.pending, (state) => {
        state.loading = true;
        state.error = null;
      }).addCase(
        fetchChannel.fulfilled,
        (state, action) => {
          state.loading = false;
          state.profile = action.payload;
        }
      ).addCase(
        fetchChannel.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      ).addCase(
        fetchChannelVideos.pending,
        (state) => {
          state.videosLoading = true;
        }
      ).addCase(
        fetchChannelVideos.fulfilled,
        (state, action) => {
          state.videosLoading = false;

          state.videos =
            action.payload.docs || [];
        }
      ).addCase(
        fetchChannelVideos.rejected,
        (state, action) => {
          state.videosLoading = false;
          state.error = action.payload;
        }
      ).addCase(
        toggleChannelSubscription.pending,
        (state) => {
          state.subscriptionLoading = true;
        }
      ).addCase(
        toggleChannelSubscription.fulfilled,
        (state, action) => {
          state.subscriptionLoading = false;

          if (state.profile) {
            const wasSubscribed =
              state.profile.isSubscribed;

            const isSubscribed =
              action.payload.isSubscribed;

            state.profile.isSubscribed =
              isSubscribed;

            if (
              wasSubscribed !== isSubscribed
            ) {
              state.profile.subscribersCount =
                Math.max(
                  0,
                  (state.profile.subscribersCount || 0) +
                    (isSubscribed ? 1 : -1)
                );
            }
          }
        }
      ).addCase(
        toggleChannelSubscription.rejected,
        (state, action) => {
          state.subscriptionLoading = false;
          state.error = action.payload;
        }
      );
  },
});

export const {
  clearChannel,
} = channelSlice.actions;

export default channelSlice.reducer;