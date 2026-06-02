/**
 * background/service-worker.js  —  Owed MV3 background service worker.
 *
 * Responsibilities:
 *  - Maintains the case store in chrome.storage.local
 *  - Receives trigger signals from content scripts
 *  - Updates the toolbar badge count
 *  - (Phase 2+) Will call the Owed backend API for live agent reasoning
 */

const STORAGE_KEY = 'owed_cases';

/* ─── Demo seed data ─────────────────────────────────────────────────────── */
// Pre-seeded so the popup looks live on first install. In production these
// would accumulate from real content-script triggers.
const SEED_CASES = [
  {
    id: 'CASE-001',
    merchant: 'Indigo Airlines',
    amount: 8400,
    currency: '₹',
    status: 'pursuing',
    problem: 'Cash refund denied — flight 6E 1234',
    channel: 'Email',
    createdAt: '2026-05-28',
  },
  {
    id: 'CASE-002',
    merchant: 'FirstBank Credit',
    amount: 2840,
    currency: '₹',
    status: 'resolved',
    problem: 'Duplicate charge — SWIGGY*ORDER',
    channel: 'Chargeback',
    createdAt: '2026-05-20',
  },
];

/* ─── Init ───────────────────────────────────────────────────────────────── */
chrome.runtime.onInstalled.addListener(async () => {
  const existing = await chrome.storage.local.get(STORAGE_KEY);
  if (!existing[STORAGE_KEY]) {
    await chrome.storage.local.set({ [STORAGE_KEY]: SEED_CASES });
  }
  _refreshBadge();
});

/* ─── Message handling (from content scripts) ────────────────────────────── */
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === 'OWED_TRIGGER') {
    _handleTrigger(msg.payload).then(sendResponse);
    return true; // async response
  }
  if (msg.type === 'GET_CASES') {
    _getCases().then(sendResponse);
    return true;
  }
  if (msg.type === 'RESOLVE_CASE') {
    _resolveCase(msg.caseId).then(sendResponse);
    return true;
  }
});

async function _handleTrigger(payload) {
  const cases = await _getCases();
  const newCase = {
    id: `CASE-${String(cases.length + 1).padStart(3, '0')}`,
    merchant: payload.merchant || 'Unknown merchant',
    amount: payload.amount || 0,
    currency: payload.currency || '₹',
    status: 'pursuing',
    problem: payload.problem || 'Refund dispute',
    channel: 'Email',
    createdAt: new Date().toISOString().slice(0, 10),
  };
  cases.push(newCase);
  await chrome.storage.local.set({ [STORAGE_KEY]: cases });
  _refreshBadge();
  return { ok: true, case: newCase };
}

async function _getCases() {
  const data = await chrome.storage.local.get(STORAGE_KEY);
  return data[STORAGE_KEY] || [];
}

async function _resolveCase(caseId) {
  const cases = await _getCases();
  const updated = cases.map(c =>
    c.id === caseId ? { ...c, status: 'resolved' } : c
  );
  await chrome.storage.local.set({ [STORAGE_KEY]: updated });
  _refreshBadge();
  return { ok: true };
}

async function _refreshBadge() {
  const cases = await _getCases();
  const active = cases.filter(c => c.status === 'pursuing').length;
  chrome.action.setBadgeText({ text: active > 0 ? String(active) : '' });
  chrome.action.setBadgeBackgroundColor({ color: '#D4A574' });
}
