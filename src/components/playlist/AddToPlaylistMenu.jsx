import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchPlaylists,
  addVideoToPlaylist,
  removeVideoFromPlaylist,
} from "../../features/playlists/playlistSlice";

function AddToPlaylistMenu({ videoId }) {
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const { playlists, loading } = useSelector((state) => state.playlists);

  const { playlistMembership } = useSelector((state) => state.playlists);

  useEffect(() => {
    if (open && user?._id) {
      dispatch(fetchPlaylists(user._id));
    }
  }, [open, user?._id, dispatch]);

  const handleToggle = async (playlistId, checked) => {
    if (checked) {
      await dispatch(
        addVideoToPlaylist({
          videoId,
          playlistId,
        }),
      ).unwrap();
    } else {
      await dispatch(
        removeVideoFromPlaylist({
          videoId,
          playlistId,
        }),
      ).unwrap();
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="rounded-full border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
      >
        Add to playlist
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-40 w-64 rounded-xl border border-zinc-800 bg-zinc-950 p-3 shadow-xl">
          <h3 className="mb-3 font-semibold">Save to playlist</h3>

          {loading ? (
            <p className="text-sm text-zinc-400">Loading playlists...</p>
          ) : playlists.length === 0 ? (
            <p className="text-sm text-zinc-400">
              You don't have any playlists.
            </p>
          ) : (
            <div className="space-y-2">
              {playlists.map((playlist) => (
                <label
                  key={playlist._id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-zinc-900"
                >
                  <input
                    type="checkbox"
                    checked={
                      playlistMembership[`${videoId}:${playlist._id}`] ??
                      playlist.video?.some(
                        (video) => String(video._id) === String(videoId),
                      ) ??
                      false
                    }
                    onChange={(event) =>
                      handleToggle(playlist._id, event.target.checked)
                    }
                  />

                  <span className="truncate text-sm">{playlist.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AddToPlaylistMenu;
