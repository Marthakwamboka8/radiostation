import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim() !== "") {
      onSearch(query);
    }
  };

  return (
    <div className="mb-4">

      <div className="input-group">

        <input
          type="text"
          className="form-control"
          placeholder="Search the Bible..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          className="btn btn-warning"
          onClick={handleSearch}
        >
          Search
        </button>

      </div>

    </div>
  );
};

export default SearchBar;