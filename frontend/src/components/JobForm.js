import CandidateForm from "../components/CandidateForm";
import CandidateList from "../components/CandidateList";

function Home() {

  return (
    <div className="container">

      <h1 className="title">
        Candidate Shortlisting System
      </h1>

      <p className="subtitle">
        AI Powered Recruitment Platform
      </p>

      <CandidateForm />

      <CandidateList />

    </div>
  );
}

export default Home;