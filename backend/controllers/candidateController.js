const Candidate = require("../models/Candidate");

// Add Candidate
const addCandidate = async (req, res) => {
  try {
    const { name, email, skills, experience, bio } = req.body;

    const candidate = new Candidate({
      name,
      email,
      skills,
      experience,
      bio
    });

    const savedCandidate = await candidate.save();

    res.status(201).json({
      success: true,
      message: "Candidate added successfully",
      data: savedCandidate
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Candidates
const getCandidates = async (req, res) => {
  try {

    const candidates = await Candidate.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: candidates.length,
      data: candidates
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  addCandidate,
  getCandidates
};