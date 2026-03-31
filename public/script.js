const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const loadingIndicator = document.getElementById('loading');

// Function to add a message to the UI
function addMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message');
  msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);

  // Scroll to bottom
  chatBox.scrollTop = chatBox.scrollHeight;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = userInput.value.trim();

  if (!message) return;

  // 1. Display user message
  addMessage(message, 'user');
  userInput.value = '';

  // 2. Show loading animation
  loadingIndicator.style.display = 'flex';
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    // 3. Send to backend
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (response.ok) {
      // 4. Display bot response
      addMessage(data.reply, 'bot');
    } else {
      addMessage('Error: ' + (data.error || 'Something went wrong'), 'bot');
    }
  } catch (error) {
    addMessage('Error: Could not connect to server.', 'bot');
  } finally {
    // 5. Hide loading animation
    loadingIndicator.style.display = 'none';
  }
});
