import { useParams } from "react-router-dom";

function Watch() {
  const { videoId } = useParams();

  return (
    <div>
      <h1 className="text-3xl font-bold">Watch</h1>

      <p className="mt-2 text-zinc-400">
        Video ID: {videoId}
      </p>
    </div>
  );
}

export default Watch;