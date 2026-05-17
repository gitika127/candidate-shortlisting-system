function CandidateList({
  candidates = [],
  saveCandidate
}) {

  if (candidates.length === 0) {
    return (
      <h3>
        No candidates available
      </h3>
    );
  }

  return (
    <div className="candidate-section">

      <h2 className="candidate-heading">
        Available Candidates
      </h2>

      <div className="candidate-grid">

        {candidates.map(candidate => (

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

            <p>
              <strong>Bio:</strong>
              {" "}
              {candidate.bio}
            </p>

            <button
  className="save-btn"
  onClick={() => saveCandidate(candidate)}
>
  ⭐ Save Candidate
</button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default CandidateList;