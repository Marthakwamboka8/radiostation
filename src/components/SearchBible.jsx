import React from "react";

const SearchBible = () => {
  return (
    <div className="container py-5">

      <h2 className="text-center">
        🔍 Search the Bible
      </h2>

      <input
        type="text"
        className="form-control mt-4"
        placeholder="Search verses..."
      />

    </div>
  );
};

export default SearchBible;