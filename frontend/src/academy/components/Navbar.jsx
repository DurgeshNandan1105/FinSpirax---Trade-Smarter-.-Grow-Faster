/* eslint-disable */
import React from "react";
import { Sun, Moon, Search, Award, Flame, Zap, ShieldCheck } from "lucide-react";

export default function Navbar({
  activeSection,
  setActiveSection,
  darkMode,
  setDarkMode,
  searchQuery,
  setSearchQuery,
  userStats,
}) {
  const navItems = [
    { id: "roadmap", label: "Roadmap", icon: "🧭" },
    { id: "terminal", label: "Trading Lab", icon: "⚡" },
    { id: "compounding", label: "SIP Calculator", icon: "🧮" },
    { id: "technical", label: "Charts", icon: "📈" },
    { id: "derivatives", label: "F&O Lab", icon: "🚀" },
    { id: "taxation", label: "Taxation", icon: "⚖️" },
    { id: "certification", label: "Certification", icon: "🏆" },
    { id: "glossary", label: "Glossary", icon: "📖" },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Brand Zone with New Official Finspirax Academy Logo */}
        <div
          className="brand-zone"
          onClick={() => setActiveSection("roadmap")}
          title="Finspirax Academy Home"
        >
          <img
            src="/finspirax-academy-logo.png"
            alt="Finspirax Academy — Think Bigger. Grow Faster."
            className="brand-logo-img"
          />
        </div>

        {/* Navigation Tabs */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-tab-btn ${activeSection === item.id ? "active" : ""}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="nav-tab-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Action Tools */}
        <div className="header-right-tools">
          {/* Quick Search */}
          <div className="header-search-wrapper">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="header-search-input"
            />
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Gamification Pills */}
          <div className="user-score-badge">
            <span className="score-pill" title="Daily Streak">
              🔥 <strong>{userStats.streak}</strong>
            </span>
            <span className="score-pill" title="FinCoins">
              🍌 <strong>{userStats.bananas}</strong>
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            className="theme-switch-btn"
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle Light / Dark Mode"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={17} color="#fbbf24" /> : <Moon size={17} color="#64748b" />}
          </button>

          {/* Return to Trading Portal & Home */}
          <a
            href="/"
            style={{
              textDecoration: "none",
              backgroundColor: "rgba(0, 0, 0, 0.05)",
              color: darkMode ? "#e2e8f0" : "#475569",
              fontSize: "12px",
              fontWeight: "600",
              padding: "6px 12px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            title="Go to FinSpirax Home"
          >
            🏠 Home
          </a>

          <a
            href="/dashboard"
            style={{
              textDecoration: "none",
              backgroundColor: "#00d2ff",
              color: "#ffffff",
              fontSize: "12px",
              fontWeight: "600",
              padding: "6px 12px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              boxShadow: "0 2px 6px rgba(0, 210, 255, 0.3)",
            }}
            title="Go to FinSpirax Trading Dashboard"
          >
            📈 Dashboard
          </a>
        </div>
      </div>
    </header>
  );
}

