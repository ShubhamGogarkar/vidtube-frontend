import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import {
  fetchWatchData,
  toggleLike,
  optimisticallyToggleLike,
} from "../features/watch/watchSlice";
import {
  fetchComments,
  addComment,
  editComment,
  removeComment,
  toggleCommentLike,
} from "../features/comment/commentSlice";
import { toggleSubscriptionApi } from "../api/subscription.api";
import formatRelativeTime from "../utils/formatRelativeTime";
import CommentForm from "../components/comment/CommentForm";
import CommentList from "../components/comment/CommentList";
import AddToPlaylistMenu from "../components/playlist/AddToPlaylistMenu";

function Watch() {
  const { videoId } = useParams();

  const dispatch = useDispatch();

  const { video, channel, isLiked, loading, likeLoading, error } = useSelector(
    (state) => state.watch,
  );
  const { user } = useSelector((state) => state.auth);

  const {
    comments,
    loading: commentsLoading,
    loadingMore: commentsLoadingMore,
    submitting: commentSubmitting,
    error: commentsError,
    commentData,
  } = useSelector((state) => state.comment);

  const [descriptionExpanded, setDescriptionExpanded] = useState(false);

  const [subscribeLoading, setSubscribeLoading] = useState(false);

  const [localSubscribed, setLocalSubscribed] = useState(false);

  const [localSubscriberCount, setLocalSubscriberCount] = useState(0);

  const isOwnChannel = user?._id === channel?._id;

  useEffect(() => {
    if (videoId) {
      dispatch(
        fetchComments({
          videoId,
          page: 1,
          limit: 20,
        }),
      );
    }
  }, [dispatch, videoId]);

  useEffect(() => {
    if (!videoId) {
      return;
    }
    dispatch(fetchWatchData(videoId));
  }, [dispatch, videoId]);

  useEffect(() => {
    setLocalSubscribed(channel?.isSubscribed || false);

    setLocalSubscriberCount(channel?.subscribersCount || 0);
  }, [channel]);

  const handleAddComment = async (content) => {
    await dispatch(
      addComment({
        videoId,
        content,
      }),
    ).unwrap();
  };

  const handleLoadMoreComments = () => {
    if (commentsLoadingMore || !commentData || !videoId) {
      return;
    }

    const nextPage = (commentData.page || 1) + 1;

    dispatch(
      fetchComments({
        videoId,
        page: nextPage,
        limit: 20,
      }),
    );
  };

  const hasMoreComments =
    commentData?.hasNextPage ?? commentData?.page < commentData?.totalPages;

  const handleEditComment = async (commentId, content) => {
    await dispatch(
      editComment({
        commentId,
        content,
      }),
    ).unwrap();
  };

  const handleDeleteComment = async (commentId) => {
    const confirmed = window.confirm("Delete this comment?");

    if (!confirmed) {
      return;
    }

    await dispatch(removeComment(commentId)).unwrap();
  };

  const handleToggleCommentLike = (commentId) => {
    dispatch(toggleCommentLike(commentId));
  };

  const handleLike = async () => {
    if (likeLoading) {
      return;
    }

    dispatch(optimisticallyToggleLike());

    try {
      await dispatch(toggleLike(videoId)).unwrap();
    } catch {
      dispatch(optimisticallyToggleLike());
    }
  };

  const handleSubscribe = async () => {
    if (subscribeLoading || !channel?._id || isOwnChannel) {
      return;
    }

    const previousSubscribed = localSubscribed;
    const previousSubscriberCount = localSubscriberCount;

    setLocalSubscribed(!previousSubscribed);

    setLocalSubscriberCount(
      previousSubscribed
        ? previousSubscriberCount - 1
        : previousSubscriberCount + 1,
    );

    setSubscribeLoading(true);

    try {
      const response = await toggleSubscriptionApi(channel._id);

      const newSubscribedState = response.data.data.isSubscribed;

      setLocalSubscribed(newSubscribedState);
    } catch {
      setLocalSubscribed(previousSubscribed);
      setLocalSubscriberCount(previousSubscriberCount);
    } finally {
      setSubscribeLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-10 text-center text-zinc-400">Loading video...</div>
    );
  }

  if (error) {
    return (
      <div className="py-10 text-center">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!video || !channel) {
    return (
      <div className="py-10 text-center text-zinc-400">Video not found.</div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <video
        src={video.videoFile}
        poster={video.thumbnail}
        controls
        className="aspect-video w-full rounded-xl bg-black"
      />

      <h1 className="mt-5 text-2xl font-bold">{video.title}</h1>

      <div className="mt-2 flex align-middle justify-between text-sm text-zinc-400">
        <div className="">
          {video.views.toLocaleString()} views •{" "}
          {formatRelativeTime(video.createdAt)}
        </div>
        <AddToPlaylistMenu videoId={videoId} />
      </div>
      <button
        type="button"
        onClick={handleLike}
        disabled={likeLoading}
        className="rounded-full mt-2 border flex border-zinc-700 px-5 py-2 text-xl hover:bg-zinc-800 disabled:opacity-50"
        aria-label={isLiked ? "Unlike video" : "Like video"}
      >
        {isLiked ? "♥" : "♡"}
      </button>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-800 py-4">
        <Link to={`/c/${channel.username}`} className="flex items-center gap-3">
          <img
            src={channel.avatar}
            alt={channel.username}
            className="h-12 w-12 rounded-full object-cover"
          />

          <div>
            <p className="font-semibold">{channel.fullName}</p>

            <p className="text-sm text-zinc-400">@{channel.username}</p>

            <p className="text-sm text-zinc-500">
              {localSubscriberCount.toLocaleString()} subscribers
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {!isOwnChannel && (
            <button
              type="button"
              onClick={handleSubscribe}
              disabled={subscribeLoading}
              className={`rounded-full px-5 py-2 text-sm font-medium ${
                localSubscribed
                  ? "bg-zinc-800 text-white"
                  : "bg-white text-black"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {subscribeLoading
                ? "..."
                : localSubscribed
                  ? "Subscribed"
                  : "Subscribe"}
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-zinc-900 p-4">
        <p
          className={
            descriptionExpanded
              ? "whitespace-pre-wrap"
              : "line-clamp-3 whitespace-pre-wrap"
          }
        >
          {video.description}
        </p>

        <button
          type="button"
          onClick={() => setDescriptionExpanded((previous) => !previous)}
          className="mt-3 text-sm font-semibold"
        >
          {descriptionExpanded ? "Show less" : "Show more"}
        </button>
      </div>
      <section className="mt-8">
        <h2 className="mb-5 text-xl font-bold">Comments</h2>

        {commentsError && (
          <p className="mb-4 text-sm text-red-400">{commentsError}</p>
        )}

        {user ? (
          <CommentForm
            onSubmit={handleAddComment}
            submitting={commentSubmitting}
          />
        ) : (
          <p className="mb-6 text-zinc-400">Log in to add a comment.</p>
        )}

        <CommentList
          comments={comments}
          loading={commentsLoading}
          currentUserId={user?._id}
          onEdit={handleEditComment}
          onDelete={handleDeleteComment}
          onToggleLike={handleToggleCommentLike}
        />

        {hasMoreComments && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMoreComments}
              disabled={commentsLoadingMore}
              className="rounded-full bg-zinc-800 px-6 py-3 text-sm font-medium hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {commentsLoadingMore ? "Loading..." : "Load more comments"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Watch;
