const API_URL = "http://localhost:5000";

export async function register(userData) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
}

export async function login(userData) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
}

export async function fetchMessages(userId, friendId) {
  const res = await fetch(`${API_URL}/messages?userId=${userId}&friendId=${friendId}`);
  return res.json();
}

export async function sendMessageAPI(msgData) {
  const res = await fetch(`${API_URL}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(msgData),
  });
  return res.json();
}
