import React from "react";
import { Link } from "react-router-dom";

const Bible = () => {
  return (
    <div className="container py-5">

      <h1 className="text-center mb-4">
        📖 Holy Bible
      </h1>

      <p className="text-center">
        Read God's Word anytime.
      </p>

      <div className="text-center mt-5">

        <Link
          to="/bible/books"
          className="btn btn-warning rounded-pill px-4"
        >
          Open Bible
        </Link>

      </div>

    </div>
  );
};

export default Bible;