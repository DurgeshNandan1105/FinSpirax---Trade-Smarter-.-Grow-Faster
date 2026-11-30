/* eslint-disable */
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../apiConfig";

const QUICK_QUESTIONS = [
  "🎓 What is Finspirax Academy?",
  "⚡ How to use Connect API?",
  "💰 How do I add or withdraw funds?",
  "🏷️ What are your brokerage charges?",
  "💼 What are Smallcase baskets?",
  "🔐 How does 2-Step OTP signup work?",
];

const FinoraChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomeTooltip, setShowWelcomeTooltip] = useState(true);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "finora",
      text: "👋 **Hi there! I'm Finora**, your official FinSpirax AI Assistant.\n\nFeel free to ask me anything about our **Trading Dashboard**, **Finspirax Academy**, **Connect APIs**, **Funds**, or **Pricing**!",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setShowWelcomeTooltip(false);
    }
  }, [messages, isOpen]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcomeTooltip(false);
    }, 12000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = async (textToSend) => {
    const message = textToSend || inputMessage;
    if (!message.trim() || isTyping) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/api/finora/chat`,
        {
          message: userMsg.text,
          history: messages.slice(-4),
        },
        { withCredentials: true }
      );

      const finoraReply = {
        id: Date.now() + 1,
        sender: "finora",
        text: data.reply || "I am here to guide you through FinSpirax. Ask me about any feature!",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, finoraReply]);
    } catch (err) {
      console.error("Finora query error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "finora",
          text: "I experienced a brief connection glitch. FinSpirax services are fully active—please feel free to try again!",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        sender: "finora",
        text: "✨ Chat refreshed! How can I assist you with FinSpirax right now?",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  const renderFormattedText = (rawText) => {
    const lines = rawText.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return <div key={idx} style={{ height: "4px" }} />;
      }
      if (trimmed.startsWith("### ")) {
        return (
          <h5 key={idx} style={{ margin: "8px 0 4px 0", fontSize: "14px", fontWeight: "700", color: "#0284c7" }}>
            {trimmed.replace("### ", "")}
          </h5>
        );
      }
      if (trimmed.startsWith("#### ")) {
        return (
          <h6 key={idx} style={{ margin: "6px 0 3px 0", fontSize: "12px", fontWeight: "700", color: "#0369a1", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {trimmed.replace("#### ", "")}
          </h6>
        );
      }
      if (trimmed === "---") {
        return <hr key={idx} style={{ border: "none", borderTop: "1px solid #e2e8f0", margin: "8px 0" }} />;
      }
      if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        return (
          <div key={idx} style={{ display: "flex", gap: "6px", margin: "2px 0", fontSize: "13px" }}>
            <span style={{ color: "#00d2ff", fontWeight: "bold" }}>•</span>
            <span style={{ flex: 1 }}>{renderInlineStyles(trimmed.slice(2))}</span>
          </div>
        );
      }
      // Numbered list items
      const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (numMatch) {
        return (
          <div key={idx} style={{ display: "flex", gap: "6px", margin: "2px 0", fontSize: "13px" }}>
            <span style={{ color: "#0284c7", fontWeight: "600", minWidth: "16px" }}>{numMatch[1]}.</span>
            <span style={{ flex: 1 }}>{renderInlineStyles(numMatch[2])}</span>
          </div>
        );
      }
      if (trimmed.startsWith("```")) {
        return null;
      }
      return (
        <p key={idx} style={{ margin: "3px 0", fontSize: "13px", lineHeight: "1.5" }}>
          {renderInlineStyles(trimmed)}
        </p>
      );
    });
  };

  const renderInlineStyles = (str) => {
    // Replace **bold**, `code`, and *italic*
    const parts = str.split(/(\*\*.*?\*\*|\`.*?\`|\*[^*]+?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} style={{ color: "inherit", fontWeight: "600" }}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={i}
            style={{
              backgroundColor: "rgba(0,0,0,0.06)",
              color: "#0369a1",
              padding: "2px 5px",
              borderRadius: "4px",
              fontSize: "12px",
              fontFamily: "monospace",
              fontWeight: "600",
            }}
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) {
        return <em key={i} style={{ fontStyle: "italic", opacity: 0.9 }}>{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  return (
    <>
      {/* Floating Launcher Bubble */}
      <div
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {showWelcomeTooltip && !isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            style={{
              backgroundColor: "#ffffff",
              color: "#1e293b",
              padding: "10px 16px",
              borderRadius: "20px 20px 4px 20px",
              boxShadow: "0 8px 24px rgba(0, 210, 255, 0.25)",
              border: "1px solid #bae6fd",
              marginBottom: "12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              maxWidth: "280px",
            }}
          >
            <img
              src="/finora_avatar.jpg"
              alt="Finora"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #bae6fd",
                boxShadow: "0 2px 6px rgba(0, 210, 255, 0.3)",
              }}
            />
            <div style={{ fontSize: "12px", lineHeight: "1.4" }}>
              <strong>Chat with Finora!</strong>
              <div style={{ color: "#64748b" }}>Ask anything about FinSpirax</div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowWelcomeTooltip(false);
              }}
              style={{
                border: "none",
                background: "transparent",
                color: "#94a3b8",
                fontSize: "14px",
                cursor: "pointer",
                padding: "2px",
              }}
            >
              ✕
            </button>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #00d2ff 0%, #0284c7 100%)",
            border: "2px solid #ffffff",
            boxShadow: isOpen
              ? "0 4px 15px rgba(0,0,0,0.2)"
              : "0 8px 25px rgba(0, 210, 255, 0.45)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            padding: 0,
            overflow: "hidden",
            transition: "transform 0.2s ease",
            transform: isOpen ? "scale(0.95)" : "scale(1)",
          }}
          title="Finora AI Assistant"
        >
          {isOpen ? (
            <span style={{ fontSize: "20px", fontWeight: "bold" }}>✕</span>
          ) : (
            <img
              src="/finora_avatar.jpg"
              alt="Finora AI"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          )}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "25px",
            width: "375px",
            maxWidth: "calc(100vw - 30px)",
            height: "540px",
            maxHeight: "calc(100vh - 120px)",
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            boxShadow: "0 20px 40px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(0, 210, 255, 0.15)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 10000,
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #00d2ff 0%, #0369a1 100%)",
              color: "#ffffff",
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src="/finora_avatar.jpg"
                alt="Finora AI"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                  backgroundColor: "#ffffff",
                }}
              />

              <div>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "700" }}>
                  Finora
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", opacity: 0.9 }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#4ade80", display: "inline-block" }} />
                  <span>Online · FinSpirax AI</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "6px" }}>
              <button
                onClick={clearChat}
                style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "50%", width: "28px", height: "28px", color: "#fff", cursor: "pointer", fontSize: "12px" }}
                title="Restart"
              >
                🔄
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "50%", width: "28px", height: "28px", color: "#fff", cursor: "pointer", fontSize: "13px" }}
                title="Close"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "14px",
              overflowY: "auto",
              backgroundColor: "#f8fafc",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {messages.map((m) => {
              const isUser = m.sender === "user";
              return (
                <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: isUser ? "flex-end" : "flex-start" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: "8px",
                      maxWidth: "88%",
                    }}
                  >
                    {!isUser && (
                      <img
                        src="/finora_avatar.jpg"
                        alt="Finora"
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          marginBottom: "4px",
                          border: "1px solid #bae6fd",
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <div
                      className={isUser ? "finora-user-message" : "finora-chat-message"}
                      style={{
                        padding: "10px 14px",
                        borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                        backgroundColor: isUser ? "#0284c7" : "#ffffff",
                        color: isUser ? "#ffffff" : "#1e293b",
                        border: isUser ? "none" : "1px solid #e2e8f0",
                        textAlign: "left",
                      }}
                    >
                      {isUser ? <div style={{ fontSize: "13px" }}>{m.text}</div> : renderFormattedText(m.text)}
                    </div>
                  </div>
                  <small style={{ color: "#94a3b8", fontSize: "10px", marginTop: "2px", padding: isUser ? "0 4px" : "0 4px 0 36px" }}>{m.time}</small>
                </div>
              );
            })}

            {isTyping && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img
                  src="/finora_avatar.jpg"
                  alt="Finora"
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid #bae6fd",
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "6px 10px", backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e2e8f0", width: "fit-content", fontSize: "11px", color: "#64748b" }}>
                  <span>Finora is answering</span>
                  <span style={{ color: "#00d2ff" }}>●</span>
                  <span style={{ color: "#00d2ff" }}>●</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "10px 12px", backgroundColor: "#ffffff", borderTop: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "8px" }}>
            <input
              type="text"
              placeholder="Ask Finora about trading, funds..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={isTyping}
              style={{ flex: 1, border: "1px solid #cbd5e1", borderRadius: "20px", padding: "8px 14px", fontSize: "13px", outline: "none", backgroundColor: "#f8fafc" }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isTyping}
              style={{ width: "34px", height: "34px", borderRadius: "50%", background: inputMessage.trim() && !isTyping ? "#0284c7" : "#cbd5e1", color: "#fff", border: "none", cursor: inputMessage.trim() && !isTyping ? "pointer" : "default" }}
            >
              ➔
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FinoraChatbot;

