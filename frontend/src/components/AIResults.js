function AIResults({ recommendation }) {

  if (!recommendation) {
    return null;
  }

  return (
    <div className="ai-section">

      <h2>
        AI Recommendation
      </h2>

      <div className="ai-box">

        <pre>
          {recommendation}
        </pre>

      </div>

    </div>
  );
}

export default AIResults;