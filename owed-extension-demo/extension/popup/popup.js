/**
 * popup/popup.js  —  Owed popup dashboard.
 * Reads cases from chrome.storage (managed by the background service worker)
 * and renders the live summary.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const cases = await _getCases();
  _render(cases);
});

async function _getCases() {
  return new Promise(resolve => {
    chrome.runtime.sendMessage({ type: 'GET_CASES' }, cases => {
      resolve(cases || []);
    });
  });
}

function _render(cases) {
  const active   = cases.filter(c => c.status === 'pursuing');
  const resolved = cases.filter(c => c.status === 'resolved');

  const recoveredTotal = resolved.reduce((sum, c) => sum + (c.amount || 0), 0);

  // Stats
  document.getElementById('stat-recovered').textContent =
    recoveredTotal > 0 ? `₹${recoveredTotal.toLocaleString('en-IN')}` : '₹0';
  document.getElementById('stat-active').textContent  = active.length;
  document.getElementById('stat-total').textContent   = cases.length;

  // Active list
  const activeList = document.getElementById('case-list-active');
  const emptyActive = document.getElementById('empty-active');
  if (active.length > 0) {
    emptyActive.style.display = 'none';
    active.forEach(c => activeList.appendChild(_caseItem(c)));
  }

  // Resolved list
  const resolvedList = document.getElementById('case-list-resolved');
  const emptyResolved = document.getElementById('empty-resolved');
  if (resolved.length > 0) {
    emptyResolved.style.display = 'none';
    resolved.forEach(c => resolvedList.appendChild(_caseItem(c)));
  }
}

function _caseItem(c) {
  const li = document.createElement('li');
  li.className = 'case-item';

  const dot = document.createElement('div');
  dot.className = `case-dot ${c.status}`;

  const info = document.createElement('div');
  info.className = 'case-info';

  const merchant = document.createElement('div');
  merchant.className = 'case-merchant';
  merchant.textContent = c.merchant;

  const problem = document.createElement('div');
  problem.className = 'case-problem';
  problem.textContent = c.problem;

  info.appendChild(merchant);
  info.appendChild(problem);

  const amount = document.createElement('div');
  amount.className = `case-amount ${c.status}`;
  amount.textContent = `${c.currency || '₹'}${(c.amount || 0).toLocaleString('en-IN')}`;

  li.appendChild(dot);
  li.appendChild(info);
  li.appendChild(amount);
  return li;
}
