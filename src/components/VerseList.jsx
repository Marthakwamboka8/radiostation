const VerseList = ({ chapter, bookName }) => {
  if (!chapter) return null;
  const bookmarkVerse = (verse) => {
  const savedBookmarks =
    JSON.parse(localStorage.getItem("bookmarks")) || [];

  const exists = savedBookmarks.find(
    (v) =>
      v.book === verse.book &&
      v.chapter === verse.chapter &&
      v.verse === verse.verse
  );

  if (!exists) {
    savedBookmarks.push(verse);
    localStorage.setItem(
      "bookmarks",
      JSON.stringify(savedBookmarks)
    );

    alert("Verse bookmarked!");
  } else {
    alert("This verse is already bookmarked.");
  }
};

  return (
    
    <div className="verse-container">
  {chapter.verses.map((verse) => (
    <div key={verse.verse} className="mb-3 d-flex justify-content-between align-items-start">

      <p className="mb-0">
        <strong>{verse.verse}.</strong> {verse.text}
      </p>
      <button
  className="btn btn-sm btn-outline-warning ms-2"
  onClick={() =>
    bookmarkVerse({
      book: bookName,
      chapter: chapter.chapter,
      verse: verse.verse,
      text: verse.text,
    })
  }
>
  🔖
</button>

     

    </div>
  ))}
</div>
  );
};

export default VerseList;