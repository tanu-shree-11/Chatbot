
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:4002/bot/v1/message", {
        text: input,
      });

      if (res.status === 200) {
        setMessages((prev) => [
          ...prev,
          { text: res.data.userMessage, sender: "user" },
          { text: res.data.botMessage, sender: "bot" },
        ]);
      }
    } catch (error) {
      console.log("Error sending message:", error);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#111] text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full border-b border-gray-800 bg-black/70 backdrop-blur-lg z-10">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-extrabold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            BotSpoof
          </h1>
          <FaUserCircle size={32} className="cursor-pointer text-gray-300 hover:text-green-400 transition" />
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto pt-20 pb-28 flex justify-center">
        <div className="w-full max-w-3xl px-4 flex flex-col space-y-3">
          {messages.length === 0 ? (
            <div className="text-center text-gray-400 text-lg mt-20">
              👋 Welcome to{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent
            BotSpoof font-semibold">Chatbot</span>.<br />
              Ask me anything!
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 rounded-2xl max-w-[70%] shadow-md transition-all ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white self-end"
                      : "bg-gray-800/80 text-gray-100 self-start"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {/* Typing loader */}
              {loading && (
                <div className="flex items-center space-x-2 bg-gray-700/70 px-4 py-2 rounded-2xl max-w-[40%] self-start">
                  <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-150"></span>
                  <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-300"></span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </main>

      {/* Input Footer */}
      <footer className="fixed bottom-0 left-0 w-full border-t border-gray-800 bg-black/70 backdrop-blur-lg z-10">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center bg-gray-900/90 rounded-full px-4 py-2 shadow-xl">
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 px-2"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              onClick={handleSendMessage}
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:opacity-90 px-5 py-2 rounded-full text-white font-semibold transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "..." : "Send"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Bot;
