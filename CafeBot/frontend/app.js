// CafeBot frontend logic

(function () {
  const widget = document.querySelector('.chat-widget');
  const toggle = document.getElementById('chatToggle');
  const closeBtn = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  const chatWindow = document.getElementById('chatWindow');

  const FALLBACK_REPLY = "Sorry, I'm having trouble connecting right now. Please try again in a moment.";
  let conversationHistory = [];

  function addBubble(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble ' + sender;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function showTypingIndicator() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot chat-typing';
    bubble.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function setOpen(open) {
    widget.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    chatWindow.setAttribute('aria-hidden', String(!open));
    if (open) {
      input.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(!widget.classList.contains('open'));
  });

  closeBtn.addEventListener('click', function () {
    setOpen(false);
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addBubble(text, 'user');
    input.value = '';

    const typingBubble = showTypingIndicator();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, conversationHistory: conversationHistory.slice(-10) }),
      });
      if (!res.ok) throw new Error('Request failed with status ' + res.status);
      const data = await res.json();
      typingBubble.remove();
      addBubble(data.reply || FALLBACK_REPLY, 'bot');
      conversationHistory = data.conversationHistory || conversationHistory;
    } catch (err) {
      typingBubble.remove();
      addBubble(FALLBACK_REPLY, 'bot');
    }
  });
})();
