/* eslint-disable */
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../apiConfig";
import { ToastContainer, toast } from "react-toastify";

function First() {
  const navigate = useNavigate();

  // Step 1: Account Details, Step 2: OTP Verification
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    username: "",
    otp: "",
  });

  const { email, password, username, otp } = inputValue;

  // Handle countdown timer for Resend OTP button
  useEffect(() => {
    let timer;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // STEP 1: Validate details & send 6-digit OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long", {
        position: "bottom-left",
      });
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/send-signup-otp`,
        {
          email,
          username,
          password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (data.success) {
        toast.success(data.message, {
          position: "bottom-right",
        });

        // If backend is in local DEV mode (no SMTP configured), notify user of the code
        if (data.devMode && data.devOtp) {
          toast.info(`[Dev Mode] Your OTP is: ${data.devOtp}`, {
            position: "top-center",
            autoClose: 10000,
          });
        }

        setStep(2);
        setResendCooldown(60); // 60s cooldown for resend
      } else {
        toast.error(data.message, {
          position: "bottom-left",
        });
      }
    } catch (error) {
      console.error("Send OTP error:", error);
      toast.error(
        error.response?.data?.message || "Failed to send verification code",
        {
          position: "bottom-left",
        }
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify 6-digit OTP & create account
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (!otp || otp.trim().length !== 6) {
      toast.error("Please enter the complete 6-digit verification code", {
        position: "bottom-left",
      });
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/verify-signup-otp`,
        {
          email,
          username,
          password,
          otp: otp.trim(),
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (data.success) {
        toast.success("Account verified successfully! Please log in to continue.", {
          position: "bottom-right",
          autoClose: 2000,
        });

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        toast.error(data.message, {
          position: "bottom-left",
        });
      }
    } catch (error) {
      console.error("Verification error:", error);
      toast.error(
        error.response?.data?.message || "Verification failed. Invalid or expired OTP.",
        {
          position: "bottom-left",
        }
      );
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;

    setLoading(true);
    try {
      const { data } = await axios.post(
        `${API_BASE_URL}/resend-otp`,
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      if (data.success) {
        toast.success(data.message, {
          position: "bottom-right",
        });

        if (data.devMode && data.devOtp) {
          toast.info(`[Dev Mode] New OTP is: ${data.devOtp}`, {
            position: "top-center",
            autoClose: 10000,
          });
        }

        setResendCooldown(60);
      } else {
        toast.error(data.message, {
          position: "bottom-left",
        });
      }
    } catch (error) {
      console.error("Resend OTP error:", error);
      toast.error(
        error.response?.data?.message || "Failed to resend verification code",
        { position: "bottom-left" }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container mt-5 mb-5">
        <div className="row align-items-center">
          <h1 className="text-center fs-3 mb-3">
            Open a free demat and trading account online
          </h1>

          <p className="text-center text-muted fs-5">
            Start investing brokerage free and join a community of crore
            investors and traders
          </p>

          <div className="col-7 p-5 text-center">
            <img
              src="/media/images/account_open.svg"
              style={{ width: "90%", maxWidth: "550px" }}
              alt="Account Open"
            />
          </div>

          <div className="col-5 p-5">
            <div
              className="p-4 shadow rounded bg-white"
              style={{ maxWidth: "420px", margin: "0 auto" }}
            >
              {/* STEP 1: ACCOUNT DETAILS FORM */}
              {step === 1 && (
                <>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h2
                      className="mb-0 fw-normal fs-4"
                      style={{ color: "#00d2ff" }}
                    >
                      Signup Account
                    </h2>
                    <span className="badge bg-light text-secondary border">
                      Step 1 of 2
                    </span>
                  </div>

                  <form onSubmit={handleSendOtp}>
                    {/* Username */}
                    <div className="mb-3 text-start">
                      <label
                        htmlFor="username"
                        className="form-label text-secondary fs-6"
                      >
                        Username
                      </label>
                      <input
                        id="username"
                        type="text"
                        name="username"
                        value={username}
                        onChange={handleOnChange}
                        className="form-control border-0 border-bottom rounded-0 fst-italic shadow-none"
                        placeholder="Choose a username"
                        required
                        disabled={loading}
                      />
                    </div>

                    {/* Email */}
                    <div className="mb-3 text-start">
                      <label
                        htmlFor="email"
                        className="form-label text-secondary fs-6"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleOnChange}
                        className="form-control border-0 border-bottom rounded-0 fst-italic shadow-none"
                        placeholder="name@example.com"
                        required
                        disabled={loading}
                      />
                    </div>

                    {/* Password with min 8 chars & show/hide toggle */}
                    <div className="mb-4 text-start">
                      <div className="d-flex justify-content-between align-items-center">
                        <label
                          htmlFor="password"
                          className="form-label text-secondary fs-6 mb-1"
                        >
                          Password
                        </label>
                        <small className="text-muted" style={{ fontSize: "0.75rem" }}>
                          Min. 8 characters
                        </small>
                      </div>

                      <div className="input-group border-bottom">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={password}
                          onChange={handleOnChange}
                          className="form-control border-0 rounded-0 fst-italic shadow-none px-0"
                          placeholder="Create strong password"
                          required
                          minLength={8}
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
                              showPassword
                                ? "fa-solid fa-eye-slash"
                                : "fa-solid fa-eye"
                            }
                          ></i>
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn w-100 text-white py-2 mb-3 fw-semibold"
                      style={{
                        backgroundColor: "#00d2ff",
                        border: "none",
                      }}
                    >
                      {loading ? (
                        <span>
                          <i className="fa-solid fa-spinner fa-spin me-2"></i>
                          Sending OTP...
                        </span>
                      ) : (
                        <span>Continue & Send OTP &rarr;</span>
                      )}
                    </button>

                    <div className="text-muted text-center fs-6 mb-3">
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="text-decoration-none fw-normal"
                        style={{ color: "#00d2ff" }}
                      >
                        Login
                      </Link>
                    </div>

                    <p
                      className="text-muted text-start mt-3"
                      style={{ fontSize: "0.75rem" }}
                    >
                      By proceeding, you agree to the Finspirax{" "}
                      <a
                        href="https://Finspirax.com/terms-and-conditions"
                        target="_blank"
                        rel="noreferrer"
                        className="text-decoration-none"
                      >
                        terms
                      </a>{" "}
                      &{" "}
                      <a
                        href="https://Finspirax.com/privacy-policy"
                        target="_blank"
                        rel="noreferrer"
                        className="text-decoration-none"
                      >
                        privacy policy
                      </a>
                    </p>
                  </form>
                </>
              )}

              {/* STEP 2: OTP VERIFICATION FORM */}
              {step === 2 && (
                <>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <h2
                      className="mb-0 fw-normal fs-4"
                      style={{ color: "#00d2ff" }}
                    >
                      Verify Email
                    </h2>
                    <span className="badge bg-light text-secondary border">
                      Step 2 of 2
                    </span>
                  </div>

                  <p className="text-muted text-start fs-6 mb-3">
                    We sent a 6-digit verification code to: <br />
                    <strong className="text-dark">{email}</strong>
                  </p>

                  <form onSubmit={handleVerifyOtp}>
                    <div className="mb-4 text-start">
                      <label
                        htmlFor="otp"
                        className="form-label text-secondary fs-6"
                      >
                        Enter 6-Digit OTP
                      </label>
                      <input
                        id="otp"
                        type="text"
                        name="otp"
                        value={otp}
                        onChange={handleOnChange}
                        className="form-control text-center fs-3 fw-bold border rounded shadow-none py-2"
                        placeholder="••••••"
                        maxLength={6}
                        pattern="[0-9]{6}"
                        autoComplete="one-time-code"
                        style={{ letterSpacing: "8px" }}
                        required
                        disabled={loading}
                        autoFocus
                      />
                      <small className="text-muted mt-1 d-block text-center" style={{ fontSize: "0.75rem" }}>
                        Valid for 5 minutes
                      </small>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn w-100 text-white py-2 mb-3 fw-semibold"
                      style={{
                        backgroundColor: "#00d2ff",
                        border: "none",
                      }}
                    >
                      {loading ? (
                        <span>
                          <i className="fa-solid fa-spinner fa-spin me-2"></i>
                          Verifying...
                        </span>
                      ) : (
                        "Verify & Complete Registration"
                      )}
                    </button>

                    {/* Resend & Back controls */}
                    <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="btn btn-sm btn-link text-secondary text-decoration-none p-0"
                        disabled={loading}
                      >
                        <i className="fa-solid fa-arrow-left me-1"></i> Edit details
                      </button>

                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={resendCooldown > 0 || loading}
                        className="btn btn-sm btn-link text-decoration-none p-0"
                        style={{
                          color: resendCooldown > 0 ? "#999" : "#00d2ff",
                          cursor: resendCooldown > 0 ? "not-allowed" : "pointer",
                        }}
                      >
                        {resendCooldown > 0
                          ? `Resend in ${resendCooldown}s`
                          : "Resend Code"}
                      </button>
                    </div>
                  </form>
                </>
              )}

              <ToastContainer />
            </div>
          </div>
        </div>
      </div>

      {/* Benefits & Info Section */}
      <div className="container mb-5" style={{ marginTop: "80px" }}>
        <div className="row">
          <div className="col-12">
            <h2 className="text-center mb-3">Already have a demat account?</h2>
            <p className="text-center fs-5 text-muted">
              Move your holdings to FinSpirax and we'll cover your transfer
              costs, up to ₹500,{" "}
              <a href="/support" className="text-decoration-none">
                learn more.
              </a>
            </p>
          </div>
        </div>
      </div>

      <div
        className="container mb-5"
        style={{
          maxWidth: "1000px",
          marginTop: "80px",
        }}
      >
        <h2 className="text-center mb-5">
          Investment options with Finspirax demat account
        </h2>

        <div className="row">
          <div className="col-6">
            <div className="d-flex align-items-center mb-5">
              <img
                src="/media/images/stocks-acop.svg"
                style={{ width: "140px" }}
                alt="Stocks"
              />
              <div className="ms-4">
                <h3 className="fs-4">Stocks</h3>
                <p className="text-muted">
                  Invest in all exchange-listed securities
                </p>
              </div>
            </div>

            <div className="d-flex align-items-center">
              <img
                src="/media/images/ipo-acop (1).svg"
                style={{ width: "140px" }}
                alt="IPO"
              />
              <div className="ms-4">
                <h3 className="fs-4">IPO</h3>
                <p className="text-muted">
                  Apply to the latest IPOs instantly via UPI
                </p>
              </div>
            </div>
          </div>

          <div className="col-6">
            <div className="d-flex align-items-center mb-5">
              <img
                src="/media/images/mf-acop.svg"
                style={{ width: "140px" }}
                alt="Mutual Funds"
              />
              <div className="ms-4">
                <h3 className="fs-4">Mutual funds</h3>
                <p className="text-muted">
                  Invest in commission-free direct mutual funds
                </p>
              </div>
            </div>

            <div className="d-flex align-items-center">
              <img
                src="/media/images/fo-acop.svg"
                style={{ width: "140px" }}
                alt="Futures and options"
              />
              <div className="ms-5">
                <h3 className="fs-4">Futures & options</h3>
                <p className="text-muted">
                  Hedge and mitigate market risk through simplified F&O trading
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5 mb-5">
          <div className="col-12 text-center">
            <button
              className="btn btn-primary fs-5 px-4 py-2"
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Explore Investments ↑
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default First;

