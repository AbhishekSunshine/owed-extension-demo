# Owed Browser Extension — Simulated Demo

A polished, self-contained HTML/JS demo showing the Owed browser extension intercepting an airline chatbot conversation, hitting a channel wall, and switching to email to continue pursuing a cash refund.

Built for a pitch presentation. Runs fully offline from any local HTTP server.

---

## How to run

From the project root:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000** in any modern browser.

> `npx serve .` also works if you prefer Node.

---

## Demo flow (~50 seconds)

1. **Click "▶ Start Demo"** — the scripted scenario begins.
2. A user types: *"Hi, I need a cash refund for my cancelled flight 6E 1234."*
3. The Indigo Airlines virtual assistant responds, identifies the booking, and offers a travel credit.
4. The user asks for a cash refund to their original payment method.
5. The chatbot refuses: *"Cash refunds above ₹5,000 cannot be processed through this channel."*
6. **The Owed overlay panel slides in from the right.**
7. Owed introduces itself: *"I noticed the chatbot can't process your refund. Want me to take it from here?"*
8. A progress bar fills — auto-advancing after ~4 seconds (or click **Yes, help me** immediately).
9. The agent walks through its reasoning:
   - Reads the case (flight, amount, channel block)
   - Cites **DGCA CAR Section 3, Series M, Part I** (7-day cash refund obligation)
   - Announces **channel switch → email**
   - Shows the drafted formal demand letter
   - Confirms case tracking is active
10. Click **↺ Reset** to run again without a page reload.

---

## Optional: Live LLM mode

The agent reasoning steps are scripted by default. To generate them live via Claude, add URL parameters:

```
http://localhost:8000?live=true&apiKey=sk-ant-YOUR_KEY_HERE
```

⚠️  **Demo-only convenience.** Passing an API key in a URL is never acceptable in a real product. In a real Chrome extension, credentials live in `chrome.storage.local`. See `scripts/llm-bridge.js` for the full caveat.

---

## File structure

```
owed-extension-demo/
├── index.html              Entry point
├── styles.css              All styling (Owed identity + airline chrome)
├── scripts/
│   ├── merchant-chat.js    Chat bubble rendering + typewriter animation
│   ├── owed-overlay.js     Overlay panel: slide-in, intro, reasoning steps
│   ├── scenario.js         Orchestrator — all timings and content here
│   └── llm-bridge.js       Optional Claude API integration (URL-flagged)
├── assets/
│   ├── owed-logo.svg       Owed wordmark (gold, Georgia)
│   └── indigo-logo.svg     Generic airline placeholder mark
└── README.md
```

---

## Adjusting timing

All delays are centralised in `scripts/scenario.js` under the `TIMINGS` object at the top of the file. If the demo feels too fast or slow, edit those values and refresh — no rebuild needed.

---

## Phase 2 — Real Chrome Extension (planned)

This demo is **Phase 1** — a simulation for pitch purposes.

Phase 2 (post-pitch) will be a real Manifest V3 Chrome extension:

| Component | Description |
|---|---|
| `manifest.json` | MV3 declaration — tabs, storage, host permissions for target merchant domains |
| Content script | Injected into airline/merchant pages; detects refund-blocking language; renders the Owed overlay |
| Background service worker | Session state, channel-switch logic, backend communication |
| Popup UI | Toolbar badge showing active cases and total recovered |
| Backend integration | HTTPS calls to the Owed Python backend for agent reasoning, rule citation, and email drafting |

Phase 2 requires decisions on: backend API contract, auth flow (email / Google OAuth), merchant detection patterns, and Chrome Web Store submission.
