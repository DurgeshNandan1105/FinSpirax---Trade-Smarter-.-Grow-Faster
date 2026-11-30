/* eslint-disable */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { API_BASE_URL } from "../../apiConfig";

const Home = () => {
  const navigate = useNavigate();
  const [cookies, removeCookie] = useCookies([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        navigate("/login");
        return;
      }
      try {
        const { data } = await axios.post(
          `${API_BASE_URL}/`,
          {},
          { withCredentials: true }
        );
        const { status, user } = data;
        if (status) {
          setUsername(user);
          localStorage.setItem("username", user);
          // Seamlessly redirect to the trading terminal
          navigate("/dashboard");
        } else {
          removeCookie("token");
          navigate("/login");
        }
      } catch (error) {
        console.error("Verification error:", error);
        removeCookie("token");
        navigate("/login");
      }
    };
    verifyCookie();
  }, [cookies, navigate, removeCookie]);

  const handleLaunchDashboard = () => {
    window.location.href = "http://localhost:3001";
  };

  const Logout = () => {
    removeCookie("token");
    localStorage.removeItem("username");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="container py-5 text-center" style={{ minHeight: "75vh" }}>
      <div
        className="card p-5 shadow-sm mx-auto mt-5"
        style={{ maxWidth: "500px", borderRadius: "12px" }}
      >
        <div
          className="rounded-circle text-white mx-auto d-flex align-items-center justify-content-center fw-bold mb-3"
          style={{
            width: "60px",
            height: "60px",
            backgroundColor: "#00d2ff",
            fontSize: "24px",
          }}
        >
          {username ? username.substring(0, 2).toUpperCase() : "FS"}
        </div>
        <h3>Welcome, {username || "Trader"}!</h3>
        <p className="text-muted">
          Your FinSpirax trading account is active and verified.
        </p>

        <button
          onClick={handleLaunchDashboard}
          className="btn btn-primary py-2 mt-3 fw-semibold shadow-sm"
          style={{ backgroundColor: "#00d2ff", border: "none" }}
        >
          <i className="fa-solid fa-chart-line me-2"></i> Launch Trading Dashboard
        </button>

        <button
          onClick={Logout}
          className="btn btn-outline-secondary py-2 mt-2"
        >
          Logout
        </button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Home;

