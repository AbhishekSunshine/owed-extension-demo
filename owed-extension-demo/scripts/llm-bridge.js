/**
 * llm-bridge.js  —  Optional live LLM mode for the Owed extension demo.
 *
 * Enable via URL: ?live=true&apiKey=sk-ant-...
 *
 * IMPORTANT: Passing an API key through the URL is a DEMO-ONLY convenience.
 * Never do this in a real product. In a real Chrome extension, credentials
 * are stored in chrome.storage.local and never exposed to page-level scripts.
 */
const LLMBridge = (() => {
  const params = new URLSearchParams(window.location.search);
  const isLive = params.get('live') === 'true';
  const apiKey = params.get('apiKey') || '';

  function isEnabled() {
    return isLive && apiKey.startsWith('sk-ant-');
  }

  /**
   * Calls Claude to generate agent reasoning steps for the given case context.
   * Returns an array of step objects matching the STEPS format in scenario.js,
   * or null on any failure (caller falls back to scripted steps).
   */
  async function generateReasoningSteps(caseContext) {
    if (!isEnabled()) return null;

    const systemPrompt = `You are the Owed AI agent — an automated financial advocate embedded in a browser extension.
A passenger was denied a cash refund by an airline chatbot due to a channel policy limitation.
Generate 5 agent reasoning steps showing how you would respond.

Return a JSON array of step objects. Each object must have:
  - "label": string (short uppercase label, e.g. "Reading the case")
  - "html": string (displayed text; you may use <em> and <strong> tags only)
  - "letter": string (optional; include only in the drafting step — the full formal demand letter text)
  - "badge": string (optional; include only in the final done step — a short status line)
  - "pauseAfter": number (milliseconds to wait before showing next step; use 2600–3000)

Steps should be: (1) reading the case, (2) citing the regulation, (3) channel decision, (4) drafting, (5) done.
The regulation to cite is DGCA Civil Aviation Requirements, Section 3, Series M, Part I.
The letter must cite the DGCA CAR obligation and request cash refund within 7 working days.
Return only valid JSON — no markdown fences, no commentary.`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-opus-4-7',
          max_tokens: 2000,
          system: systemPrompt,
          messages: [{ role: 'user', content: JSON.stringify(caseContext) }],
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const text = data.content?.[0]?.text ?? '';

      // Extract JSON array even if the model wraps it in prose
      const match = text.match(/\[[\s\S]*\]/);
      if (!match) throw new Error('No JSON array found in response');
      return JSON.parse(match[0]);
    } catch (err) {
      console.warn('[LLMBridge] Live mode failed — falling back to scripted steps.', err.message);
      return null;
    }
  }

  return { isEnabled, generateReasoningSteps };
})();
