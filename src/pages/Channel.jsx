import { useEffect } from "react";
import {useDispatch, useSelector,} from "react-redux";
import {useParams,} from "react-router-dom";
import VideoGrid from "../components/video/VideoGrid";
import {fetchChannel, fetchChannelVideos, toggleChannelSubscription, clearChannel,} from "../features/channel/channelSlice";


function Channel() {
  const { username } = useParams();
  const dispatch = useDispatch();
  const {profile, videos, loading, videosLoading, subscriptionLoading, error,} = useSelector((state) => state.channel);
  const { user } = useSelector(  (state) => state.auth);

  const isOwnChannel = String(user?._id) === String(profile?._id);

  useEffect(() => {
    dispatch(fetchChannel(username));
    return () => {
      dispatch(clearChannel());
    };
  }, [dispatch, username]);


  useEffect(() => {
    if (profile?._id) {
      dispatch(
        fetchChannelVideos(profile._id)
      );
    }
  }, [dispatch, profile?._id]);


  const handleSubscribe = () => {
    if (!profile?._id) {
      return;
    }

    dispatch(
      toggleChannelSubscription(
        profile._id
      )
    );
  };


  if (loading) {
    return (
      <div className="p-6">
        Loading channel...
      </div>
    );
  }


  if (error && !profile) {
    return (
      <div className="p-6 text-red-400">
        {error}
      </div>
    );
  }


  if (!profile) {
    return (
      <div className="p-6">
        Channel not found.
      </div>
    );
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

            <h1 className="text-2xl font-bold">
              {profile.fullName}
            </h1>

            <p className="mt-1 text-zinc-400">
              @{profile.username}
            </p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-400">
              <span>
                {profile.subscribersCount || 0} subscribers
              </span>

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


        <div className="border-t border-zinc-800 pt-6">

          <h2 className="mb-5 text-xl font-bold">
            Videos
          </h2>


          {videosLoading ? (
            <p className="text-zinc-400">
              Loading videos...
            </p>
          ) : videos.length === 0 ? (
            <p className="text-zinc-400">
              This channel has no videos yet.
            </p>
          ) : (
            <VideoGrid
              videos={videos}
            />
          )}

        </div>

      </div>

    </div>
  );
}

export default Channel;