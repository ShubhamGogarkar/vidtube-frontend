import { useParams } from "react-router-dom";

function PlaylistDetail() {
  const { playlistId } = useParams();

  return (
    <div>
      <h1 className="text-3xl font-bold">Playlist</h1>

      <p className="mt-2 text-zinc-400">
        Playlist ID: {playlistId}
      </p>
    </div>
  );
}

export default PlaylistDetail;