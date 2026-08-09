import {createAsyncThunk, createSlice,} from "@reduxjs/toolkit";

import {getCommentsApi, createCommentApi, updateCommentApi, deleteCommentApi, toggleCommentLikeApi,} from "../../api/comment.api";


export const fetchComments = createAsyncThunk(
  "comments/fetchComments",
  async (
    { videoId, page = 1, limit = 20 },
    { rejectWithValue }
  ) => {
    try {
      const response = await getCommentsApi(
        videoId,
        page,
        limit
      );

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to fetch comments"
      );
    }
  }
);


export const addComment = createAsyncThunk(
  "comments/addComment",
  async (
    { videoId, content },
    { rejectWithValue }
  ) => {
    try {
      const response = await createCommentApi(
        videoId,
        content
      );

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to add comment"
      );
    }
  }
);


export const editComment = createAsyncThunk(
  "comments/editComment",
  async (
    { commentId, content },
    { rejectWithValue }
  ) => {
    try {
      const response = await updateCommentApi(
        commentId,
        content
      );

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to update comment"
      );
    }
  }
);


export const removeComment = createAsyncThunk(
  "comments/removeComment",
  async (commentId, { rejectWithValue }) => {
    try {
      await deleteCommentApi(commentId);

      return commentId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to delete comment"
      );
    }
  }
);


export const toggleCommentLike = createAsyncThunk(
  "comments/toggleCommentLike",
  async (commentId, { rejectWithValue }) => {
    try {
      const response = await toggleCommentLikeApi(
        commentId
      );

      return {
        commentId,
        ...response.data.data,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to update comment like"
      );
    }
  }
);


const initialState = {
  comments: [],
  loading: false,
  submitting: false,
  error: null,
};


const commentSlice = createSlice({
  name: "comment",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        fetchComments.fulfilled,
        (state, action) => {
          state.loading = false;

          state.comments =
            action.payload.docs || [];
        }
      )

      .addCase(
        fetchComments.rejected,
        (state, action) => {
          state.loading = false;

          state.error = action.payload;
        }
      )


      .addCase(addComment.pending, (state) => {
        state.submitting = true;
      })

      .addCase(
        addComment.fulfilled,
        (state, action) => {
          state.submitting = false;

          state.comments.unshift(
            action.payload
          );
        }
      )

      .addCase(
        addComment.rejected,
        (state, action) => {
          state.submitting = false;

          state.error = action.payload;
        }
      )


      .addCase(
        editComment.fulfilled,
        (state, action) => {
          const updatedComment =
            action.payload;

          const index =
            state.comments.findIndex(
              (comment) =>
                comment._id ===
                updatedComment._id
            );

          if (index !== -1) {
            state.comments[index] =
              updatedComment;
          }
        }
      )


      .addCase(
        removeComment.fulfilled,
        (state, action) => {
          state.comments =
            state.comments.filter(
              (comment) =>
                comment._id !== action.payload
            );
        }
      )


      .addCase(
        toggleCommentLike.fulfilled,
        (state, action) => {
          const {
            commentId,
            isLiked,
          } = action.payload;

          const comment =
            state.comments.find(
              (item) =>
                item._id === commentId
            );

          if (comment) {
            comment.isLiked = isLiked;
          }
        }
      );
  },
});


export default commentSlice.reducer;