import { Link } from "react-router-dom";

import formatRelativeTime from "../../utils/formatRelativeTime";

function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video._id}`} className="block">
      <img
        src={video.thumbnail}
        alt={video.title}
        className="aspect-video w-full rounded-lg object-cover"
      />

      <div className="mt-3 flex gap-3">
        <img
          src={video.owner?.avatar}
          alt={video.owner?.username}
          className="h-10 w-10 rounded-full object-cover"
        />

        <div className="min-w-0">
          <h2 className="line-clamp-2 font-semibold">{video.title}</h2>

          <p className="mt-1 text-sm text-zinc-400">{video.owner?.username}</p>

          <p className="text-sm text-zinc-500">
            {video.views.toLocaleString()} views •{" "}
            {formatRelativeTime(video.createdAt)}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default VideoCard;
