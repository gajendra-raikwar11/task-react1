import React, { useState } from "react";

function CommentForm({ onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    onSubmit(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <input type="text" value={text} onChange={(e) => setText(e.target.value)}  placeholder="Write a comment..."/>
      <button type="submit">Post</button>
    </form>
  );
}

export default CommentForm;