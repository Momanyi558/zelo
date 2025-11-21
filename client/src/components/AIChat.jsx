import { useState, useEffect, useRef } from "react";
import { io } from "https://cdn.socket.io/4.7.2/socket.io.esm.min.js";

export default function AIChat({ user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const socketRef = useRef();

  useEffect(() => {
    socketRef.current = io("http://localhost:5000");

    socketRef.current.on("chatMessage", ({ user: sender, message }) => {
      setMessages(prev => [...prev, { user: sender, message }]);
    });

    return () => socketRef.current.disconnect();
  }, []);

  const sendAIMessage = () => {
    if (!input.trim()) return;
    socketRef.current.emit("aiMessage", { prompt: input, room: "AI" });
    setMessages(prev => [...prev, { user: user.user.username, message: input }]);
    setInput("");
  };

  return (
    <div className="ai-chat">
      <h3>ZeloBot 🤖</h3>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.user === user.user.username ? "my-msg" : "ai-msg"}>
            <strong>{msg.user}:</strong> {msg.message}
          </div>
        ))}
      </div>
      <input
        type="text"
        placeholder="Ask ZeloBot..."
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button onClick={sendAIMessage}>Send</button>
    </div>
  );
}
