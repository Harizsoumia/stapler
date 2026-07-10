const express = require("express");
const cors = require("cors");
require("dotenv").config();

const analyzeRoutes = require("./routes/analyze");
const applyRoutes = require("./routes/apply");
const chatbotRoutes = require("./routes/chatbot");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json({ limit: "5mb" })); // raised limit since we pass full HTML around

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Website Improver backend is running" });
});

app.use("/api", analyzeRoutes);
app.use("/api", applyRoutes);
app.use("/api", chatbotRoutes);
app.use("/api", authRoutes);

// generic error handler (catches anything that slips past try/catch in routes)
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
