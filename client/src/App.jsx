import { useState } from "react";
import AuthForm from "./components/AuthForm.jsx";
import Contacts from "./components/Contacts.jsx";
import ChatRoom from "./components/ChatRoom.jsx";
import AIChat from "./components/AIChat.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [activeFriend, setActiveFriend] = useState(null);
  const [showAI, setShowAI] = useState(false);

  if (!user) {
    return <AuthForm setUser={setUser} />;
  }

  return (
    <div className="app-container">
      <header>
        <h1>Zelo Chat App</h1>
        <button onClick={() => setUser(null)}>Logout</button>
        <button onClick={() => setShowAI(!showAI)}>
          {showAI ? "Close AI Chat" : "AI Assistant"}
        </button>
      </header>

      <div className="main">
        <Contacts user={user} setActiveFriend={setActiveFriend} />
        {activeFriend && <ChatRoom user={user} friend={activeFriend} />}
        {showAI && <AIChat user={user} />}
      </div>
    </div>
  );
}


