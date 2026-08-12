import { useState } from "react";

function TweetComposer({ onSubmit, submitting }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmed = content.trim();

    if (!trimmed) {
      return;
    }

    await onSubmit(trimmed);

    setContent("");
  };

  return (
    <form className="mb-6" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="What's on your mind?"
        rows="4"
        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 p-4 outline-none focus:border-zinc-500"
      />

      <button
        type="submit"
        disabled={submitting || !content.trim()}
        className="mt-3 rounded-full bg-white px-5 py-2 font-medium text-black disabled:opacity-50"
      >
        {submitting ? "Posting..." : "Post"}
      </button>
    </form>
  );
}

export default TweetComposer;
