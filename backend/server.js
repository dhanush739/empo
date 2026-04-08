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

// Root route - API status page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>TalentFlow AI — API Status</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          color: #fff;
        }
        .card {
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 20px;
          padding: 48px 56px;
          text-align: center;
          max-width: 480px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        .pulse {
          width: 18px; height: 18px;
          background: #00e676;
          border-radius: 50%;
          display: inline-block;
          margin-right: 10px;
          box-shadow: 0 0 12px #00e676;
          animation: pulse 1.5s infinite;
          vertical-align: middle;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
        }
        h1 { font-size: 28px; font-weight: 700; margin-bottom: 8px; }
        .subtitle { color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 28px; }
        .status-row {
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; font-weight: 600; margin-bottom: 24px;
          color: #00e676;
        }
        .info { font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.8; }
        .info span { color: rgba(255,255,255,0.8); font-weight: 600; }
        .badge {
          display: inline-block; margin-top: 20px;
          padding: 6px 16px; border-radius: 20px;
          background: rgba(0,230,118,0.12); color: #00e676;
          font-size: 12px; font-weight: 600;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>🚀 TalentFlow AI</h1>
        <p class="subtitle">AI Career Development Platform — API Server</p>
        <div class="status-row">
          <span class="pulse"></span> Server is Running
        </div>
        <div class="info">
          <p><span>Port:</span> ${PORT}</p>
          <p><span>Environment:</span> ${process.env.NODE_ENV || "development"}</p>
          <p><span>Uptime:</span> <span id="up">${Math.floor(process.uptime())}s</span></p>
          <p><span>Node:</span> ${process.version}</p>
        </div>
        <div class="badge">✅ All systems operational</div>
      </div>
    </body>
    </html>
  `);
});

// Health check (JSON)
app.get("/api/test", (req, res) => {
  res.json({ status: "success", message: "AI Career Development Platform API is running" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 AI Career Platform API running on http://localhost:${PORT}`);
});
