import { useEffect, useState } from "react";

import CandidateForm from "../components/CandidateForm";
import CandidateList from "../components/CandidateList";
import JobForm from "../components/JobForm";
import Analytics from "../components/Analytics";
import SavedCandidates from "../components/SavedCandidates";

import API from "../services/api";

function Home() {

  const [candidates, setCandidates]
    = useState([]);

  const [loading, setLoading]
    = useState(false);

    const [savedCandidates, setSavedCandidates]
  = useState([]);

  // Search + Filter States
  const [searchTerm, setSearchTerm]
    = useState("");

  const [skillFilter, setSkillFilter]
    = useState("");

  const [experienceFilter, setExperienceFilter]
    = useState("");

    

  // Fetch Candidates
  const fetchCandidates = async () => {

    try {

      setLoading(true);

      const response =
        await API.get("/candidates");

      setCandidates(response.data.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  // Run on Page Load
  useEffect(() => {

  fetchCandidates();

  const storedCandidates =
    JSON.parse(
      localStorage.getItem(
        "savedCandidates"
      )
    ) || [];

  setSavedCandidates(storedCandidates);

}, []);

  // Filter Logic
  const filteredCandidates =
    candidates.filter(candidate => {

      const matchesName =
        candidate.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesSkill =
        skillFilter === ""
        ||
        candidate.skills.some(skill =>
          skill.toLowerCase().includes(
            skillFilter.toLowerCase()
          )
        );

      const matchesExperience =
        experienceFilter === ""
        ||
        candidate.experience >=
        Number(experienceFilter);

      return (
        matchesName
        &&
        matchesSkill
        &&
        matchesExperience
      );
    });

    const saveCandidate = (candidate) => {

  const alreadySaved =
    savedCandidates.find(
      item => item._id === candidate._id
    );

  if (alreadySaved) {

    alert("Candidate already saved");

    return;
  }

  const updatedCandidates = [
    ...savedCandidates,
    candidate
  ];

  setSavedCandidates(updatedCandidates);

  localStorage.setItem(
    "savedCandidates",
    JSON.stringify(updatedCandidates)
  );

  alert("Candidate saved successfully");
};

  return (
    <div className="container">

      <h1 className="title">
        Candidate Shortlisting System
      </h1>

      <p className="subtitle">
        AI Powered Recruitment Platform
      </p>

      {/* Search + Filters */}
      <div className="filter-container">

        <input
          type="text"
          placeholder="Search by Name"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="input-field"
        />

        <input
          type="text"
          placeholder="Filter by Skill"
          value={skillFilter}
          onChange={(e) =>
            setSkillFilter(e.target.value)
          }
          className="input-field"
        />

        <input
          type="number"
          placeholder="Min Experience"
          value={experienceFilter}
          onChange={(e) =>
            setExperienceFilter(e.target.value)
          }
          className="input-field"
        />

      </div>

      <CandidateForm
        fetchCandidates={fetchCandidates}
      />

      <JobForm />

      <Analytics candidates={filteredCandidates} />
      <SavedCandidates
  savedCandidates={savedCandidates}
/>

      {loading ? (
        <h3 className="loading-text">
          Loading candidates...
        </h3>
      ) : (
        <CandidateList
  candidates={filteredCandidates}
  saveCandidate={saveCandidate}
/>
      )}

    </div>
  );
}

export default Home;