import {Link,} from "react-router-dom";


function PlaylistCard({playlist,}) {
  const firstVideo = playlist.video?.[0];

  return (
    <Link
      to={`/playlists/${playlist._id}`}
      className="group"
    >

      <div className="aspect-video overflow-hidden rounded-xl bg-zinc-800">

        {firstVideo?.thumbnail ? (
          <img
            src={firstVideo.thumbnail}
            alt={playlist.name}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-500">
            No videos
          </div>
        )}

      </div>


      <h2 className="mt-3 truncate font-semibold">
        {playlist.name}
      </h2>

      <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
        {playlist.description}
      </p>

      <p className="mt-1 text-sm text-zinc-500">
        {playlist.totalVideos ??
          playlist.videos?.length ??
          0}{" "}
        videos
      </p>

    </Link>
  );
}


export default PlaylistCard;