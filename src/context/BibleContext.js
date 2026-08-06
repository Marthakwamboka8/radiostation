import { createContext, useState, useEffect } from "react";

export const BibleContext = createContext();

export const BibleProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);
  const [highlights, setHighlights] = useState([]);
  const [recentVerses, setRecentVerses] = useState([]);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    setBookmarks(JSON.parse(localStorage.getItem("bookmarks")) || []);
    setHighlights(JSON.parse(localStorage.getItem("highlights")) || []);
    setRecentVerses(JSON.parse(localStorage.getItem("recentVerses")) || []);
    setNotes(JSON.parse(localStorage.getItem("notes")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("highlights", JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem("recentVerses", JSON.stringify(recentVerses));
  }, [recentVerses]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <BibleContext.Provider
      value={{
        bookmarks,
        setBookmarks,
        highlights,
        setHighlights,
        recentVerses,
        setRecentVerses,
        notes,
        setNotes,
      }}
    >
      {children}
    </BibleContext.Provider>
  );
};