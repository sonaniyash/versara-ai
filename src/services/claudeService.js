/**
 * claudeService.js
 *
 * Calls the LOCAL Express proxy server (server.js) at localhost:3001.
 * The proxy adds the API key server-side and forwards to Anthropic.
 *
 * WHY A PROXY?
 * Browsers block direct calls to api.anthropic.com (CORS policy).
 * The proxy runs on localhost:3001 and is not subject to CORS restrictions.
 *
 * To use OpenAI instead, change PROXY_URL and update the request body format.
 */

const PROXY_URL = "http://localhost:3001/api/claude";
const MODEL = "claude-sonnet-4-20250514";

async function callClaude(systemPrompt, userMessage) {
  let response;
  try {
    response = await fetch(PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1200,
        system: systemPrompt,
        messages: [{ role: "user", content: userMessage }],
      }),
    });
  } catch (networkErr) {
    throw new Error(
      "Cannot reach the proxy server. Make sure you ran: npm run server\n" +
      "(in a second terminal, separate from npm run dev)"
    );
  }

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `Proxy/API error ${response.status}`
    );
  }

  const data = await response.json();
  const raw = data.content[0].text
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();

  return JSON.parse(raw);
}

const SYSTEM_PROMPT = `You are an expert CELPIP Speaking test examiner with 10+ years of experience.
Evaluate the student's spoken response strictly and accurately against official CELPIP criteria.

Respond with ONLY valid JSON — no markdown fences, no preamble, no text outside the JSON object.

Return exactly this structure:
{
  "score": <integer 1-12>,
  "breakdown": {
    "content":    <integer 1-12>,
    "vocabulary": <integer 1-12>,
    "grammar":    <integer 1-12>,
    "fluency":    <integer 1-12>,
    "coherence":  <integer 1-12>
  },
  "confidence": <integer 40-98>,
  "feedback": "<2-3 sentence overall examiner feedback>",
  "corrections": [
    {
      "original":  "<exact wrong phrase from transcript>",
      "corrected": "<corrected version>",
      "reason":    "<brief grammatical reason>"
    }
  ],
  "improvedVersion": "<user ideas rewritten at Band 7-8, better grammar and vocab, 80-100 words>",
  "bandTenVersion":  "<independent Band 10+ model answer, sophisticated and well-organized, 100-120 words>",
  "fillerWords":            ["<filler words actually found: um, uh, like, basically, you know>"],
  "vocabularySuggestions":  ["simple_word → better_word"],
  "strengths":      ["<specific strength found>", "<another strength>"],
  "areasToImprove": ["<specific actionable improvement>", "<another improvement>"]
}

CELPIP Band Score Guide:
1-3:   Very limited, barely comprehensible
4-5:   Limited, frequent major errors, basic ideas only
6-7:   Adequate, some errors, ideas present but underdeveloped
8-9:   Good, minor errors only, well-developed ideas
10-11: Very good, rare errors, sophisticated language
12:    Expert, near-native proficiency

Be honest and strict. Do not inflate scores. A short or poorly structured response should score 4-6.`;

export async function evaluateAnswer(transcript, moduleTitle, question) {
  const userMessage = `CELPIP Module: ${moduleTitle}
Question: ${question}

Student's spoken response (transcribed):
"${transcript}"

Evaluate this response according to official CELPIP Speaking standards.`;

  return callClaude(SYSTEM_PROMPT, userMessage);
}
