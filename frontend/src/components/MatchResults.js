function MatchResults({ results }) {

  if (results.length === 0) {
    return null;
  }

  return (
    <div className="results-section">

      <h2>Matched Candidates</h2>

      <div className="candidate-grid">

        {results.map(candidate => (

          <div
            key={candidate.id}
            className="candidate-card"
          >

            <h3>{candidate.name}</h3>

            <p>
              <strong>Match Score:</strong>
              {" "}
              {candidate.matchScore}%
            </p>

            <p>
  <strong>Ranking:</strong>

  <span
    className={
      candidate.ranking === "High Match"
        ? "high-match"
        : candidate.ranking === "Medium Match"
        ? "medium-match"
        : "low-match"
    }
  >
    {" "}
    {candidate.ranking}
  </span>
</p>

            <p>
              <strong>Matched Skills:</strong>
              {" "}
              {candidate.matchedSkills.join(", ")}
            </p>

            <p>
              <strong>Experience:</strong>
              {" "}
              {candidate.experience} years
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MatchResults;