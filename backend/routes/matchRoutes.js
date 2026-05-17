const express = require("express");

const {
  matchCandidates,
  aiShortlistCandidates
} = require("../controllers/matchControllers");

const router = express.Router();

// Basic matching
router.post("/", matchCandidates);

// AI matching
router.post("/ai", aiShortlistCandidates);

module.exports = router;