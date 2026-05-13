const express = require("express");
const cors = require("cors");

const analysisRoutes = require("./routes/analysisRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/analysis", analysisRoutes);

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Backend server running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});