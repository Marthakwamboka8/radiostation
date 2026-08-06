import React, { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import books from "../data/bible/Books";
import Bookmarks from "./Bookmarks";

const Bible = () => {
  const [results, setResults] = useState([]);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchResults = [];

    for (const book of books) {
      try {
        const data = await import(`../data/bible/${book}.json`);

        data.default.chapters.forEach((chapter) => {
          chapter.verses.forEach((verse) => {
            if (
              verse.text.toLowerCase().includes(query.toLowerCase())
            ) {
              searchResults.push({
                book: data.default.book,
                chapter: chapter.chapter,
                verse: verse.verse,
                text: verse.text,
              });
            }
          });
        });
      } catch (err) {
        console.error(`Error searching ${book}:`, err);
      }
    }

    // Show the first 50 matching verses
    setResults(searchResults.slice(0, 50));
  };
  

  return (
    <div
      className="container py-5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(77,50,1,0.77), rgba(26,25,25,0.9)), url('/images/bible.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        paddingTop: "40px",
        paddingBottom: "60px",
      }}
    >
      <h1 className="text-center text-white mb-3">
        📖 Holy Bible
      </h1>

      <p className="text-center text-light mb-4">
        Read God's Word anytime.
      </p>

      {/* Search */}
      <SearchBar onSearch={handleSearch} />

      {/* Search Results */}
      <SearchResults results={results} />
      <Bookmarks />

      {/* Open Bible Button */}
      <div className="text-center mt-5">
        <Link
          to="/bible/books"
          className="btn btn-warning rounded-pill px-5 py-2"
        >
          Open Bible
        </Link>
      </div>
    </div>
  );
};


export default Bible;