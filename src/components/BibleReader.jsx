import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import VerseList from "./VerseList";
import axios from "axios";
const BibleReader = () => {
  const { book, chapter } = useParams();

  const [chapterData, setChapterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const recordBibleReading = async () => {
  try {
    const savedUser = localStorage.getItem("user");

    // If the person isn't logged in,
    // don't record a reading.
    if (!savedUser) {
      return;
    }

    const user = JSON.parse(savedUser);

    if (!user?.id) {
      console.log("User ID not found.");
      return;
    }

    const response = await axios.post(
      `${process.env.REACT_APP_API_URL}/api/reading`,
      {
        user_id: user.id
      }
    );

    console.log(
      "Bible reading recorded. Current streak:",
      response.data.streak
    );

  } catch (error) {
    console.error(
      "Failed to record Bible reading:",
      error
    );
  }
};

  useEffect(() => {
    const loadChapter = async () => {
      try {
        const data = await import(`../data/bible/${book}.json`);

        const selectedChapter = data.default.chapters.find(
          (c) => Number(c.chapter) === Number(chapter)
        );

        setChapterData(selectedChapter);
        recordBibleReading();
      } catch (error) {
        console.error("Error loading chapter:", error);
      } finally {
        setLoading(false);
      }
    };

    loadChapter();
  },
   [book, chapter]);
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