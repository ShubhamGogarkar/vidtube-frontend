import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import VideoGrid from "../components/video/VideoGrid";
import {
  fetchChannel,
  fetchChannelVideos,
  toggleChannelSubscription,
  clearChannel,
} from "../features/channel/channelSlice";
import TweetComposer from "../components/tweets/TweetComposer";
import TweetCard from "../components/tweets/TweetCard";
import {
  fetchTweets,
  createTweet,
  updateTweet,
  deleteTweet,
  toggleTweetLike,
} from "../features/tweets/tweetSlice";

function Channel() {
  const { username } = useParams();
  const dispatch = useDispatch();
  const {
    profile,
    videos,
    videosData,
    loading,
    videosLoading,
    videosLoadingMore,
    subscriptionLoading,
    error,
  } = useSelector((state) => state.channel);
  const { user } = useSelector((state) => state.auth);
  const {
    tweets,
    loading: tweetsLoading,
    submitting: tweetSubmitting,
  } = useSelector((state) => state.tweets);

  const isOwnChannel = String(user?._id) === String(profile?._id);

  const [activeTab, setActiveTab] = useState("videos");

  useEffect(() => {
    if (profile?._id) {
      dispatch(fetchTweets(profile._id));
    }
  }, [dispatch, profile?._id]);

  useEffect(() => {
    dispatch(fetchChannel(username));
    return () => {
      dispatch(clearChannel());
    };
  }, [dispatch, username]);

  useEffect(() => {
    if (profile?._id) {
      dispatch(
        fetchChannelVideos({
          channelId: profile._id,
          page: 1,
          limit: 12,
        }),
      );
    }
  }, [dispatch, profile?._id]);

  const handleLoadMoreVideos = () => {
    if (videosLoadingMore || !profile?._id || !videosData) {
      return;
    }

    const nextPage = (videosData.page || 1) + 1;

    dispatch(
      fetchChannelVideos({
        channelId: profile._id,
        page: nextPage,
        limit: 12,
      }),
    );
  };

  const hasMoreVideos =
    videosData?.hasNextPage ?? videosData?.page < videosData?.totalPages;

  const handleCreateTweet = async (content) => {
    await dispatch(createTweet(content)).unwrap();
  };

  const handleEditTweet = async (tweetId, content) => {
    await dispatch(
      updateTweet({
        tweetId,
        content,
      }),
    ).unwrap();
  };

  const handleDeleteTweet = async (tweetId) => {
    const confirmed = window.confirm("Delete this post?");

    if (!confirmed) {
      return;
    }

    await dispatch(deleteTweet(tweetId)).unwrap();
  };

  const handleLikeTweet = (tweetId) => {
    dispatch(toggleTweetLike(tweetId));
  };

  const handleSubscribe = () => {
    if (!profile?._id) {
      return;
    }

    dispatch(toggleChannelSubscription(profile._id));
  };

  if (loading) {
    return <div className="p-6">Loading channel...</div>;
  }

  if (error && !profile) {
    return <div className="p-6 text-red-400">{error}</div>;
  }

  if (!profile) {
    return <div className="p-6">Channel not found.</div>;
  }

  return (
    <div className="pb-10">
      <div className="h-40 w-full overflow-hidden bg-zinc-800 sm:h-56">
        {profile.coverImage ? (
          <img
            src={profile.coverImage}
            alt={`${profile.username} cover`}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>

      <div className="px-4 sm:px-6">
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
          <img
            src={profile.avatar}
            alt={profile.username}
            className="h-24 w-24 rounded-full object-cover"
          />

          <div className="flex-1">
            <h1 className="text-2xl font-bold">{profile.fullName}</h1>

            <p className="mt-1 text-zinc-400">@{profile.username}</p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-400">
              <span>{profile.subscribersCount || 0} subscribers</span>

              <span>
                {profile.channelsSubscribedToCount || 0} subscriptions
              </span>
            </div>
          </div>

          {!isOwnChannel && (
            <button
              type="button"
              onClick={handleSubscribe}
              disabled={subscriptionLoading}
              className={
                profile.isSubscribed
                  ? "rounded-full bg-zinc-800 px-5 py-2 font-medium disabled:opacity-50"
                  : "rounded-full bg-white px-5 py-2 font-medium text-black disabled:opacity-50"
              }
            >
              {subscriptionLoading
                ? "Loading..."
                : profile.isSubscribed
                  ? "Subscribed"
                  : "Subscribe"}
            </button>
          )}
        </div>

        <div className="border-b border-zinc-800">
          <div className="flex gap-8">
            <button
              type="button"
              onClick={() => setActiveTab("videos")}
              className={
                activeTab === "videos"
                  ? "border-b-2 border-white px-2 py-4 font-medium"
                  : "px-2 py-4 text-zinc-400"
              }
            >
              Videos
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("posts")}
              className={
                activeTab === "posts"
                  ? "border-b-2 border-white px-2 py-4 font-medium"
                  : "px-2 py-4 text-zinc-400"
              }
            >
              Posts
            </button>
          </div>
        </div>

        {activeTab === "videos" && (
          <div className="pt-6">
            {videosLoading ? (
              <p className="text-zinc-400">Loading videos...</p>
            ) : videos.length === 0 ? (
              <p className="text-zinc-400">This channel has no videos yet.</p>
            ) : (
              <>
                <VideoGrid videos={videos} />
                {hasMoreVideos && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={handleLoadMoreVideos}
                      disabled={videosLoadingMore}
                      className="rounded-full bg-zinc-800 px-6 py-3 font-medium hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {videosLoadingMore ? "Loading..." : "Load more"}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeTab === "posts" && (
          <div className="max-w-2xl pt-6">
            {isOwnChannel && (
              <TweetComposer
                onSubmit={handleCreateTweet}
                submitting={tweetSubmitting}
              />
            )}

            {tweetsLoading ? (
              <p className="text-zinc-400">Loading posts...</p>
            ) : tweets.length === 0 ? (
              <p className="text-zinc-400">No posts yet.</p>
            ) : (
              tweets.map((tweet) => (
                <TweetCard
                  key={tweet._id}
                  tweet={tweet}
                  currentUserId={user?._id}
                  channelAvatar={profile.avatar}
                  onEdit={handleEditTweet}
                  onDelete={handleDeleteTweet}
                  onLike={handleLikeTweet}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Channel;
