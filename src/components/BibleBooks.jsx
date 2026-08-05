import React from "react";
import { Link } from "react-router-dom";
import books from "../data/books";

const BibleBooks = () => {
  return (
    <div className="container py-5">

      <h2 className="text-center mb-5">
        📖 Books of the Bible
      </h2>

      <div className="row">

        {books.map((book) => (

          <div
            key={book}
            className="col-lg-3 col-md-4 col-sm-6 mb-3"
          >
            <Link
              to={`/bible/chapters/${book}`}
              className="btn btn-outline-warning w-100 rounded-pill"
            >
              {book}
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
};

export default BibleBooks;