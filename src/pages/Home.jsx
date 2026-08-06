
import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";

import VideoGrid from "../components/video/VideoGrid";
import { fetchVideos } from "../features/video/videoSlice";


function Home(){

const dispatch=useDispatch();

const {videoData,loading,error}=useSelector((state)=>state.video);

useEffect(()=>{
  dispatch(fetchVideos({page:1,limit:12}));
},[dispatch]);

if(loading){
return(
<p>
Loading videos...
</p>
);
}

if(error){
  return(
<p className="text-red-500">
{error}
</p>
);
}

if(!videoData ||videoData.docs.length===0)
{
return(
<p>
No videos available.
</p>
);
}


return(

<VideoGrid

videos={videoData.docs}

/>

);
}

export default Home