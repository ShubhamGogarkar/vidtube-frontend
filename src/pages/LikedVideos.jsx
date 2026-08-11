import { useEffect } from "react";
import {useDispatch,useSelector,} from "react-redux"; 

import VideoGrid from "../components/video/VideoGrid";
import {fetchLikedVideos,} from "../features/likedVideos/likedVideosSlice";


function LikedVideos() {
  const dispatch = useDispatch();

  const {videos, loading, error,} = useSelector((state) => state.likedVideos);


  useEffect(() => {
    dispatch(fetchLikedVideos());
  }, [dispatch]);


  if (loading) {
    return (
      <div className="p-6">
        Loading liked videos...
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


  return (
    <div className="p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Liked Videos
      </h1>


      {videos.length === 0 ? (
        <p className="text-zinc-400">
          You haven't liked any videos yet.
        </p>
      ) : (
        <VideoGrid
          videos={videos}
        />
      )}

    </div>
  );
}


export default LikedVideos;