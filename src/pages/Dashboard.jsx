import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  fetchDashboardStats,
  fetchDashboardVideos,
  togglePublishVideo,
  deleteDashboardVideo,
} from "../features/dashboard/dashboardSlice";

function Dashboard() {
  const dispatch = useDispatch();

  const { stats, videos, statsLoading, videosLoading, actionLoading, error } =
    useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchDashboardVideos());
  }, [dispatch]);

  const handleTogglePublish = async (videoId) => {
    await dispatch(togglePublishVideo(videoId)).unwrap();

    dispatch(fetchDashboardVideos());
    dispatch(fetchDashboardStats());
  };

  const handleDelete = async (videoId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this video?",
    );

    if (!confirmed) {
      return;
    }

    await dispatch(deleteDashboardVideo(videoId)).unwrap();

    dispatch(fetchDashboardStats());
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Creator Dashboard</h1>

        <p className="mt-2 text-zinc-400">
          Manage your videos and track your channel.
        </p>
      </div>

      {error && <p className="mb-6 text-red-400">{error}</p>}

      {/* Stats */}

      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Videos"
          value={stats.totalVideos}
          loading={statsLoading}
        />

        <StatCard
          title="Subscribers"
          value={stats.totalSubscribers}
          loading={statsLoading}
        />

        <StatCard
          title="Views"
          value={stats.totalViews}
          loading={statsLoading}
        />

        <StatCard
          title="Likes"
          value={stats.totalLikes}
          loading={statsLoading}
        />
      </div>

      {/* Videos */}

      <div>
        <h2 className="mb-4 text-xl font-semibold">Your Videos</h2>

        {videosLoading ? (
          <p className="text-zinc-400">Loading videos...</p>
        ) : videos.length === 0 ? (
          <p className="text-zinc-400">You haven't uploaded any videos yet.</p>
        ) : (
          <div className="space-y-3">
            {videos.map((video) => (
              <div
                key={video._id}
                className="flex flex-col gap-4 rounded-xl border border-zinc-800 p-4 sm:flex-row"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-24 w-full rounded-lg object-cover sm:w-40"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{video.title}</h3>

                  <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                    {video.description}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={
                        video.isPublished
                          ? "rounded-full bg-green-950 px-3 py-1 text-xs text-green-400"
                          : "rounded-full bg-yellow-950 px-3 py-1 text-xs text-yellow-400"
                      }
                    >
                      {video.isPublished ? "Published" : "Unpublished"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:self-start">
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleTogglePublish(video._id)}
                    className="rounded-full border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800 disabled:opacity-50"
                  >
                    {video.isPublished ? "Unpublish" : "Publish"}
                  </button>

                  <Link
                    to={`/edit-video/${video._id}`}
                    className="rounded-full border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleDelete(video._id)}
                    className="rounded-full border border-red-800 px-4 py-2 text-sm text-red-400 hover:bg-red-950 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, loading }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <p className="text-sm text-zinc-400">{title}</p>

      <p className="mt-2 text-3xl font-bold">{loading ? "..." : value}</p>
    </div>
  );
}

export default Dashboard;
