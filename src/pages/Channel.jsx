import { useParams } from "react-router-dom";

function Channel() {
  const { username } = useParams();

  return (
    <div>
      <h1 className="text-3xl font-bold">Channel</h1>

      <p className="mt-2 text-zinc-400">
        Username: {username}
      </p>
    </div>
  );
}

export default Channel;