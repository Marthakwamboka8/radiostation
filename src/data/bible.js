
import { useState } from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import books from "../data/Bible/Books.json";

const Bible = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);

    const searchResults = [];

    try {
      for (const book of books) {
        try {
          const fileName = book.replace(/\s+/g, "");
const data = await import(`../data/Bible/${fileName}.json`);

          data.default.chapters.forEach((chapter) => {
            chapter.verses.forEach((verse) => {
              if (
                verse.text
                  .toLowerCase()
                  .includes(query.toLowerCase())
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
        } catch (error) {
          console.error(`Could not load ${book}:`, error);
        }
      }

      setResults(searchResults.slice(0, 50));
    } catch (error) {
      console.error("Bible search failed:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      {loading && <p>Searching the Bible...</p>}

      {!loading && <SearchResults results={results} />}
    </div>
  );
};

export default Bible;
