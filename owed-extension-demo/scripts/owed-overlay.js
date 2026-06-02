/**
 * owed-overlay.js
 * Controls the Owed extension panel — slide-in, intro, reasoning steps.
 * Exposes window.Overlay for the scenario orchestrator.
 */
window.Overlay = (() => {
  const overlayEl = document.getElementById('owed-overlay');
  const bodyEl    = document.getElementById('overlay-body');

  const _sleep = ms => new Promise(r => setTimeout(r, ms));

  let _yesTriggered = false;
  let _resolveYes   = null;

  /** Slides the panel in from the right edge. */
  function slideIn()  { overlayEl.classList.add('open'); }

  /** Slides the panel back out. */
  function slideOut() { overlayEl.classList.remove('open'); }

  /**
   * Renders the intro ("want me to help?") with Yes / No buttons.
   * Returns a Promise that resolves when Yes is clicked OR autoDelay ms elapse.
   * @param {number} autoDelay  ms before auto-advancing (default 4000)
   */
  /**
   * @param {string}  introHtml  HTML for the intro message (controlled, scenario-supplied)
   * @param {number}  autoDelay  ms before auto-advancing
   */
  function showIntroAndWait(introHtml, autoDelay = 4000) {
    _yesTriggered = false;
    bodyEl.innerHTML = '';

    const intro = document.createElement('div');
    intro.className = 'overlay-intro';

    const text = document.createElement('div');
    text.className = 'overlay-intro-text';
    text.innerHTML = introHtml;

    const actions = document.createElement('div');
    actions.className = 'overlay-actions';

    // Yes button wrapper (holds button + timer bar)
    const yesWrap = document.createElement('div');
    yesWrap.className = 'btn-yes-wrap';

    const yesBtn = document.createElement('button');
    yesBtn.className = 'btn-yes';
    yesBtn.textContent = 'Yes, help me';
    yesBtn.onclick = () => _handleYes();

    const timerBar = document.createElement('div');
    timerBar.className = 'btn-yes-timer';
    // Start the fill animation after a tick so CSS picks it up
    requestAnimationFrame(() => {
      timerBar.style.animationDuration = `${autoDelay}ms`;
      timerBar.classList.add('running');
    });

    yesWrap.appendChild(yesBtn);
    yesWrap.appendChild(timerBar);

    const noBtn = document.createElement('button');
    noBtn.className = 'btn-no';
    noBtn.textContent = 'Not now';
    noBtn.onclick = () => slideOut();

    actions.appendChild(yesWrap);
    actions.appendChild(noBtn);
    intro.appendChild(text);
    intro.appendChild(actions);
    bodyEl.appendChild(intro);

    return new Promise(resolve => {
      _resolveYes = resolve;
      setTimeout(() => _handleYes(), autoDelay);
    });
  }

  function _handleYes() {
    if (_yesTriggered) return;
    _yesTriggered = true;
    if (_resolveYes) { _resolveYes(); _resolveYes = null; }
  }

  /**
   * Runs through the agent reasoning steps one by one with fade-in pauses.
   * Each step: { label, html, letter?, badge?, pauseAfter? }
   */
  async function runReasoningSteps(steps) {
    bodyEl.innerHTML = '';

    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];

      const stepEl = document.createElement('div');
      stepEl.className = 'agent-step';

      const dot     = document.createElement('div');
      dot.className = 'step-dot';

      const content = document.createElement('div');
      content.className = 'step-content';

      const label   = document.createElement('div');
      label.className = 'step-label';
      label.textContent = s.label;

      const textEl  = document.createElement('div');
      textEl.className = 'step-text';
      textEl.innerHTML = s.html; // controlled, not user-supplied

      content.appendChild(label);
      content.appendChild(textEl);

      if (s.letter) {
        const box = document.createElement('div');
        box.className = 'letter-box';
        box.textContent = s.letter; // textContent prevents any injection
        content.appendChild(box);
      }

      if (s.badge) {
        const badge = document.createElement('div');
        badge.className = 'channel-badge';
        badge.textContent = s.badge;
        content.appendChild(badge);
      }

      stepEl.appendChild(dot);
      stepEl.appendChild(content);
      bodyEl.appendChild(stepEl);
      bodyEl.scrollTop = bodyEl.scrollHeight;

      // Allow repaint, then trigger CSS transition
      await _sleep(40);
      stepEl.classList.add('visible');
      bodyEl.scrollTop = bodyEl.scrollHeight;

      if (i < steps.length - 1) {
        await _sleep(s.pauseAfter ?? 2600);
      }
    }
  }

  /** Resets the overlay to its initial hidden state. */
  function reset() {
    slideOut();
    // Wait for slide-out transition before clearing content
    setTimeout(() => { bodyEl.innerHTML = ''; }, 450);
    _yesTriggered = false;
    _resolveYes   = null;
  }

  return { slideIn, slideOut, showIntroAndWait, runReasoningSteps, reset };
})();
