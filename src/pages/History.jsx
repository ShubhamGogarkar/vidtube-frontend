import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import VideoGrid from "../components/video/VideoGrid";

import { fetchHistory } from "../features/history/historySlice";

function History() {
  const dispatch = useDispatch();

  const { videos, loading, error } = useSelector((state) => state.history);

  useEffect(() => {
    dispatch(fetchHistory());
  }, [dispatch]);

  if (loading) {
    return <div className="p-6">Loading history...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-400">{error}</div>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">History</h1>

      {videos.length === 0 ? (
        <p className="text-zinc-400">Your watch history is empty.</p>
      ) : (
        <VideoGrid videos={videos} />
      )}
    </div>
  );
}

export default History;
