/**
 * scenario.js
 * Top-level orchestrator. Scenario content lives in scenarios/*.js.
 * All timing config is here; selectScenario / startDemo / resetDemo are globals.
 */

/* ─── Timing config ─────────────────────────────────────────────────────── */
const TIMINGS = {
  beforeFirstMsg:  700,
  botThinkDelay:   1700,
  botThinkShort:   2200,
  botThinkLong:    2900,
  messagePause:    1100,
  triggerPause:    1800,
  overlaySettles:  500,
  autoYesDelay:    4200,
};

/* ─── Scenario registry ─────────────────────────────────────────────────── */
// Populated after scenario files are loaded (they set window.SCENARIO_*)
const ALL_SCENARIOS = {
  'flight-refund':      () => window.SCENARIO_FLIGHT_REFUND,
  'duplicate-charge':   () => window.SCENARIO_DUPLICATE_CHARGE,
  'subscription-trap':  () => window.SCENARIO_SUBSCRIPTION_TRAP,
};

let _active = null;  // currently selected scenario object
let _running = false;

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ─── Merchant branding ──────────────────────────────────────────────────── */
function _applyBranding(merchant) {
  document.querySelector('.airline-header').style.background = merchant.headerBg;
  document.querySelector('.airline-header-name').textContent  = merchant.name;
  document.querySelector('.airline-header-subtitle').textContent = merchant.subtitle;
  document.querySelector('.chat-agent-avatar').textContent    = merchant.initials;
  document.querySelector('.chat-agent-name').textContent      = merchant.chatAgentName;
  const logo = document.querySelector('.airline-logo-mark');
  if (logo) logo.src = merchant.logo;
}

/* ─── Scenario selector ──────────────────────────────────────────────────── */
function selectScenario(id) {
  if (_running) resetDemo();

  _active = ALL_SCENARIOS[id]();

  document.querySelectorAll('.scenario-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.scenario === id)
  );

  _applyBranding(_active.merchant);
  Chat.clear();
  Overlay.reset();
}

/* ─── Demo orchestrator ──────────────────────────────────────────────────── */
async function startDemo() {
  if (_running) return;
  if (!_active) _active = window.SCENARIO_FLIGHT_REFUND;
  _running = true;

  document.getElementById('btn-start').style.display = 'none';
  document.getElementById('btn-reset').style.display = 'inline-block';

  Chat.clear();
  Overlay.reset();

  const m = _active.messages;

  // ── Act 1 ──
  await sleep(TIMINGS.beforeFirstMsg);
  await Chat.addUserMessage(m.user1);

  await sleep(TIMINGS.botThinkDelay);
  Chat.showTyping();
  await sleep(TIMINGS.botThinkShort);
  await Chat.addBotMessage(m.bot1);

  // ── Act 2 ──
  await sleep(TIMINGS.messagePause);
  await Chat.addUserMessage(m.user2);

  await sleep(TIMINGS.botThinkDelay);
  Chat.showTyping();
  await sleep(TIMINGS.botThinkLong + 600);
  await Chat.addBotMessage(m.bot2);

  // ── Act 3: refusal → TRIGGER ──
  await sleep(TIMINGS.messagePause);
  Chat.showTyping();
  await sleep(TIMINGS.botThinkLong + 300);
  await Chat.addBotMessage(m.bot3);

  // ── Owed activates ──
  await sleep(TIMINGS.triggerPause);
  Overlay.slideIn();
  await sleep(TIMINGS.overlaySettles);

  await Overlay.showIntroAndWait(_active.introHtml, TIMINGS.autoYesDelay);

  // ── Agent reasoning ──
  let steps = _active.steps;
  // Inject the letter into the 'Drafting' step
  steps = steps.map(s =>
    s.label === 'Drafting' ? { ...s, letter: _active.letter } : s
  );

  // Optional: live LLM override
  if (typeof LLMBridge !== 'undefined' && LLMBridge.isEnabled()) {
    const liveSteps = await LLMBridge.generateReasoningSteps({
      scenario: _active.id,
      messages: _active.messages,
    });
    if (liveSteps) steps = liveSteps;
  }

  await Overlay.runReasoningSteps(steps);
}

function resetDemo() {
  _running = false;
  Chat.clear();
  Overlay.reset();
  document.getElementById('btn-start').style.display = 'inline-block';
  document.getElementById('btn-reset').style.display = 'none';
}

/* ─── Init ───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Select first scenario on load
  selectScenario('flight-refund');
});
