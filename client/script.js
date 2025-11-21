import { encryptMessage, decryptMessage } from "./utils/encryption.js";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

window.addEventListener("DOMContentLoaded", () => {
  const loginScreen = document.getElementById("login-screen");
  const chatScreen = document.getElementById("chat-screen");
  const usernameInput = document.getElementById("username");
  const roomInput = document.getElementById("room");
  const enterBtn = document.getElementById("enter-chat");
  const logoutBtn = document.getElementById("logout");

  const messages = document.getElementById("messages");
  const usersList = document.getElementById("users");
  const messageInput = document.getElementById("message-input");
  const sendBtn = document.getElementById("send-btn");
  const typingDiv = document.getElementById("typing");
  const fileInput = document.getElementById("file-input");

  let username = "";
  let room = "";
  let typingTimeout;

  // Join chat
  enterBtn.onclick = () => {
    username = usernameInput.value.trim();
    room = roomInput.value.trim();
    if (!username || !room) return alert("Enter username and room!");

    loginScreen.classList.add("hidden");
    chatScreen.classList.remove("hidden");
    document.getElementById("room-name").innerText = room;

    socket.emit("join", { username, room });
  };

  // Typing
  messageInput.addEventListener("input", () => {
    socket.emit("typing", { username, room });
  });

  // Send message
  sendBtn.onclick = sendMessage;
  messageInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function sendMessage() {
    const msg = messageInput.value.trim();
    if (!msg) return;

    const encrypted = encryptMessage(msg);
    socket.emit("chatMessage", { user: username, message: encrypted, room });

    appendMessage(msg, true);
    messageInput.value = "";
  }

  // Receive messages
  socket.on("chatMessage", ({ user, message }) => {
    const decrypted = decryptMessage(message);
    appendMessage(`${user}: ${decrypted}`, user === username);
  });

  // Typing indicator
  socket.on("typing", (user) => {
    typingDiv.innerText = `${user} is typing...`;
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => (typingDiv.innerText = ""), 1500);
  });

  // Online users
  socket.on("userList", (users) => {
    usersList.innerHTML = "";
    users.forEach((u) => {
      const li = document.createElement("li");
      li.textContent = u.username;
      usersList.appendChild(li);
    });
  });

  // AI bot
  const aiBtn = document.createElement("button");
  aiBtn.textContent = "Ask ZeloBot 🤖";
  aiBtn.onclick = () => {
    const promptText = prompt("Ask ZeloBot something:");
    if (!promptText) return;
    socket.emit("aiMessage", { prompt: promptText, room });
  };
  document.querySelector(".input-area").appendChild(aiBtn);

  // Logout
  logoutBtn.onclick = () => window.location.reload();

  // File upload
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    socket.emit("chatMessage", { user: username, message: `[file] ${file.name}`, room });
  });

  // Kicked by admin
  socket.on("kicked", () => {
    alert("You were removed by admin!");
    window.location.reload();
  });

  function appendMessage(msg, self) {
    const li = document.createElement("li");
    li.textContent = msg;
    if (self) li.classList.add("self");
    messages.appendChild(li);
    messages.scrollTop = messages.scrollHeight;
  }
});
