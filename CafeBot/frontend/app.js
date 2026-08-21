// CafeBot frontend logic

(function () {
  const widget = document.querySelector('.chat-widget');
  const toggle = document.getElementById('chatToggle');
  const closeBtn = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  const chatWindow = document.getElementById('chatWindow');

  const MOCK_REPLY = "Hi! I'm CafeBot. My AI brain isn't connected yet.";

  function addBubble(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble ' + sender;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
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

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addBubble(text, 'user');
    input.value = '';
    setTimeout(function () {
      addBubble(MOCK_REPLY, 'bot');
    }, 400);
  });
})();
