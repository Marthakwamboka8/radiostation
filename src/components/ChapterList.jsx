import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ChapterList = () => {
  const { book } = useParams();

  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBook = async () => {
      try {
        const data = await import(`../data/Bible/${book}.json`);
        console.log("Imported data:", data);
console.log("Default:", data.default);

setSelectedBook(data.default);
        console.log("Loaded book:", data.default);
      } catch (error) {
        console.error("Error loading book:", error);
      } finally {
        setLoading(false);
      }
    };

    loadBook();
  }, [book]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h3>Loading Bible...</h3>
      </div>
    );
  }

  if (!selectedBook) {
    return (
      <div className="container py-5 text-center">
        <h3>Book not found.</h3>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="text-center mb-5">
        {selectedBook.book}
      </h2>

      <div className="row">

        {selectedBook.chapters.map((chapter) => (
          

          <div
            key={chapter.chapter}
            className="col-lg-2 col-md-3 col-4 mb-3"
          >

            <Link
              to={`/bible/verses/${book}/${chapter.chapter}`}
              className="btn btn-warning w-100 rounded-pill"
            >
              Chapter {chapter.chapter}
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
};

export default ChapterList;