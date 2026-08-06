import React from "react";
import { Link } from "react-router-dom";

const Bookmarks = () => {
  const bookmarks =
    JSON.parse(localStorage.getItem("bookmarks")) || [];

  if (bookmarks.length === 0) {
    return (
      <div className="mt-5">
        <h4>🔖 Bookmarked Verses</h4>
        <p>No bookmarked verses yet.</p>
      </div>
    );
  }

  return (
    <div className="mt-5">
      <h4>🔖 Bookmarked Verses</h4>

      {bookmarks.map((verse, index) => (
        <div
          key={index}
          className="card mb-3 shadow-sm p-3"
        >
          <h6>
            {verse.book} {verse.chapter}:{verse.verse}
          </h6>

          <p>{verse.text}</p>

          <Link
            to={`/bible/verses/${verse.book}/${verse.chapter}`}
            className="btn btn-warning btn-sm"
          >
            Open
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Bookmarks;