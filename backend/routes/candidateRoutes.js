const express = require("express");

const {
  addCandidate,
  getCandidates
} = require("../controllers/candidateController");

const router = express.Router();

// POST API
router.post("/", addCandidate);

// GET API
router.get("/", getCandidates);

module.exports = router;