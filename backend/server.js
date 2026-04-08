const express = require("express");
const cors = require("cors");
const { users } = require("./data/mockData");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/skills", require("./routes/skillRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/recommendations", require("./routes/recommendationRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/career", require("./routes/careerRoutes"));

// Health check
app.get("/api/test", (req, res) => {
  res.json({ status: "success", message: "AI Career Development Platform API is running" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 AI Career Platform API running on http://localhost:${PORT}`);
});
