import { useState } from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import books from "../data/bible/Books";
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
      console.error(err);
    }
  }

  // Show only the first 50 matches
  setResults(searchResults.slice(0, 50));
};

const books = [
  
  "Genesis",
  "Exodus",
  "Leviticus",
  "Numbers",
  "Deuteronomy",
  "Joshua",
  "Judges",
  "Ruth",
  "1Samuel",
  "2Samuel",
  "1Kings",
  "2Kings",
  "1Chronicles",
  "2Chronicles",
  "Ezra",
  "Nehemiah",
  "Esther",
  "Job",
  "Psalms",
  "Proverbs",
  "Ecclesiastes",
  "Song of Solomon",
  "Isaiah",
  "Jeremiah",
  "Lamentations",
  "Ezekiel",
  "Daniel",
  "Hosea",
  "Joel",
  "Amos",
  "Obadiah",
  "Jonah",
  "Micah",
  "Nahum",
  "Habakkuk",
  "Zephaniah",
  "Haggai",
  "Zechariah",
  "Malachi",
  "Matthew",
  "Mark",
  "Luke",
  "John",
  "Acts",
  "Romans",
  "1Corinthians",
  "2Corinthians",
  "Galatians",
  "Ephesians",
  "Philippians",
  "Colossians",
  "1Thessalonians",
  "2Thessalonians",
  "1Timothy",
  "2Timothy",
  "Titus",
  "Philemon",
  "Hebrews",
  "James",
  "1Peter",
  "2Peter",
  "1John",
  "2John",
  "3John",
  "Jude",
  "Revelation"
];

export default books;