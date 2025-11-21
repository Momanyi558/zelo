import { useState, useEffect, useRef } from "react";
import { io } from "https://cdn.socket.io/4.7.2/socket.io.esm.min.js";
import { encryptMessage, decryptMessage } from "../utils/encryption.js";
import { fetchMessages, sendMessageAPI } from "../api.js";

export default function ChatRoom({ user, friend }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const socketRef = useRef();
  const messagesEndRef = useRef();

  useEffect(() => {
    socketRef.current = io("http://localhost:5000");
    socketRef.current.emit("joinRoom", { userId: user.user._id, room: friend._id });

    socketRef.current.on("chatMessage", ({ user: sender, message }) => {
      const decrypted = decryptMessage(message);
      setMessages(prev => [...prev, { user: sender, message: decrypted }]);
    });

    return () => socketRef.current.disconnect();
  }, [friend]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const encrypted = encryptMessage(input);
    socketRef.current.emit("chatMessage", { user: user.user.username, message: encrypted, room: friend._id });
    sendMessageAPI({ sender: user.user._id, receiver: friend._id, message: encrypted });
    setMessages(prev => [...prev, { user: user.user.username, message: input }]);
    setInput("");
  };

  return (
    <div className="chat-room">
      <h3>Chatting with {friend.username}</h3>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.user === user.user.username ? "my-msg" : "their-msg"}>
            <strong>{msg.user}:</strong> {msg.message}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
