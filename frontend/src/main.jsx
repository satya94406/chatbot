import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) {
      alert("Please type a message");
      return;
    }

    const userText = message;
    setMessage("");
    setLoading(true);

    setChats((prev) => [
      ...prev,
      { role: "user", text: userText }
    ]);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userText
        })
      });

      const data = await res.json();

      setChats((prev) => [
        ...prev,
        {
          role: "bot",
          text: data.bot_reply || data.error || "No response"
        }
      ]);
    } catch (error) {
      setChats((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Cannot connect to FastAPI backend. Start backend on port 8000."
        }
      ]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="page">
      <div className="chatBox">
        <h1>Cohere AI Chatbot</h1>
        <p className="subtitle">React frontend + FastAPI backend</p>

        <div className="messages">
          {chats.length === 0 && (
            <div className="empty">
              Ask something like: What is Python?
            </div>
          )}

          {chats.map((chat, index) => (
            <div
              key={index}
              className={chat.role === "user" ? "msg user" : "msg bot"}
            >
              <b>{chat.role === "user" ? "You" : "Bot"}:</b>
              <span>{chat.text}</span>
            </div>
          ))}

          {loading && (
            <div className="msg bot">
              <b>Bot:</b>
              <span>Thinking...</span>
            </div>
          )}
        </div>

        <div className="inputArea">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
          />

          <button onClick={sendMessage} disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
