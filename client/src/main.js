import { io } from "https://cdn.socket.io/4.7.2/socket.io.esm.min.js";

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const chatForm = document.getElementById("chatForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageInput = document.getElementById("message");
const messagesContainer = document.getElementById("messages");

const socket = io("http://localhost:5000");

// ========== AUTH ==========

async function login(username, password) {
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}

async function register(username, password) {
  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}

// LOGIN FORM
loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  const result = await login(username, password);

  if (!result.success) return alert(result.message);

  loginForm.style.display = "none";
  chatForm.style.display = "block";

  socket.emit("joinRoom", { username });

  appendMessage("Logged in as " + username);
});

// REGISTER FORM
registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  const result = await register(username, password);
  alert(result.message);
});

// CHAT FORM
chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const msg = messageInput.value.trim();
  socket.emit("chatMessage", { message: msg });
  appendMessage("You: " + msg);
  messageInput.value = "";
});

// SOCKET MESSAGES
socket.on("chatMessage", ({ user, message }) => {
  appendMessage(`${user}: ${message}`);
});

function appendMessage(msg) {
  const div = document.createElement("div");
  div.textContent = msg;
  messagesContainer.appendChild(div);
}



