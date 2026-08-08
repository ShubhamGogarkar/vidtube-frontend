import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import VideoGrid from "../components/video/VideoGrid";
import { fetchVideos } from "../features/video/videoSlice";

function Search() {
  const dispatch = useDispatch();

  const [searchParams] = useSearchParams();

  const query = searchParams.get("q")?.trim() || "";

  const {
    videoData,
    loading,
    error,
  } = useSelector((state) => state.video);

  useEffect(() => {
  dispatch(
    fetchVideos({
      page: 1,
      limit: 12,
      query,
    })
  );
  }, [dispatch, query]);


  if (!query) {
  return (
    <div>
      <h1 className="text-2xl font-bold">
        Search
      </h1>

      <p className="mt-2 text-zinc-400">
        Enter something to search for videos.
      </p>
    </div>
  );
  }

  if (loading) {
  return (
    <div>
      <h1 className="text-2xl font-bold">
        Search results
      </h1>

      <p className="mt-6 text-zinc-400">
        Searching...
      </p>
    </div>
  );
  }

  if (error) {
  return (
    <div>
      <h1 className="text-2xl font-bold">
        Search results
      </h1>

      <p className="mt-6 text-red-400">
        {error}
      </p>
    </div>
  );
  }

  if (!videoData || videoData.docs.length === 0) {
  return (
    <div>
      <h1 className="text-2xl font-bold">
        Search results
      </h1>

      <p className="mt-6 text-zinc-400">
        No videos found for "{query}".
      </p>
    </div>
  );
  }






  return (
  <div>
    <div className="mb-6">
      <h1 className="text-2xl font-bold">
        Search results
      </h1>

      <p className="mt-1 text-zinc-400">
        Results for "{query}"
      </p>
    </div>

    <VideoGrid videos={videoData.docs} />
  </div>
);
}

export default Search;