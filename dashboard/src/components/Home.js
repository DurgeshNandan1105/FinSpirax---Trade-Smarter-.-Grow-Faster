import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import FinoraChatbot from "./FinoraChatbot";

const Home = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(null); // null = checking, true, false
  const [username, setUsername] = useState(localStorage.getItem("username") || "");

  // Dynamically resolve the main portal URL (if dashboard is on 3000, portal is 3001; if dashboard is 3001, portal is 3000)
  const getPortalUrl = (path = "") => {
    const currentPort = window.location.port;
    const portalPort = currentPort === "3000" ? "3001" : "3000";
    return `${window.location.protocol}//${window.location.hostname}:${portalPort}${path}`;
  };

  useEffect(() => {
    const verifyAuth = async () => {
      const localUser = localStorage.getItem("username");

      try {
        const { data } = await axios.post(
          "http://localhost:3002/",
          {},
          { withCredentials: true }
        );

        if (data && data.status && data.user) {
          setIsAuthenticated(true);
          setUsername(data.user);
          localStorage.setItem("username", data.user);
          if (data.email) localStorage.setItem("userEmail", data.email);
        } else {
          // If token not valid or missing
          if (localUser) {
            setIsAuthenticated(true);
            setUsername(localUser);
          } else {
            setIsAuthenticated(false);
          }
        }
      } catch (err) {
        // Fallback to local storage if backend offline
        if (localUser) {
          setIsAuthenticated(true);
          setUsername(localUser);
        } else {
          setIsAuthenticated(false);
        }
      }
    };

    verifyAuth();
  }, []);

  if (isAuthenticated === null) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontFamily: "sans-serif",
          backgroundColor: "#fafafa",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "24px", color: "#4184f3", fontWeight: "600" }}>
            FinSpirax
          </h2>
          <p style={{ color: "#777", fontSize: "14px" }}>
            Verifying secure session...
          </p>
        </div>
      </div>
    );
  }

  // Not signed in: show authentication required gate
  if (isAuthenticated === false) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f4f5f7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            padding: "44px 36px",
            borderRadius: "12px",
            boxShadow: "0 12px 35px rgba(0,0,0,0.08)",
            maxWidth: "420px",
            width: "100%",
            textAlign: "center",
            border: "1px solid #e5e7eb",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              backgroundColor: "#e8f0fe",
              color: "#1a73e8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              margin: "0 auto 20px auto",
            }}
          >
            🔒
          </div>

          <h2
            style={{
              fontSize: "22px",
              color: "#1f2937",
              fontWeight: "600",
              marginBottom: "8px",
            }}
          >
            Sign In Required
          </h2>

          <p
            style={{
              color: "#6b7280",
              fontSize: "14px",
              lineHeight: "1.5",
              marginBottom: "28px",
            }}
          >
            To access your live trading dashboard, execute orders, and manage funds,
            please sign in with your FinSpirax credentials.
          </p>

          <a
            href={getPortalUrl("/login")}
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              backgroundColor: "#4184f3",
              color: "#ffffff",
              textDecoration: "none",
              borderRadius: "6px",
              fontWeight: "600",
              fontSize: "15px",
              marginBottom: "12px",
              boxSizing: "border-box",
            }}
          >
            Log In to Account
          </a>

          <a
            href={getPortalUrl("/signup")}
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              backgroundColor: "#f3f4f6",
              color: "#374151",
              textDecoration: "none",
              borderRadius: "6px",
              fontWeight: "600",
              fontSize: "14px",
              boxSizing: "border-box",
            }}
          >
            Don't have an account? Sign Up Free
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <TopBar />
      <Dashboard />
      <FinoraChatbot />
    </>
  );
};

export default Home;
