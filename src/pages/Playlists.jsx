import { useEffect, useState } from "react";
import {useDispatch, useSelector,} from "react-redux";

import PlaylistCard from "../components/playlist/PlaylistCard";
import PlaylistModal from "../components/playlist/PlaylistModal";
import {fetchPlaylists, createPlaylist,} from "../features/playlists/playlistSlice";


function Playlists() {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const {playlists, loading, submitting, error,} = useSelector((state) => state.playlists);


  useEffect(() => {
    if (user?._id) {
      dispatch(
        fetchPlaylists(user._id)
      );
    }
  }, [dispatch, user?._id]);


  const handleCreatePlaylist = async ({
    name,
    description,
  }) => {
    await dispatch(
      createPlaylist({
        name,
        description,
      })
    ).unwrap();

    setShowModal(false);
  };


  if (loading) {
    return (
      <div className="p-6">
        Loading playlists...
      </div>
    );
  }


  return (
    <div className="p-6">

      <div className="mb-6 flex items-center justify-between">

        <h1 className="text-2xl font-bold">
          Playlists
        </h1>

        <button
          type="button"
          onClick={() =>
            setShowModal(true)
          }
          className="rounded-full bg-white px-5 py-2 font-medium text-black"
        >
          Create Playlist
        </button>

      </div>


      {error && (
        <p className="mb-5 text-red-400">
          {error}
        </p>
      )}


      {playlists.length === 0 ? (
        <p className="text-zinc-400">
          You haven't created any playlists yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {playlists.map(
            (playlist) => (
              <PlaylistCard
                key={playlist._id}
                playlist={playlist}
              />
            )
          )}

        </div>
      )}


      {showModal && (
        <PlaylistModal
          onClose={() =>
            setShowModal(false)
          }
          onSubmit={
            handleCreatePlaylist
          }
          submitting={submitting}
        />
      )}

    </div>
  );
}


export default Playlists;