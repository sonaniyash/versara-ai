/**
 * server.js — Express proxy server
 *
 * WHY THIS EXISTS:
 * Browsers enforce CORS and block direct calls from localhost → api.anthropic.com.
 * This server runs on localhost:3001, receives requests from the React app,
 * adds the secret API key (never exposed to the browser), and forwards to Anthropic.
 *
 * Flow:  React (localhost:5173)  →  This server (localhost:3001)  →  Anthropic API
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3001;

// Allow requests from the Vite dev server
app.use(cors({ origin: ["http://localhost:5173", "http://127.0.0.1:5173"] }));
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", hasKey: !!process.env.ANTHROPIC_API_KEY });
});

// Proxy endpoint — forwards to Anthropic
app.post("/api/claude", async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "ANTHROPIC_API_KEY is not set in your .env file. See README for setup.",
    });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Anthropic API error:", data);
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (err) {
    console.error("Proxy error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ Proxy server running at http://localhost:${PORT}`);
  console.log(`   API key loaded: ${process.env.ANTHROPIC_API_KEY ? "YES ✓" : "NO ✗ — add ANTHROPIC_API_KEY to .env"}`);
  console.log(`   Forwarding /api/claude → https://api.anthropic.com/v1/messages\n`);
});
