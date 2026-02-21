# 🎙 CELPIP Speaking Practice App

Practice all 8 CELPIP Speaking modules with real AI evaluation powered by Claude.

---

## 🚀 Setup (5 minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
```bash
cp .env.example .env
```
Open `.env` and set:
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```
Get a key at: https://console.anthropic.com

### 3. Open TWO terminals

**Terminal 1 — Backend proxy (handles API calls):**
```bash
npm run server
```
You should see: `✅ Proxy server running at http://localhost:3001`

**Terminal 2 — React frontend:**
```bash
npm run dev
```
Then open: http://localhost:5173 in **Chrome or Edge**

---

## 🔑 Why Two Terminals?

Browsers block direct calls to `api.anthropic.com` (CORS policy).
The proxy server (`server.js`) runs on `localhost:3001`, adds your secret API key,
and forwards the request to Anthropic. Your key never touches the browser.

```
Browser (React)          Your server          Anthropic
localhost:5173   →   localhost:3001   →   api.anthropic.com
                     (adds API key)
```

---

## 📁 Project Structure

```
celpip-speaking/
├── server.js                     ← Express proxy (run this first!)
├── src/
│   ├── data/modules.js           ← All 8 CELPIP questions
│   ├── services/claudeService.js ← AI calls (swap Claude→OpenAI here)
│   ├── hooks/
│   │   ├── useCountdownTimer.js  ← Prep & speaking timers
│   │   └── useSpeechRecorder.js  ← Mic + MediaRecorder + Web Speech API
│   ├── components/               ← All UI components
│   └── App.jsx                   ← Main state machine
├── .env                          ← Your secret API key (never commit this)
└── package.json
```

---

## 🌐 Browser Support

| Feature | Chrome | Edge | Firefox | Safari |
|---------|--------|------|---------|--------|
| Microphone | ✅ | ✅ | ✅ | ✅ |
| Live transcription | ✅ | ✅ | ❌ | ❌ |

Use **Chrome or Edge** for live speech-to-text.
Firefox/Safari users can still record audio and type manually.

---

## 🔧 Switch to OpenAI

In `src/services/claudeService.js`, change `PROXY_URL` to point to a new proxy endpoint,
and update `server.js` to forward to `https://api.openai.com/v1/chat/completions`.
