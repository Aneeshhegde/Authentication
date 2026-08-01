import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [resetData, setResetData] = useState({ email: "", otp: "", password: "" });
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleResetChange = (e) => {
    const { name, value } = e.target;
    setResetData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        throw new Error("Login failed");
      }
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setOtpVerified(false);

    try {
      const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: resetData.email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send OTP");
      }

      setMessage(data.message || "OTP sent to email");
      setMode("verify");
    } catch (err) {
      setError(err.message || "Unable to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: resetData.email,
          otp: resetData.otp,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      setOtpVerified(true);
      setMessage(data.message || "OTP verified");
      setMode("reset");
    } catch (err) {
      setError(err.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: resetData.email,
          otp: resetData.otp,
          password: resetData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed");
      }

      setMessage(data.message || "Password updated successfully");
      setMode("login");
      setFormData({ email: resetData.email, password: "" });
      setResetData({ email: "", otp: "", password: "" });
      setOtpVerified(false);
    } catch (err) {
      setError(err.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="login-page">
        <div className="card">
          {mode === "login" ? (
            <>
              <h2>Login</h2>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button type="button" className="link-button" onClick={() => setMode("forgot")}>
                  Forgot Password?
                </button>

                {error ? <p className="status error">{error}</p> : null}
                {message ? <p className="status success">{message}</p> : null}

                <button type="submit" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
            </>
          ) : null}

          {mode === "forgot" ? (
            <>
              <h2>Forgot Password</h2>

              <form onSubmit={handleForgotPassword}>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={resetData.email}
                  onChange={handleResetChange}
                  required
                />

                {error ? <p className="status error">{error}</p> : null}
                {message ? <p className="status success">{message}</p> : null}

                <button type="submit" disabled={loading}>
                  {loading ? "Sending OTP..." : "Send OTP"}
                </button>

                <button type="button" className="link-button" onClick={() => setMode("login")}>
                  Back to Login
                </button>
              </form>
            </>
          ) : null}

          {mode === "verify" ? (
            <>
              <h2>Verify OTP</h2>

              <form onSubmit={handleVerifyOtp}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={resetData.email}
                  onChange={handleResetChange}
                  required
                />

                <input
                  type="text"
                  name="otp"
                  placeholder="Enter 6-digit OTP"
                  value={resetData.otp}
                  onChange={handleResetChange}
                  required
                />

                {error ? <p className="status error">{error}</p> : null}
                {message ? <p className="status success">{message}</p> : null}

                <button type="submit" disabled={loading}>
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>

                <button type="button" className="link-button" onClick={() => setMode("forgot")}>
                  Change Email
                </button>
              </form>
            </>
          ) : null}

          {mode === "reset" ? (
            <>
              <h2>Reset Password</h2>

              <form onSubmit={handleResetPassword}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={resetData.email}
                  onChange={handleResetChange}
                  required
                />

                <input
                  type="text"
                  name="otp"
                  placeholder="OTP"
                  value={resetData.otp}
                  onChange={handleResetChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="New Password"
                  value={resetData.password}
                  onChange={handleResetChange}
                  required
                />

                {error ? <p className="status error">{error}</p> : null}
                {message ? <p className="status success">{message}</p> : null}

                <button type="submit" disabled={loading || !otpVerified}>
                  {loading ? "Updating..." : "Reset Password"}
                </button>
              </form>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}

export default Login;