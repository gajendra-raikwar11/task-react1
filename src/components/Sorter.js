import React from "react";

function Sorter({ sortBy, setSortBy }) {
  return (
    <div className="sorter">
      <label>Sort by: </label>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="mostScore">Most Score</option>
        <option value="leastScore">Least Score</option>
      </select>
    </div>
  );
}

export default Sorter;
