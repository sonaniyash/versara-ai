/**
 * geminiService.js
 *
 * Calls local proxy at localhost:3002
 * Structure kept similar to Anthropic service
 */
import { SYSTEM_PROMPT } from "../utility/constant"

const PROXY_URL = "http://localhost:3002/api/gemini";

async function callGemini(systemPrompt, userMessage) {
    let response;

    try {
        response = await fetch(PROXY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [
                            {
                                text: `${systemPrompt}\n\n${userMessage}`,
                            },
                        ],
                    },
                ],
                generationConfig: {
                    temperature: 0.2,
                    maxOutputTokens: 3000,
                },
            }),
        });
    } catch (networkErr) {
        throw new Error(
            "Cannot reach Gemini proxy server. Make sure you ran: node server-google.js"
        );
    }

    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
            errData?.error?.message || `Proxy/API error ${response.status}`
        );
    }

    const data = await response.json();

    const raw =
        data?.candidates?.[0]?.content?.parts?.[0]?.text
            ?.replace(/```json\n?/g, "")
            ?.replace(/```\n?/g, "")
            ?.trim() || "{}";

    return JSON.parse(raw);
}

export async function evaluateAnswer(transcript, moduleTitle, question) {
    const userMessage = `CELPIP Module: ${moduleTitle}
  Question: ${question}
  
  Student's spoken response:
  "${transcript}"
  
  Evaluate this response according to official CELPIP Speaking standards.`;

    return callGemini(SYSTEM_PROMPT, userMessage);
}