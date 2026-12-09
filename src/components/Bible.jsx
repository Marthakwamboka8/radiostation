
import React, { useState } from "react";
import { Link } from "react-router-dom";

import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import Bookmarks from "./Bookmarks";

import books from "../data/Bible/Books.json";
import "./Bible.css";

const Bible = () => {
  const [results, setResults] = useState([]);

  const handleSearch = async (query) => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) {
      setResults([]);
      return;
    }

    const searchResults = [];

    for (const book of books) {
      try {
        const data = await import(`../data/Bible/${book}.json`);
        const bibleBook = data.default;

        bibleBook.chapters.forEach((chapter) => {
          chapter.verses.forEach((verse) => {
            if (verse.text.toLowerCase().includes(searchTerm)) {
              searchResults.push({
                book: bibleBook.book,
                chapter: chapter.chapter,
                verse: verse.verse,
                text: verse.text,
              });
            }
          });
        });
      } catch (error) {
        console.error(`Unable to load ${book}:`, error);
      }
    }

    setResults(searchResults.slice(0, 50));
  };

  return (
    <main className="bible-page">
      <div className="bible-overlay">
        <div className="container bible-content">

          {/* Page Header */}
          <header className="bible-header">
            <span className="bible-eyebrow">FAITH • WISDOM • GUIDANCE</span>

            <h1>Holy Bible</h1>

            <p>
              Discover God's Word, explore Scripture,
              and find inspiration for everyday life.
            </p>
          </header>

          {/* Bible Search */}?
          <section className="bible-search-section">
            <h2>Search the Scriptures</h2>

            <p>
              Find verses by searching for a word or phrase.
            </p>

            <SearchBar onSearch={handleSearch} />

            <SearchResults results={results} />
          </section>

          {/* Bookmarks */}
          <section className="bible-bookmarks">
            <Bookmarks />
          </section>

          {/* Open Bible */}
          <div className="bible-action">
            <Link to="/bible/books" className="bible-open-button">
              Explore Bible Books
              <span aria-hidden="true"> →</span>
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
};

export default Bible;
