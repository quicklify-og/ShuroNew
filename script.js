document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("user-input");
  const sendBtn = document.getElementById("sendBtn");
  const chatBox = document.getElementById("chat-box");
  const typing = document.getElementById("typing");

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    // Show user message
    const userDiv = document.createElement("div");
    userDiv.className = "user-msg";
    userDiv.innerHTML = `<p>${text}</p>`;
    chatBox.appendChild(userDiv);
    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Typing
    typing.style.display = "block";

    try {
      const response = await fetch("api.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();

      typing.style.display = "none";

      // Show AI reply
      const aiDiv = document.createElement("div");
      aiDiv.className = "ai-msg";
      aiDiv.innerHTML = `
        <p>${data.reply}</p>
        <div class="msg-tools">
          <button onclick="navigator.clipboard.writeText(\`${data.reply}\`)">📋 Copy</button>
          <button onclick="regenerate('${text}')">🔄 Regenerate</button>
        </div>
      `;
      chatBox.appendChild(aiDiv);
      chatBox.scrollTop = chatBox.scrollHeight;
    } catch (err) {
      typing.style.display = "none";
      alert("Error: " + err.message);
    }
  }

  window.regenerate = (lastQuery) => {
    input.value = lastQuery;
    sendMessage();
  };

  sendBtn.addEventListener("click", sendMessage);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});