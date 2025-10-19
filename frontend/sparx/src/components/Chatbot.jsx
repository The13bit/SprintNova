"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, X, User } from "lucide-react";
import ReactMarkdown from "react-markdown";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I'm the XIE event assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === "" || isLoading) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Changed the backendUrl to the new Next.js API route
      const backendUrl = "http://127.0.0.1:8000/ask";
      const response = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });

      if (!response.ok) {
        throw new Error(`API error! Status: ${response.status}`);
      }

      const data = await response.json();
      const botMessage = {
        sender: "bot",
        text: data.answer || "I'm sorry, I couldn't process that.",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error fetching from chatbot API:", error);
      const errorMessage = {
        sender: "bot",
        text: "Sorry, I'm having trouble connecting to my brain right now. Please try again later.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      <div
        className={`flex flex-col w-[400px] h-[600px] max-h-[80vh] bg-black/50 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl transition-all duration-300 ease-in-out
        ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            XIE Event Assistant
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 p-6 space-y-4 overflow-y-auto">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.sender === "bot" && (
                <div className="w-8 h-8 rounded-full bg-[#E49B2E]/20 flex-shrink-0 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#E49B2E]" />
                </div>
              )}
              <div
                className={`max-w-xs p-3 rounded-xl ${
                  message.sender === "user"
                    ? "bg-[#E49B2E] text-black rounded-br-none"
                    : "bg-white/10 rounded-bl-none"
                }`}
              >
                <div className="prose prose-sm prose-invert break-words">
                  <ReactMarkdown>{message.text}</ReactMarkdown>
                </div>
              </div>
              {message.sender === "user" && (
                <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-300" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-[#E49B2E]/20 flex-shrink-0 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#E49B2E]" />
              </div>
              <div className="p-3 bg-white/10 rounded-xl rounded-bl-none">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse delay-200"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse delay-400"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="p-4 bg-white/5 border-t border-white/10">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center space-x-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about events..."
              className="flex-1 w-full bg-transparent text-white placeholder-gray-500 border border-white/20 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#E49B2E]/50 transition"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="p-3 bg-[#E49B2E] rounded-xl text-black hover:bg-opacity-90 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
              disabled={isLoading || input.trim() === ""}
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#E49B2E] text-black rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300"
      >
        {isOpen ? <X size={32} /> : <Bot size={32} />}
      </button>
    </div>
  );
};

export default Chatbot;
