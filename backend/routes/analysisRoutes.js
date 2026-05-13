const express = require("express");

const {
  analyzeTranscript,
} = require("../controllers/analysisController");

const router = express.Router();

router.post("/", analyzeTranscript);

module.exports = router;