import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Navbar() {
  const [user, setUser] = useState(null);
  const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail") || "durgeshnandan748@gmail.com");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("finspirax_theme") || "light");
  const navigate = useNavigate();

  // Apply Theme (Dark vs Bright) across entire page
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      document.body.classList.add("dark-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      document.body.classList.remove("dark-theme");
    }
    localStorage.setItem("finspirax_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest("#userProfileDropdownContainer")) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  useEffect(() => {
    // 1. Check localStorage for fast UI rendering
    const storedUser = localStorage.getItem("username");
    if (storedUser) {
      setUser(storedUser);
    }
    const storedEmail = localStorage.getItem("userEmail");
    if (storedEmail) {
      setUserEmail(storedEmail);
    }

    // 2. Validate with backend session verification
    const verifyUser = async () => {
      try {
        const { data } = await axios.post(
          "http://localhost:3002/",
          {},
          { withCredentials: true }
        );
        if (data && data.status && data.user) {
          setUser(data.user);
          localStorage.setItem("username", data.user);
          if (data.email) {
            setUserEmail(data.email);
            localStorage.setItem("userEmail", data.email);
          }
        } else {
          setUser(null);
          localStorage.removeItem("username");
          localStorage.removeItem("userEmail");
        }
      } catch (err) {
        // Fallback to localStorage
      }
    };

    verifyUser();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3002/logout",
        {},
        { withCredentials: true }
      );
    } catch (e) {
      console.error("Logout error", e);
    }
    localStorage.removeItem("username");
    localStorage.removeItem("userEmail");
    setUser(null);
    setIsProfileOpen(false);
    navigate("/signup");
  };

  const handleDashboardClick = (e) => {
    e.preventDefault();
    const currentPort = window.location.port;
    const targetPort = currentPort === "3000" ? "3001" : "3000";
    const targetUrl = `${window.location.protocol}//${window.location.hostname}:${targetPort}`;

    if (!user && !localStorage.getItem("username")) {
      navigate("/signup");
    } else {
      window.location.href = targetUrl;
    }
  };

  const handleAcademyClick = (e) => {
    e.preventDefault();
    if (!user && !localStorage.getItem("username")) {
      navigate("/signup");
    } else {
      window.open("http://localhost:5173", "_blank");
    }
  };

  const initials = user ? user.substring(0, 2).toUpperCase() : "DU";

  return (
    <nav
      className={`navbar navbar-expand-lg border-bottom sticky-top shadow-sm ${
        theme === "dark" ? "navbar-dark bg-dark-theme" : "navbar-light bg-white"
      }`}
      style={{
        backgroundColor: theme === "dark" ? "#1e293b" : "#FFFFFF",
        borderColor: theme === "dark" ? "#334155" : "#e2e8f0",
        transition: "background-color 0.3s ease, border-color 0.3s ease",
      }}
    >
      <div className="container p-2">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src="/media/images/FinSpirax.png" width="160" alt="FinSpirax Logo" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-2">
            <li className="nav-item">
              <Link
                className={`nav-link ${theme === "dark" ? "text-light" : "text-secondary"}`}
                to="/about"
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${theme === "dark" ? "text-light" : "text-secondary"}`}
                to="/product"
              >
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${theme === "dark" ? "text-light" : "text-secondary"}`}
                to="/pricing"
              >
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${theme === "dark" ? "text-light" : "text-secondary"}`}
                to="/support"
              >
                Support
              </Link>
            </li>

            {/* Dashboard Link - Styled identically to Products and Pricing */}
            <li className="nav-item">
              <a
                href="#dashboard"
                onClick={handleDashboardClick}
                className={`nav-link ${theme === "dark" ? "text-light" : "text-secondary"}`}
                style={{ cursor: "pointer" }}
                title={user ? "Open Trading Dashboard" : "Sign in to access Dashboard"}
              >
                Dashboard
              </a>
            </li>

            {/* Finspirax Academy Link - Styled identically to Dashboard */}
            <li className="nav-item">
              <a
                href="#academy"
                onClick={handleAcademyClick}
                className={`nav-link ${theme === "dark" ? "text-light" : "text-secondary"}`}
                style={{ cursor: "pointer" }}
                title={user ? "Open Finspirax Academy" : "Sign in to access Academy"}
              >
                Finspirax Academy
              </a>
            </li>

            {/* Dark / Bright Mode Toggle Button */}
            <li className="nav-item ms-lg-1">
              <button
                onClick={toggleTheme}
                className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "36px",
                  height: "36px",
                  backgroundColor: theme === "dark" ? "#334155" : "#f1f5f9",
                  color: theme === "dark" ? "#facc15" : "#475569",
                  border: "1px solid " + (theme === "dark" ? "#475569" : "#e2e8f0"),
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                title={theme === "dark" ? "Switch to Bright Mode" : "Switch to Dark Mode"}
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            </li>

            {/* Dynamic Auth State: Profile Pill with Inside Logout */}
            {user ? (
              <li className="nav-item ms-lg-2" id="userProfileDropdownContainer" style={{ position: "relative" }}>
                {/* User Pill Button (Click to toggle profile dropdown) */}
                <div
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="d-flex align-items-center gap-2 py-1 px-2 rounded-pill shadow-sm"
                  style={{
                    cursor: "pointer",
                    backgroundColor: theme === "dark" ? "#334155" : "#f8fafc",
                    border: "1px solid " + (theme === "dark" ? "#475569" : "#e2e8f0"),
                    userSelect: "none",
                    transition: "all 0.2s ease",
                  }}
                  title="Account Options"
                >
                  <div
                    className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold shadow-sm"
                    style={{
                      width: "32px",
                      height: "32px",
                      backgroundColor: "#00d2ff",
                      fontSize: "13px",
                    }}
                  >
                    {initials}
                  </div>
                  <span
                    className="fw-semibold fs-6"
                    style={{ color: theme === "dark" ? "#f8fafc" : "#1e293b" }}
                  >
                    {user}
                  </span>
                  <span style={{ fontSize: "10px", color: theme === "dark" ? "#94a3b8" : "#888", marginLeft: "2px" }}>
                    {isProfileOpen ? "▲" : "▼"}
                  </span>
                </div>

                {/* Profile Dropdown Popover */}
                {isProfileOpen && (
                  <div
                    className="profile-dropdown-menu shadow-lg"
                    style={{
                      position: "absolute",
                      top: "46px",
                      right: "0",
                      width: "275px",
                      backgroundColor: theme === "dark" ? "#1e293b" : "#ffffff",
                      color: theme === "dark" ? "#f8fafc" : "#1e293b",
                      borderRadius: "12px",
                      border: "1px solid " + (theme === "dark" ? "#334155" : "#e2e8f0"),
                      padding: "16px",
                      zIndex: 1050,
                      textAlign: "left",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
                    }}
                  >
                    {/* User Header */}
                    <div
                      style={{
                        borderBottom: "1px solid " + (theme === "dark" ? "#334155" : "#f1f5f9"),
                        paddingBottom: "12px",
                        marginBottom: "12px",
                      }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div
                          className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                          style={{
                            width: "40px",
                            height: "40px",
                            backgroundColor: "#00d2ff",
                            fontSize: "15px",
                          }}
                        >
                          {initials}
                        </div>
                        <div style={{ overflow: "hidden" }}>
                          <div
                            className="fw-bold"
                            style={{
                              fontSize: "14px",
                              color: theme === "dark" ? "#ffffff" : "#0f172a",
                            }}
                          >
                            {user}
                          </div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: theme === "dark" ? "#94a3b8" : "#64748b",
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                              whiteSpace: "nowrap",
                              maxWidth: "180px",
                            }}
                          >
                            {userEmail}
                          </div>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span
                          style={{
                            backgroundColor: theme === "dark" ? "rgba(34, 197, 94, 0.2)" : "#e6f9ed",
                            color: theme === "dark" ? "#4ade80" : "#16a34a",
                            fontSize: "11px",
                            padding: "3px 8px",
                            borderRadius: "12px",
                            fontWeight: "600",
                          }}
                        >
                          ● Active Demat & Trading
                        </span>
                      </div>
                    </div>

                    {/* Quick navigation */}
                    <div className="d-flex flex-column gap-1 mb-2">
                      <a
                        href="#dashboard"
                        onClick={(e) => {
                          setIsProfileOpen(false);
                          handleDashboardClick(e);
                        }}
                        className="py-2 px-2 rounded text-decoration-none d-flex align-items-center gap-2"
                        style={{
                          color: theme === "dark" ? "#e2e8f0" : "#334155",
                          fontSize: "13px",
                          transition: "background 0.2s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = theme === "dark" ? "#334155" : "#f8fafc")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                      >
                        📊 <span>Trading Dashboard</span>
                      </a>

                      <a
                        href="#academy"
                        onClick={(e) => {
                          setIsProfileOpen(false);
                          handleAcademyClick(e);
                        }}
                        className="py-2 px-2 rounded text-decoration-none d-flex align-items-center gap-2"
                        style={{
                          color: theme === "dark" ? "#e2e8f0" : "#334155",
                          fontSize: "13px",
                          transition: "background 0.2s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = theme === "dark" ? "#334155" : "#f8fafc")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                      >
                        🎓 <span>Finspirax Academy</span>
                      </a>

                      {/* Theme toggle row */}
                      <div
                        onClick={toggleTheme}
                        className="py-2 px-2 rounded d-flex align-items-center justify-content-between"
                        style={{
                          color: theme === "dark" ? "#e2e8f0" : "#334155",
                          fontSize: "13px",
                          cursor: "pointer",
                          transition: "background 0.2s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = theme === "dark" ? "#334155" : "#f8fafc")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                      >
                        <span>{theme === "dark" ? "☀️ Bright Mode" : "🌙 Dark Mode"}</span>
                        <span
                          style={{
                            fontSize: "11px",
                            backgroundColor: theme === "dark" ? "#334155" : "#f1f5f9",
                            padding: "2px 8px",
                            borderRadius: "12px",
                            color: theme === "dark" ? "#facc15" : "#64748b",
                            fontWeight: "600",
                          }}
                        >
                          {theme === "dark" ? "DARK" : "BRIGHT"}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        borderTop: "1px solid " + (theme === "dark" ? "#334155" : "#f1f5f9"),
                        paddingTop: "10px",
                      }}
                    >
                      {/* Logout Button INSIDE Profile Menu */}
                      <button
                        onClick={handleLogout}
                        className="btn w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                        style={{
                          backgroundColor: theme === "dark" ? "rgba(239, 68, 68, 0.15)" : "#fff0f0",
                          color: theme === "dark" ? "#f87171" : "#dc2626",
                          border: "1px solid " + (theme === "dark" ? "rgba(239, 68, 68, 0.3)" : "#fecaca"),
                          borderRadius: "8px",
                          fontSize: "13px",
                          fontWeight: "600",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <i className="fa-solid fa-arrow-right-from-bracket"></i>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ) : (
              <li className="nav-item ms-lg-2">
                <Link
                  className="btn btn-sm text-secondary fw-semibold"
                  to="/login"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
