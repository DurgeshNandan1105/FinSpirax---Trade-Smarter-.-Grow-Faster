/* eslint-disable */
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../apiConfig";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [username, setUsername] = useState(localStorage.getItem("username") || "Trader");
  const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail") || "user@finspirax.com");
  const [theme, setTheme] = useState(localStorage.getItem("finspirax_theme") || "light");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("/orders")) setSelectedMenu(1);
    else if (location.pathname.includes("/holdings")) setSelectedMenu(2);
    else if (location.pathname.includes("/positions")) setSelectedMenu(3);
    else if (location.pathname.includes("/funds")) setSelectedMenu(4);
    else if (location.pathname.includes("/apps")) setSelectedMenu(5);
    else if (location.pathname.startsWith("/dashboard")) setSelectedMenu(0);
  }, [location.pathname]);

  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark-theme");
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      document.documentElement.setAttribute("data-theme", "light");
    }
    localStorage.setItem("finspirax_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const getPortalUrl = (path = "") => {
    return path;
  };

  useEffect(() => {
    // Check session from backend to display accurate live user details
    const verify = async () => {
      try {
        const { data } = await axios.post(
          `${API_BASE_URL}/`,
          {},
          { withCredentials: true }
        );
        if (data && data.status && data.user) {
          setUsername(data.user);
          localStorage.setItem("username", data.user);
          if (data.email) {
            setUserEmail(data.email);
            localStorage.setItem("userEmail", data.email);
          }
        }
      } catch (err) {
        // Fallback to localStorage
      }
    };
    verify();
  }, []);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setIsProfileDropdownOpen(false);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        `${API_BASE_URL}/logout`,
        {},
        { withCredentials: true }
      );
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("username");
    localStorage.removeItem("userEmail");
    // Redirect to main login page
    window.location.href = "/login";
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const initials = username
    ? username.substring(0, 2).toUpperCase()
    : "FS";

  return (
    <div className="menu-container">
      <Link to="/" onClick={() => handleMenuClick(0)} title="FinSpirax Home">
        <img
          src="logo.png"
          style={{ width: "42px" }}
          alt="FinSpirax Logo"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/media/images/fin.png";
          }}
        />
      </Link>

      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/dashboard"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/dashboard/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/dashboard/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/dashboard/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/dashboard/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/dashboard/apps"
              onClick={() => handleMenuClick(5)}
            >
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>

        <hr />

        {/* Real User Profile Pill */}
        <div className="profile" onClick={handleProfileClick} title="Account Profile">
          <div className="avatar">{initials}</div>
          <p className="username" style={{ textTransform: "uppercase" }}>
            {username}
          </p>
        </div>

        {/* Profile Dropdown Modal */}
        {isProfileDropdownOpen && (
          <div
            className="profile-dropdown"
            style={{
              position: "absolute",
              top: "55px",
              right: "20px",
              width: "270px",
              background: "#ffffff",
              borderRadius: "8px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
              border: "1px solid #e0e0e0",
              zIndex: 1000,
              padding: "16px",
              textAlign: "left",
            }}
          >
            <div style={{ borderBottom: "1px solid #f0f0f0", paddingBottom: "12px", marginBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "#00d2ff",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "14px",
                  }}
                >
                  {initials}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: "14px", fontWeight: "600", color: "#333" }}>
                    {username}
                  </h4>
                  <small style={{ color: "#888", fontSize: "12px" }}>{userEmail}</small>
                </div>
              </div>

              <div style={{ marginTop: "10px" }}>
                <span
                  style={{
                    backgroundColor: "#e6f9ed",
                    color: "#28a745",
                    fontSize: "11px",
                    padding: "3px 8px",
                    borderRadius: "12px",
                    fontWeight: "500",
                  }}
                >
                  ● Active Demat & Trading
                </span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <a
                href={getPortalUrl("/")}
                style={{
                  display: "block",
                  textDecoration: "none",
                  color: "#555",
                  fontSize: "13px",
                  padding: "6px 8px",
                  borderRadius: "4px",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#f5f5f5")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
              >
                🌐 FinSpirax Main Website
              </a>

              <div
                onClick={toggleTheme}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  color: "#555",
                  fontSize: "13px",
                  padding: "6px 8px",
                  borderRadius: "4px",
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#f5f5f5")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                <span>{theme === "dark" ? "☀️ Bright Mode" : "🌙 Dark Mode"}</span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: "600",
                    backgroundColor: "#eef2ff",
                    color: "#4f46e5",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  {theme === "dark" ? "DARK" : "BRIGHT"}
                </span>
              </div>

              <hr style={{ margin: "6px 0", border: "none", borderTop: "1px solid #f0f0f0" }} />

              <button
                onClick={handleLogout}
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  backgroundColor: "#fff0f0",
                  color: "#d9534f",
                  border: "1px solid #ffcccc",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                🚪 Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;

