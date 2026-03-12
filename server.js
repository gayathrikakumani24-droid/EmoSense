import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const HF_API_URL = process.env.HF_API_URL;

app.post("/api/analyze", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }

    const response = await fetch(HF_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(500).json({ error: "Hugging Face API Error", details: err });
    }

    const data = await response.json();
    const result = data[0];   
    const labelMap = {
      LABEL_0: "Negative",
      LABEL_1: "Neutral",
      LABEL_2: "Positive",
    };

    res.json({
      sentiment: labelMap[result.label] || "Unknown",
      confidence: result.score,
      raw: result
    });

  } catch (error) {
    res.status(500).json({ error: "Server Error", details: error.message });
  }
});

app.listen(PORT, () =>
  console.log(` Backend running on http://localhost:${PORT}`)
);
