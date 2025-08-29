import React, { useState } from "react";
import CommentForm from "./CommentForm";

function Comment({ comment, onReply, onVote }) {
  const [showReply, setShowReply] = useState(false);

  return (
    <div className="comment">
       
       <p>{comment.content}</p>
      <div className="comment-actions">
        <button onClick={() => onVote(comment.id, 1)}>Upvote </button>
        <span>{comment.score}</span>
        <button onClick={() => onVote(comment.id, -1)}>Downvot</button>
        <button onClick={() => setShowReply(!showReply)}>Reply</button>
      </div>

      {showReply && (
        <CommentForm
          onSubmit={(text) => {
            onReply(text, comment.id);
            setShowReply(false);
          }}
        />
      )}

      <div className="replies">
        {comment.replies.map((reply) => (
          <Comment
            key={reply.id}
            comment={reply}
            onReply={onReply}
            onVote={onVote}
          />
        ))}
      </div>
    </div>
  );
}

export default Comment;