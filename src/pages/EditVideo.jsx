import { useParams } from "react-router-dom";

function EditVideo() {
  const { videoId } = useParams();

  return (
    <div>
      <h1 className="text-3xl font-bold">Edit Video</h1>

      <p className="mt-2 text-zinc-400">
        Video ID: {videoId}
      </p>
    </div>
  );
}

export default EditVideo;