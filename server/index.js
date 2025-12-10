const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { OpenAI } = require("openai");

// Load .env variables
dotenv.config();

// Create the app
const app = express();
const PORT = 3000;

console.log("Starting server...");

// Middleware (order matters!)
app.use(cors());
app.use(express.json());

// OpenAI setup
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Test route
app.get("/", (req, res) => {
  res.send("Server is working!");
});

// Main AI route
app.post("/api/ask", async (req, res) => {
  try {
    const userPrompt = req.body.prompt;
    console.log("📥 Received prompt:", userPrompt);

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: userPrompt }],
    });

    console.log("✅ Raw OpenAI response:", response);

    const aiReply = response.choices?.[0]?.message?.content;
    console.log("🧠 AI reply:", aiReply);

    res.json({ reply: aiReply || "No response from model." });
  } catch (error) {
    console.error("❌ OpenAI error:", error);
    res.status(500).json({ error: error.message || "Server error." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
