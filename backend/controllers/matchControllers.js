const getAIShortlist = require("../services/aiService");
const Candidate = require("../models/Candidate");

const matchCandidates = async (req, res) => {
  try {

    const { requiredSkills, minExperience } = req.body;

    // Fetch all candidates
    const candidates = await Candidate.find();

    // Match Logic
    const rankedCandidates = candidates.map(candidate => {

      // Find matched skills
      const matchedSkills = candidate.skills.filter(skill =>
        requiredSkills.includes(skill)
      );

      // Calculate score
      const matchScore =
        (matchedSkills.length / requiredSkills.length) * 100;

      // Experience check
      const experienceMatch =
        candidate.experience >= minExperience;

      return {
        id: candidate._id,
        name: candidate.name,
        email: candidate.email,
        skills: candidate.skills,
        experience: candidate.experience,

        matchedSkills,

        matchScore: matchScore.toFixed(2),

        experienceMatch,

        ranking:
          matchScore >= 80 && experienceMatch
            ? "High Match"
            : matchScore >= 50
            ? "Medium Match"
            : "Low Match"
      };
    });

    // Sort descending
    rankedCandidates.sort(
      (a, b) => b.matchScore - a.matchScore
    );

    res.status(200).json({
      success: true,
      totalCandidates: rankedCandidates.length,
      data: rankedCandidates
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const aiShortlistCandidates = async (req, res) => {

  try {

    const { requiredSkills, minExperience } = req.body;

    // Fetch candidates
    const candidates = await Candidate.find();

    // Send to AI
    const aiResponse = await getAIShortlist(
      { requiredSkills, minExperience },
      candidates
    );

    res.status(200).json({
      success: true,
      aiRecommendation: aiResponse
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  matchCandidates,
  aiShortlistCandidates
};