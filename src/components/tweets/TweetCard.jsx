import { useState } from "react";

function TweetCard({
  tweet,
  currentUserId,
  channelAvatar,
  onEdit,
  onDelete,
  onLike,
}) {
  const [editing, setEditing] = useState(false);

  const [content, setContent] = useState(tweet.content);

  const isOwner =
    String(tweet.owner?._id) === String(currentUserId) ||
    String(tweet.owner) === String(currentUserId);

  const handleSave = async () => {
    const trimmed = content.trim();

    if (!trimmed) {
      return;
    }

    await onEdit(tweet._id, trimmed);

    setEditing(false);
  };

  return (
    <article className="border-b border-zinc-800 py-5">
      <div className="flex gap-3">
        <img
          src={channelAvatar}
          alt=""
          className="h-10 w-10 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold">
              {tweet.owner?.username || tweet.owner}
            </span>
          </div>

          {editing ? (
            <div className="mt-3">
              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows="3"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900 p-3 outline-none"
              />

              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="text-sm text-zinc-400"
                >
                  Cancel
                </button>

                <button type="button" onClick={handleSave} className="text-sm">
                  Save
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-2 whitespace-pre-wrap">{tweet.content}</p>
          )}

          {!editing && (
            <div className="mt-3 flex gap-4">
              <button
                type="button"
                onClick={() => onLike(tweet._id)}
                className="text-sm text-zinc-400"
              >
                {tweet.isLiked ? "♥" : "♡"}
              </button>

              {isOwner && (
                <>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="text-sm text-zinc-400"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(tweet._id)}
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
    </article>
  );
}

export default TweetCard;
