import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import VerseList from "./VerseList";

const BibleReader = () => {
  const { book, chapter } = useParams();

  const [chapterData, setChapterData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChapter = async () => {
      try {
        const data = await import(`../data/bible/${book}.json`);

        const selectedChapter = data.default.chapters.find(
          (c) => Number(c.chapter) === Number(chapter)
        );

        setChapterData(selectedChapter);
      } catch (error) {
        console.error("Error loading chapter:", error);
      } finally {
        setLoading(false);
      }
    };

    loadChapter();
  }, [book, chapter]);
if (loading) {
  return (
    <div className="container py-5 text-center">
      <h3>Loading...</h3>
    </div>
  );
}

if (!chapterData) {
  return (
    <div className="container py-5 text-center">
      <h3>Chapter not found.</h3>
    </div>
  );
}

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">
        {book} Chapter {chapter}
      </h2>

      <VerseList
  chapter={chapterData}
  bookName={book}
/>

    </div>
  );
};


export default BibleReader;