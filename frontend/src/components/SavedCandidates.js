function SavedCandidates({
  savedCandidates
}) {

  if (savedCandidates.length === 0) {
    return null;
  }

  return (
    <div className="saved-section">

      <h2 className="saved-title">
        ⭐ Saved Candidates
      </h2>

      <div className="candidate-grid">

        {savedCandidates.map(candidate => (

          <div
            key={candidate._id}
            className="candidate-card"
          >

            <h3>{candidate.name}</h3>

            <p>
              <strong>Email:</strong>
              {" "}
              {candidate.email}
            </p>

            <p>
              <strong>Skills:</strong>
              {" "}
              {candidate.skills.join(", ")}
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

export default SavedCandidates;