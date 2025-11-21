export default function MessageList({ messages }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      {messages.map((msg) => (
        <p key={msg._id}>
          <strong>{msg.user?.username}: </strong> {msg.text}
        </p>
      ))}
    </div>
  );
}
