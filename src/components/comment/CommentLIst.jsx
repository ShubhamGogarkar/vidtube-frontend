import CommentItem from "./CommentItem";

function CommentList({
  comments,
  loading,
  currentUserId,
  onEdit,
  onDelete,
  onToggleLike,
}) {
  if (loading) {
    return (
      <p className="py-6 text-zinc-400">
        Loading comments...
      </p>
    );
  }

  if (comments.length === 0) {
    return (
      <p className="py-6 text-zinc-400">
        No comments yet. Be the first
        to comment.
      </p>
    );
  }

  return (
    <div>
      {comments.map((comment) => (
        <CommentItem
          key={comment._id}
          comment={comment}
          currentUserId={currentUserId}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleLike={onToggleLike}
        />
      ))}
    </div>
  );
}

export default CommentList;