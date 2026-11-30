/* eslint-disable */
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { API_BASE_URL } from "../../apiConfig";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const { email, password } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });

  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-left",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/login`,
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      const { success, message, user } = data;
      if (success) {
        if (user && user.username) {
          localStorage.setItem("username", user.username);
          localStorage.setItem("userEmail", user.email || "");
        }
        handleSuccess(message);
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.error(error);
      handleError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
    setInputValue({
      email: "",
      password: "",
    });
  };

  return (
    <div
      className="container mt-5 mb-5 d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="p-5 shadow rounded bg-white w-100"
        style={{ maxWidth: "450px" }}
      >
        <h2 className="mb-4 fw-normal text-center" style={{ color: "#00d2ff" }}>
          Login Account
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label htmlFor="email" className="form-label text-secondary fs-6">
              Email or Username
            </label>
            <input
              type="text"
              name="email"
              value={email}
              onChange={handleOnChange}
              className="form-control border-0 border-bottom rounded-0 fst-italic shadow-none"
              placeholder="Enter your email or username"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-4 text-start">
            <label
              htmlFor="password"
              className="form-label text-secondary fs-6 mb-1"
            >
              Password
            </label>
            <div className="input-group border-bottom">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={password}
                onChange={handleOnChange}
                className="form-control border-0 rounded-0 fst-italic shadow-none px-0"
                placeholder="Enter your password"
                required
                disabled={loading}
              />
              <button
                type="button"
                className="btn btn-link text-secondary text-decoration-none shadow-none px-2"
                style={{ background: "transparent", border: "none" }}
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                <i
                  className={
                    showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"
                  }
                ></i>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-100 text-white py-2 mb-4 fw-semibold"
            style={{ backgroundColor: "#00d2ff", border: "none" }}
          >
            {loading ? (
              <span>
                <i className="fa-solid fa-spinner fa-spin me-2"></i> Logging in...
              </span>
            ) : (
              "Submit"
            )}
          </button>

          <div className="text-muted text-center fs-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-decoration-none fw-normal"
              style={{ color: "#00d2ff" }}
            >
              Signup
            </Link>
          </div>
        </form>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Login;

