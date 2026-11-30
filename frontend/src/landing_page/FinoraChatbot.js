/* eslint-disable */
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { API_BASE_URL } from "../apiConfig";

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

  // Hide welcome pill after 12 seconds if not clicked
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
      // Backend Finora Chat endpoint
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

  // Enhanced markdown formatter for headers, bold, code, dividers, and bullet points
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
      {/* =========================================================================
          1. FLOATING LAUNCHER BUBBLE (Fixed Bottom-Right)
         ========================================================================= */}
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
        {/* Welcome Tooltip Pill */}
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
              animation: "fadeIn 0.3s ease",
              maxWidth: "280px",
            }}
          >
            <img
              src="/media/images/finora_avatar.jpg"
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

        {/* Main Floating Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: "60px",
            height: "60px",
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
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            transform: isOpen ? "scale(0.95)" : "scale(1)",
          }}
          title={isOpen ? "Close Finora" : "Open Finora AI Assistant"}
          aria-label="Finora AI Chat"
        >
          {isOpen ? (
            <span style={{ fontSize: "22px", fontWeight: "bold" }}>✕</span>
          ) : (
            <img
              src="/media/images/finora_avatar.jpg"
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

      {/* =========================================================================
          2. CHATBOT WINDOW (Glassmorphic Window)
         ========================================================================= */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "95px",
            right: "25px",
            width: "380px",
            maxWidth: "calc(100vw - 30px)",
            height: "560px",
            maxHeight: "calc(100vh - 120px)",
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            boxShadow: "0 20px 40px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(0, 210, 255, 0.15)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 10000,
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            animation: "slideUp 0.25s ease-out",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #00d2ff 0%, #0369a1 100%)",
              color: "#ffffff",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* Finora Real 3D Avatar Image */}
              <img
                src="/media/images/finora_avatar.jpg"
                alt="Finora AI"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  backgroundColor: "#ffffff",
                }}
              />

              <div>
                <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700", letterSpacing: "0.3px" }}>
                  Finora
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", opacity: 0.9 }}>
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      backgroundColor: "#4ade80",
                      display: "inline-block",
                    }}
                  />
                  <span>Online · FinSpirax AI</span>
                </div>
              </div>
            </div>

            {/* Header Control Buttons */}
            <div style={{ display: "flex", gap: "6px" }}>
              <button
                onClick={clearChat}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "none",
                  borderRadius: "50%",
                  width: "30px",
                  height: "30px",
                  color: "#ffffff",
                  cursor: "pointer",
                  fontSize: "13px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title="Restart Chat"
              >
                🔄
              </button>

              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "none",
                  borderRadius: "50%",
                  width: "30px",
                  height: "30px",
                  color: "#ffffff",
                  cursor: "pointer",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title="Minimize Finora"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            style={{
              flex: 1,
              padding: "16px",
              overflowY: "auto",
              backgroundColor: "#f8fafc",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.map((m) => {
              const isUser = m.sender === "user";
              return (
                <div
                  key={m.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: isUser ? "flex-end" : "flex-start",
                  }}
                >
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
                        src="/media/images/finora_avatar.jpg"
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
                        padding: "12px 14px",
                        borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                        backgroundColor: isUser ? "#0284c7" : "#ffffff",
                        color: isUser ? "#ffffff" : "#1e293b",
                        boxShadow: isUser
                          ? "0 4px 12px rgba(2, 132, 199, 0.25)"
                          : "0 2px 8px rgba(0,0,0,0.04)",
                        border: isUser ? "none" : "1px solid #e2e8f0",
                        textAlign: "left",
                      }}
                    >
                      {isUser ? (
                        <div style={{ fontSize: "13px", lineHeight: "1.4" }}>{m.text}</div>
                      ) : (
                        renderFormattedText(m.text)
                      )}
                    </div>
                  </div>
                  <small style={{ color: "#94a3b8", fontSize: "10px", marginTop: "3px", padding: isUser ? "0 4px" : "0 4px 0 36px" }}>
                    {m.time}
                  </small>
                </div>
              );
            })}

            {/* Pulsating Typing Indicator */}
            {isTyping && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img
                  src="/media/images/finora_avatar.jpg"
                  alt="Finora"
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid #bae6fd",
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 12px", backgroundColor: "#ffffff", borderRadius: "16px", border: "1px solid #e2e8f0", width: "fit-content" }}>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>Finora is thinking</span>
                  <span style={{ animation: "pulse 1s infinite", color: "#00d2ff" }}>●</span>
                  <span style={{ animation: "pulse 1s infinite 0.2s", color: "#00d2ff" }}>●</span>
                  <span style={{ animation: "pulse 1s infinite 0.4s", color: "#00d2ff" }}>●</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Suggestions */}
          {messages.length <= 2 && (
            <div
              style={{
                padding: "8px 12px",
                backgroundColor: "#ffffff",
                borderTop: "1px solid #f1f5f9",
                display: "flex",
                gap: "6px",
                overflowX: "auto",
                whiteSpace: "nowrap",
              }}
            >
              {QUICK_QUESTIONS.slice(0, 3).map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  style={{
                    backgroundColor: "#f0f9ff",
                    color: "#0369a1",
                    border: "1px solid #bae6fd",
                    borderRadius: "14px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    cursor: "pointer",
                    fontWeight: "500",
                    transition: "background 0.2s",
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <div
            style={{
              padding: "12px 14px",
              backgroundColor: "#ffffff",
              borderTop: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <input
              type="text"
              placeholder="Ask Finora about FinSpirax..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={isTyping}
              style={{
                flex: 1,
                border: "1px solid #cbd5e1",
                borderRadius: "24px",
                padding: "9px 16px",
                fontSize: "13px",
                outline: "none",
                backgroundColor: "#f8fafc",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#00d2ff")}
              onBlur={(e) => (e.target.style.borderColor = "#cbd5e1")}
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isTyping}
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: inputMessage.trim() && !isTyping ? "#0284c7" : "#cbd5e1",
                color: "#ffffff",
                border: "none",
                cursor: inputMessage.trim() && !isTyping ? "pointer" : "default",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                transition: "background 0.2s ease",
              }}
              title="Send Message"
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
