import { useState } from "react";

function CommentForm({
  onSubmit,
  submitting,
}) {
  const [content, setContent] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedContent =
      content.trim();

    if (!trimmedContent) {
      return;
    }

    try {
      await onSubmit(trimmedContent);

      setContent("");
    } catch {
      // Redux already handles the error state.
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex gap-3"
    >
      <input
        type="text"
        value={content}
        onChange={(event) =>
          setContent(event.target.value)
        }
        placeholder="Add a comment..."
        disabled={submitting}
        className="min-w-0 flex-1 border-b border-zinc-700 bg-transparent px-2 py-3 outline-none focus:border-white disabled:opacity-50"
      />

      <button
        type="submit"
        disabled={
          submitting || !content.trim()
        }
        className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting
          ? "Posting..."
          : "Comment"}
      </button>
    </form>
  );
}

export default CommentForm;