const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const presetButtons = document.querySelectorAll('.preset-btn');

// Append message to chat box
function appendMessage(sender, text) {
  const div = document.createElement('div');
  div.className = sender === 'user' ? 'user-message' : 'bot-message';
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Send user message to Render backend
async function getBotReply(message) {
  try {
    const response = await fetch("https://disease-backend-mw9z.onrender.com/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, sessionId: "web-user" })
    });

    const data = await response.json();
    return data.answer || "Sorry, no response from server.";
  } catch (error) {
    console.error(error);
    return "Error connecting to backend. Please try again later.";
  }
}

// Send message function
async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  appendMessage('user', message);
  userInput.value = '';

  const reply = await getBotReply(message);
  appendMessage('bot', reply);
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

presetButtons.forEach(btn => btn.addEventListener('click', () => {
  userInput.value = btn.textContent;
  sendMessage();
}));
