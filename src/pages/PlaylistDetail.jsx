import { useEffect } from "react";
import {useDispatch, useSelector,} from "react-redux";
import {useNavigate, useParams, Link} from "react-router-dom";

import {fetchPlaylist, removeVideoFromPlaylist, deletePlaylist, clearCurrentPlaylist,} from "../features/playlists/playlistSlice";


function PlaylistDetail() {
  const { playlistId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const {currentPlaylist, detailLoading, error,} = useSelector((state) => state.playlists);


  useEffect(() => {
    dispatch(fetchPlaylist(playlistId));
    return () => {
      dispatch(
        clearCurrentPlaylist()
      );
    };
  }, [dispatch, playlistId,]);


  const playlistOwnerId =
    currentPlaylist?.owner?._id ??
    currentPlaylist?.owner;


  const isOwner =
    String(playlistOwnerId) ===
    String(user?._id);


  const handleRemoveVideo = async (videoId) => {
    const confirmed =
      window.confirm(
        "Remove this video from the playlist?"
      );

    if (!confirmed) {
      return;
    }

    await dispatch(
      removeVideoFromPlaylist({ videoId, playlistId, })
    ).unwrap();
  };
  


  const handleDeletePlaylist =
    async () => {
      const confirmed =
        window.confirm(     
          "Delete this playlist?"
        );

      if (!confirmed) {
        return;
      }

      await dispatch(
        deletePlaylist(playlistId)
      ).unwrap();

      navigate("/playlists");
    };


  if (detailLoading) {
    return (
      <div className="p-6">
        Loading playlist...
      </div>
    );
  }


  if (error) {
    return (
      <div className="p-6 text-red-400">
        {error}
      </div>
    );
  }


  if (!currentPlaylist) {
    return (
      <div className="p-6">
        Playlist not found.
      </div>
    );
  }


  return (
    <div className="p-6">

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div>

          <h1 className="text-2xl font-bold">
            {currentPlaylist.name}
          </h1>

          <p className="mt-2 text-zinc-400">
            {currentPlaylist.description}
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            {currentPlaylist.video?.length || 0} videos
          </p>

        </div>


        {isOwner && (
          <button
            type="button"
            onClick={
              handleDeletePlaylist
            }
            className="rounded-full border border-red-700 px-5 py-2 text-red-400 hover:bg-red-950"
          >
            Delete Playlist
          </button>
        )}

      </div>


      {!currentPlaylist.video ||
      currentPlaylist.video.length === 0 ? (
        <p className="text-zinc-400">
          This playlist has no videos.
        </p>
      ) : (
        <div className="space-y-4">

          {currentPlaylist.video.map(
            (video) => (
              
              <div
                key={video._id}
                className="flex gap-4 rounded-xl border border-zinc-800 p-3"
              >
                <Link to={`/watch/${video._id}`} className="group flex min-w-0 flex-1 gap-4">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-24 w-40 rounded-lg object-cover"
                />


                <div className="min-w-0 flex-1">

                  <h2 className="font-semibold">
                    {video.title}
                  </h2>

                  <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                    {video.description}
                  </p>

                </div>
                </Link>


                {isOwner && (
                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveVideo(
                        video._id
                      )
                    }
                    className="self-start text-sm text-zinc-400 hover:text-red-400"
                  >
                    Remove
                  </button>
                )}

              </div>
              
            )
          )}

        </div>
      )}

    </div>
  );
}


export default PlaylistDetail;