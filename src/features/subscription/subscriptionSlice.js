import {createAsyncThunk, createSlice,} from "@reduxjs/toolkit";
import {getSubscribedChannelsApi,} from "../../api/subscription.api";

export const fetchSubscriptions =
  createAsyncThunk(
    "subscriptions/fetchSubscriptions",
    async (subscriberId,{ rejectWithValue }) => {
      try {
        const response =
          await getSubscribedChannelsApi(
            subscriberId
          );

        return response.data.data;
      } catch (error) {
        return rejectWithValue(
          error.response?.data?.message ||
            "Unable to load subscriptions"
        );
      }
    }
  );


const initialState = {
  channels: [],
  loading: false,
  error: null,
};


const subscriptionSlice = createSlice({
  name: "subscription",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(
        fetchSubscriptions.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchSubscriptions.fulfilled,
        (state, action) => {
          state.loading = false;

          state.channels =
            action.payload;
        }
      )

      .addCase(
        fetchSubscriptions.rejected,
        (state, action) => {
          state.loading = false;
          state.error =
            action.payload;
        }
      );
  },
});


export default subscriptionSlice.reducer;