import React from "react";
import Comment from "./Comment";

function CommentList({ comments, onReply, onVote }) {
  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          onReply={onReply}
          onVote={onVote}
        />
      ))}
    </div>
  );
}
export default CommentList;
