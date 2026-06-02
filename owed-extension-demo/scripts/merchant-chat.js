/**
 * merchant-chat.js
 * Renders the airline chatbot conversation.
 * Exposes window.Chat for the scenario orchestrator.
 */
window.Chat = (() => {
  const messagesEl = document.getElementById('chat-messages');
  let _typingEl = null;

  const _sleep = ms => new Promise(r => setTimeout(r, ms));

  function _scrollBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function _makeAvatar(role) {
    const el = document.createElement('div');
    el.className = 'message-avatar';
    el.textContent = role === 'bot' ? 'IA' : 'You';
    return el;
  }

  /** Types out a user message character by character. Returns Promise. */
  async function addUserMessage(text) {
    const wrap   = document.createElement('div');
    wrap.className = 'message user';
    const avatar = _makeAvatar('user');
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = '';
    wrap.appendChild(avatar);
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    _scrollBottom();

    for (const ch of text) {
      bubble.textContent += ch;
      await _sleep(30);
      _scrollBottom();
    }
  }

  /** Shows the animated three-dot typing indicator. */
  function showTyping() {
    if (_typingEl) return;
    _typingEl = document.createElement('div');
    _typingEl.className = 'typing-indicator';

    const avatar      = _makeAvatar('bot');
    const typingBubble = document.createElement('div');
    typingBubble.className = 'typing-bubble';
    for (let i = 0; i < 3; i++) {
      const dot = document.createElement('div');
      dot.className = 'typing-dot';
      typingBubble.appendChild(dot);
    }
    _typingEl.appendChild(avatar);
    _typingEl.appendChild(typingBubble);
    messagesEl.appendChild(_typingEl);
    _scrollBottom();
  }

  /** Removes the typing indicator. */
  function hideTyping() {
    if (_typingEl) { _typingEl.remove(); _typingEl = null; }
  }

  /**
   * Removes the typing indicator then typewriters the bot message.
   * @param {string} text
   * @param {number} [speed=19] ms per character
   */
  async function addBotMessage(text, speed = 19) {
    hideTyping();
    const wrap   = document.createElement('div');
    wrap.className = 'message bot';
    const avatar = _makeAvatar('bot');
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = '';
    wrap.appendChild(avatar);
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    _scrollBottom();

    for (const ch of text) {
      bubble.textContent += ch;
      await _sleep(speed);
      _scrollBottom();
    }
  }

  /** Clears all messages and resets state. */
  function clear() {
    messagesEl.innerHTML = '';
    _typingEl = null;
  }

  return { addUserMessage, showTyping, hideTyping, addBotMessage, clear };
})();
