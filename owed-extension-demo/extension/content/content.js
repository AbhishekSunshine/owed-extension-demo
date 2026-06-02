/**
 * content/content.js  —  Owed content script.
 *
 * Injected into every page. Watches for refusal language in chat interfaces
 * and injects the Owed overlay when a trigger condition is detected.
 *
 * Phase 1 behaviour: pattern-match against known refusal phrases.
 * Phase 2: will use the background worker + Owed backend for smarter detection.
 */

(function () {
  'use strict';

  // Guard: only run once per page
  if (window.__owedInjected) return;
  window.__owedInjected = true;

  /* ─── Trigger patterns ─────────────────────────────────────────────────── */
  // Phrases that indicate a merchant chat has hit a wall on refunds/disputes.
  const TRIGGER_PATTERNS = [
    /cannot process.*refund.*channel/i,
    /unable to process.*cash refund/i,
    /refunds? above.*cannot be processed/i,
    /cash refund.*not available.*chat/i,
    /investigation.*10.{1,5}15.*working days/i,
    /investigation.*15.{1,5}20.*working days/i,
    /unable to refund.*system/i,
    /technically active.*system/i,
    /unable to reverse.*charges/i,
    /travel credit.*only/i,
    /voucher.*only.*option/i,
  ];

  /* ─── Observed text buffer ─────────────────────────────────────────────── */
  let _triggered = false;
  const _seen = new Set();

  function _checkText(text) {
    if (_triggered) return;
    for (const pattern of TRIGGER_PATTERNS) {
      if (pattern.test(text)) {
        _triggered = true;
        _fire(text);
        return;
      }
    }
  }

  /* ─── DOM observer ─────────────────────────────────────────────────────── */
  const observer = new MutationObserver(mutations => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        const text = node.innerText || node.textContent || '';
        if (!_seen.has(text) && text.length > 20) {
          _seen.add(text);
          _checkText(text);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  /* ─── Also scan text already on page (e.g. pre-rendered chat) ──────────── */
  document.addEventListener('DOMContentLoaded', () => {
    _checkText(document.body.innerText);
  });

  /* ─── Trigger: inject overlay and notify background ─────────────────────── */
  function _fire(triggerText) {
    observer.disconnect();

    // Notify background to open/update a case
    chrome.runtime.sendMessage({
      type: 'OWED_TRIGGER',
      payload: {
        merchant: _inferMerchant(),
        problem:  _inferProblem(triggerText),
        amount:   _inferAmount(triggerText),
        currency: '₹',
        url:      window.location.href,
      },
    });

    _injectOverlay();
  }

  /* ─── Helpers: infer context from page ──────────────────────────────────── */
  function _inferMerchant() {
    // Try <title>, og:site_name, or first h1
    const og = document.querySelector('meta[property="og:site_name"]');
    if (og) return og.content;
    const h1 = document.querySelector('h1');
    if (h1) return h1.textContent.trim().slice(0, 40);
    return document.title.slice(0, 40) || 'Merchant';
  }

  function _inferProblem(text) {
    if (/refund/i.test(text))      return 'Refund denied via chat channel';
    if (/duplicate/i.test(text))   return 'Duplicate charge dispute';
    if (/subscription/i.test(text)) return 'Subscription charge after cancellation';
    return 'Dispute — chat channel blocked';
  }

  function _inferAmount(text) {
    // Look for ₹ / Rs. amount in the surrounding text
    const match = text.match(/[₹Rs.]\s*([\d,]+)/);
    if (match) return parseFloat(match[1].replace(/,/g, ''));
    return 0;
  }

  /* ─── Overlay injection ──────────────────────────────────────────────────── */
  function _injectOverlay() {
    // Don't inject on the demo page — it has its own overlay
    if (document.getElementById('owed-overlay')) return;

    const panel = document.createElement('div');
    panel.id = 'owed-ext-panel';
    panel.innerHTML = `
      <div class="owed-ext-header">
        <span class="owed-ext-wordmark">owed</span>
        <button class="owed-ext-close" id="owedClose">✕</button>
      </div>
      <div class="owed-ext-body">
        <p class="owed-ext-intro">
          I noticed this chat can't resolve your issue.
          Want me to take it from here?
        </p>
        <div class="owed-ext-actions">
          <button class="owed-ext-yes" id="owedYes">Yes, help me</button>
          <button class="owed-ext-no"  id="owedNo">Not now</button>
        </div>
        <div class="owed-ext-steps" id="owedSteps" style="display:none"></div>
      </div>
    `;
    document.body.appendChild(panel);

    // Animate in
    requestAnimationFrame(() => panel.classList.add('owed-ext-open'));

    document.getElementById('owedClose').onclick = () => panel.remove();
    document.getElementById('owedNo').onclick    = () => panel.remove();
    document.getElementById('owedYes').onclick   = () => _showSteps(panel);
  }

  function _showSteps(panel) {
    panel.querySelector('.owed-ext-actions').style.display = 'none';
    panel.querySelector('.owed-ext-intro').style.display   = 'none';
    const steps = panel.querySelector('#owedSteps');
    steps.style.display = 'block';

    const items = [
      { label: 'Reading case',    text: 'Analysing chat transcript — identifying merchant, amount, and channel block.' },
      { label: 'Rule found',      text: 'Applicable consumer protection regulation identified.' },
      { label: 'Channel switch',  text: 'Switching to email — drafting formal dispute letter.' },
      { label: 'Done',            text: 'Letter ready. Case tracking active in your Owed dashboard.' },
    ];

    let i = 0;
    const tick = () => {
      if (i >= items.length) return;
      const el = document.createElement('div');
      el.className = 'owed-ext-step';
      el.innerHTML = `<span class="owed-ext-dot"></span><div>
        <div class="owed-ext-step-label">${items[i].label}</div>
        <div class="owed-ext-step-text">${items[i].text}</div>
      </div>`;
      steps.appendChild(el);
      requestAnimationFrame(() => el.classList.add('owed-ext-step-in'));
      i++;
      if (i < items.length) setTimeout(tick, 2200);
    };
    setTimeout(tick, 300);
  }

})();
