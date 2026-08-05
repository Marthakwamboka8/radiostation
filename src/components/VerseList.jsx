const VerseList = ({ chapter }) => {
  if (!chapter) return null;

  return (
    <div className="verse-container">
      {chapter.verses.map((verse) => (
        <p key={verse.verse}>
          <sup>{verse.verse}</sup> {verse.text}
        </p>
      ))}
    </div>
  );
};

export default VerseList;