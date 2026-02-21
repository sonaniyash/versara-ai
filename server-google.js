/**
 * server-google.js — Express proxy for Google AI Studio (Gemini)
 *
 * WHY THIS EXISTS:
 * Prevents exposing GOOGLE_API_KEY to the browser.
 * React → localhost:3002 → Google AI Studio API
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok", hasKey: !!process.env.GOOGLE_API_KEY });
});

app.post("/api/gemini", async (req, res) => {
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "GOOGLE_API_KEY is not set in your .env file.",
        });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    try {
        const response = await fetch(
            endpoint,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(req.body),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API error:", data);
            return res.status(response.status).json(data);
        }

        res.json(data);
    } catch (err) {
        console.error("Proxy error:", err.message);
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`\n✅ Gemini proxy running at http://localhost:${PORT}`);
    console.log(`   API key loaded: ${process.env.GOOGLE_API_KEY ? "YES ✓" : "NO ✗"}`);
    console.log(`   Forwarding /api/gemini → Gemini 1.5 Pro\n`);
});