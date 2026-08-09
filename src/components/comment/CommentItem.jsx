import { useState } from "react";

function CommentItem({
  comment,
  currentUserId,
  onEdit,
  onDelete,
  onToggleLike,
}) {
  const [editing, setEditing] =
    useState(false);

  const [content, setContent] =
    useState(comment.content);

  const isOwner =
    String(comment.owner?._id) ===
    String(currentUserId);

  const handleSave = async () => {
    const trimmedContent =
      content.trim();

    if (!trimmedContent) {
      return;
    }

    await onEdit(
      comment._id,
      trimmedContent
    );

    setEditing(false);
  };

  const handleCancel = () => {
    setContent(comment.content);
    setEditing(false);
  };

  return (
    <div className="flex gap-3 py-4">
      <img
        src={comment.owner?.avatar}
        alt={comment.owner?.username}
        className="h-10 w-10 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="font-medium">
            {comment.owner?.fullName ||
              comment.owner?.username}
          </span>

          <span className="text-sm text-zinc-500">
            @{comment.owner?.username}
          </span>
        </div>

        {editing ? (
          <div className="space-y-2">
            <input
              type="text"
              value={content}
              onChange={(event) =>
                setContent(
                  event.target.value
                )
              }
              className="w-full border-b border-zinc-700 bg-transparent py-2 outline-none focus:border-white"
            />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-full px-3 py-1 text-sm hover:bg-zinc-800"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={!content.trim()}
                className="rounded-full bg-white px-3 py-1 text-sm text-black disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <p className="whitespace-pre-wrap">
            {comment.content}
          </p>
        )}

        {!editing && (
          <div className="mt-3 flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onToggleLike(comment._id)
              }
              className="text-sm text-zinc-400 hover:text-white"
            >
              {comment.isLiked
                ? "♥"
                : "♡"}{" "}
            </button>

            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setEditing(true)
                  }
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onDelete(comment._id)
                  }
                  className="text-sm text-zinc-400 hover:text-red-400"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CommentItem;