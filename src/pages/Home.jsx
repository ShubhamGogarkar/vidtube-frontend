import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import VideoGrid from "../components/video/VideoGrid";
import { fetchVideos } from "../features/video/videoSlice";

function Home() {
  const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);
  const { videoData, loading, loadingMore, error } = useSelector(
    (state) => state.video,
  );

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    dispatch(
      fetchVideos({
        page: 1,
        limit: 12,
      }),
    );
  }, [dispatch, isAuthenticated]);

  const handleLoadMore = () => {
    if (loadingMore || !videoData) {
      return;
    }
    const nextPage = (videoData.page || 1) + 1;
    dispatch(
      fetchVideos({
        page: nextPage,
        limit: 12,
      }),
    );
  };

  const hasMore =
    videoData?.hasNextPage ?? videoData?.page < videoData?.totalPages;

  if (!isAuthenticated) {
    return <p>Please login to view videos.</p>;
  }

  if (loading) {
    return <p>Loading videos...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!videoData || videoData.docs.length === 0) {
    return <p>No videos available.</p>;
  }

  return (
    <>
      <VideoGrid videos={videoData.docs} />

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="rounded-full bg-zinc-800 px-6 py-3 font-medium hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingMore ? "Loading..." : "Load more"}
          </button>
        </div>
      )}

      {error && (
        <p className="mt-4 text-center text-sm text-red-400">{error}</p>
      )}
    </>
  );
}

export default Home;
