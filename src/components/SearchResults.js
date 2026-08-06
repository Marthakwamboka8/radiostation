const SearchResults = ({ results }) => {

  if (results.length === 0) {
    return null;
  }

  return (

    <div className="card shadow-sm mt-4">

      <div className="card-header bg-warning">
        Search Results
      </div>

      <div className="card-body">

        {results.map((verse, index) => (

          <div key={index} className="mb-3">

            <strong>
              {verse.book} {verse.chapter}:{verse.verse}
            </strong>

            <p>{verse.text}</p>

            <hr />

          </div>

        ))}

      </div>

    </div>

  );
};

export default SearchResults;