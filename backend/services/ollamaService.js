const axios = require("axios");

const createPrompt = require("../prompts/analysisPrompt");

const allowedKpis = [
  "Lead Generation",
  "Lead Conversion",
  "Upselling",
  "Cross-selling",
  "NPS",
  "PAT",
  "TAT",
  "Quality",
];

const runAnalysis = async (transcript) => {

  const prompt = createPrompt(transcript);

  const response = await axios.post(
    "http://localhost:11434/api/generate",
    {
      model: "llama3.2",
      prompt,
      stream: false,
    }
  );

  const rawResult = response.data.response;

  const parsedResult = JSON.parse(rawResult);

  // KPI hallucination filtering

  parsedResult.kpiMapping =
    parsedResult.kpiMapping.filter((item) =>
      allowedKpis.includes(item.kpi)
    );

  return parsedResult;
};

module.exports = {
  runAnalysis,
};