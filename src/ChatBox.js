import React, { useState } from 'react';
import axios from 'axios';
import './chatbox.css';

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const getUserData = () => {
    const goals = JSON.parse(localStorage.getItem("goals")) || [];
    const categories = JSON.parse(localStorage.getItem("categories")) || [];
    const income = 40000; // You can fetch dynamically later

    return { income, goals, categories };
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userData = getUserData();

    setMessages(prev => [...prev, { from: "user", text: input }]);

    try {
      const res = await axios.post("http://localhost:3001/ask", {
        message: input,
        userData
      });

      setMessages(prev => [...prev, { from: "bot", text: res.data.reply }]);
    } catch (err) {
      console.error("Chat API Error:", err);
      setMessages(prev => [...prev, {
        from: "bot",
        text: "❌ Something went wrong. Please try again later."
      }]);
    }

    setInput('');
  };

  return (
    <div className="chatbox-wrapper">
      <div className="chat-log">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.from}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask me about your finances..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatBox;
