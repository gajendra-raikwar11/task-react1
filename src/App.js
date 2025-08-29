import React, { useState } from "react";
import CommentList from "./components/CommentList";
import CommentForm from "./components/CommentForm";
import Sorter from "./components/Sorter";

function App() {
  const [comments, setComments] = useState([]);
  const [sortBy, setSortBy] = useState("newest");

  const addComment = (content, parentId = null) => {
    const newComment = {
      id: Date.now(),
      content,
      score: 0,
      createdAt: new Date(),
      replies: [],
    };

    if (parentId === null) {
      setComments([...comments, newComment]);
    } else {
      const updated = comments.map((c) =>  c.id === parentId  ? { ...c, replies: [...c.replies, newComment] } : { ...c, replies: updateReplies(c.replies, parentId, newComment) } );
      setComments(updated);
    }
  };

  const updateReplies = (replies, parentId, newComment) =>
    replies.map((r) =>
      r.id === parentId
        ? { ...r, replies: [...r.replies, newComment] }
        : { ...r, replies: updateReplies(r.replies, parentId, newComment) }
    );
    
  const voteComment = (id, delta) => {
    const updateVotes = (arr) =>
      arr.map((c) =>
        c.id === id
          ? { ...c, score: c.score + delta }
          : { ...c, replies: updateVotes(c.replies) }
      );
    setComments(updateVotes(comments));
  };

  const sortComments = (arr) => {
    let sorted = [...arr];
    if (sortBy === "newest") {
      sorted.sort((a, b) => b.createdAt - a.createdAt);
    } else if (sortBy === "oldest") {
      sorted.sort((a, b) => a.createdAt - b.createdAt);
    } else if (sortBy === "mostScore") {
      sorted.sort((a, b) => b.score - a.score);
    } else if (sortBy === "leastScore") {
      sorted.sort((a, b) => a.score - b.score);
    }

    return sorted.map((c) => ({
      ...c,
      replies: sortComments(c.replies),
    }));
  };

  return (
    <div className="app">
      <h1>Comment Section</h1>
      <CommentForm onSubmit={addComment} />
      <Sorter sortBy={sortBy} setSortBy={setSortBy} />
      <CommentList
        comments={sortComments(comments)}
        onReply={addComment}
        onVote={voteComment}
      />
    </div>
  );
}

export default App;
