import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  createTweetApi,
  getUserTweetsApi,
  updateTweetApi,
  deleteTweetApi,
  toggleTweetLikeApi,
} from "../../api/tweet.api";

export const fetchTweets = createAsyncThunk(
  "tweets/fetchTweets",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await getUserTweetsApi(userId);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load posts",
      );
    }
  },
);

export const createTweet = createAsyncThunk(
  "tweets/createTweet",
  async (content, { rejectWithValue }) => {
    try {
      const response = await createTweetApi(content);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to create post",
      );
    }
  },
);

export const updateTweet = createAsyncThunk(
  "tweets/updateTweet",
  async ({ tweetId, content }, { rejectWithValue }) => {
    try {
      const response = await updateTweetApi(tweetId, content);

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to update post",
      );
    }
  },
);

export const deleteTweet = createAsyncThunk(
  "tweets/deleteTweet",
  async (tweetId, { rejectWithValue }) => {
    try {
      await deleteTweetApi(tweetId);

      return tweetId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to delete post",
      );
    }
  },
);

export const toggleTweetLike = createAsyncThunk(
  "tweets/toggleTweetLike",
  async (tweetId, { rejectWithValue }) => {
    try {
      const response = await toggleTweetLikeApi(tweetId);

      return {
        tweetId,
        ...response.data.data,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to like post",
      );
    }
  },
);

const initialState = {
  tweets: [],
  loading: false,
  submitting: false,
  error: null,
};

const tweetSlice = createSlice({
  name: "tweets",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchTweets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTweets.fulfilled, (state, action) => {
        state.loading = false;

        state.tweets = action.payload || [];
      })
      .addCase(fetchTweets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTweet.pending, (state) => {
        state.submitting = true;
      })
      .addCase(createTweet.fulfilled, (state, action) => {
        state.submitting = false;
        state.tweets.unshift(action.payload);
      })
      .addCase(createTweet.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })
      .addCase(updateTweet.fulfilled, (state, action) => {
        const index = state.tweets.findIndex(
          (tweet) => tweet._id === action.payload._id,
        );
        if (index !== -1) {
          state.tweets[index] = action.payload;
        }
      })
      .addCase(deleteTweet.fulfilled, (state, action) => {
        state.tweets = state.tweets.filter(
          (tweet) => tweet._id !== action.payload,
        );
      })
      .addCase(toggleTweetLike.fulfilled, (state, action) => {
        const tweet = state.tweets.find(
          (item) => item._id === action.payload.tweetId,
        );
        if (tweet) {
          tweet.isLiked = action.payload.isLiked;
        }
      });
  },
});

export default tweetSlice.reducer;
