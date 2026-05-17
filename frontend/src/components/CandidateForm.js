import { useState } from "react";
import API from "../services/api";

function CandidateForm({ fetchCandidates }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
    bio: ""
  });

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const candidateData = {
        ...formData,

        skills: formData.skills
          .split(",")
          .map(skill => skill.trim()),

        experience: Number(formData.experience)
      };

      const response = await API.post(
        "/candidates",
        candidateData
      );

      alert(response.data.message);

      // Refresh candidate list
      fetchCandidates();

      // Clear Form
      setFormData({
        name: "",
        email: "",
        skills: "",
        experience: "",
        bio: ""
      });

    } catch (error) {

      console.log(error);

      alert("Error adding candidate");
    }
  };

  return (
  <div className="form-container">

    <h2 className="form-title">
      Add Candidate
    </h2>

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        className="input-field"
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        className="input-field"
      />

      <input
        type="text"
        name="skills"
        placeholder="React, Node.js, MongoDB"
        value={formData.skills}
        onChange={handleChange}
        className="input-field"
      />

      <input
        type="number"
        name="experience"
        placeholder="Experience in Years"
        value={formData.experience}
        onChange={handleChange}
        className="input-field"
      />

      <textarea
        name="bio"
        placeholder="Enter Bio"
        value={formData.bio}
        onChange={handleChange}
        className="textarea-field"
      />

      <button
        type="submit"
        className="submit-btn"
      >
        Add Candidate
      </button>

    </form>

  </div>
);
}

export default CandidateForm;