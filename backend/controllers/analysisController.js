const { runAnalysis } = require("../services/ollamaService");

const analyzeTranscript = async (req, res) => {
  try {

    const { transcript } = req.body;

    const result = await runAnalysis(transcript);

    res.json({
      success: true,
      data: result,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Analysis failed",
    });
  }
};

module.exports = {
  analyzeTranscript,
};