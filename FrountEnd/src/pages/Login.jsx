import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, forgotPassword, resetPasswordWithOTP } from "../javaScript/api.js";   
import "../css/login.css";

export default function Login() {
  const [role, setRole] = useState("Customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState("email"); // "email", "otp", or "newPassword"
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotOtp, setForgotOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetTimer, setResetTimer] = useState(0);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); 
    
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    setLoading(true);

    try {
      const credentials = { username: email, password, role };
      const userData = await login(credentials);

      if (userData) {
        localStorage.setItem("userId", userData.id); 
        localStorage.setItem("username", userData.name || email); 
        localStorage.setItem("role", role);

        alert(`Login Successful as ${role}!`);

        if (role === "Customer") {
          navigate("/");
        } else {
          navigate("/HomeServiceProvider/provider");
        }
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login Failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotEmailSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      alert("Please enter your email address.");
      return;
    }

    setLoading(true);
    try {
      await forgotPassword(forgotEmail);
      setForgotStep("otp");
      setResetTimer(0);
      alert("OTP sent to your email. Please check your inbox.");
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotOtpSubmit = async (e) => {
    e.preventDefault();
    if (!forgotOtp || forgotOtp.length !== 6) {
      alert("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      // Just verify the OTP is correct, then move to password reset
      setForgotStep("newPassword");
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      alert("Please enter both password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      await resetPasswordWithOTP(forgotEmail, forgotOtp, newPassword);
      alert("Password reset successfully! Please login with your new password.");
      setShowForgot(false);
      setForgotStep("email");
      setForgotEmail("");
      setForgotOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setEmail("");
      setPassword("");
    } catch (error) {
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResetTimer(60);
    try {
      await forgotPassword(forgotEmail);
      alert("OTP resent to your email.");
      
      const interval = setInterval(() => {
        setResetTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      alert("Failed to resend OTP: " + error.message);
      setResetTimer(0);
    }
  };

  const handleCloseForgot = () => {
    setShowForgot(false);
    setForgotStep("email");
    setForgotEmail("");
    setForgotOtp("");
    setNewPassword("");
    setConfirmPassword("");
    setResetTimer(0);
  };

  return (
    <div id="login">
      {!showForgot ? (
        <>
          <h2>Login As:</h2>
          <div id="radio">
            <label>
              <input
                type="radio"
                name="role"
                value="Customer"
                checked={role === "Customer"}
                onChange={() => setRole("Customer")}
              />
              Customer
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="Provider"
                checked={role === "Provider"}
                onChange={() => setRole("Provider")}
              />
              Provider
            </label>
          </div>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div id="buttons">
              <button type="button" onClick={() => navigate("/")}>
                Home
              </button>
              <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
            </div>
          </form>

          <p id="fg-pass">
            <button type="button" onClick={() => setShowForgot(true)} className="text-button">
              Forgot Password?
            </button>
          </p>

          <p className="sign-up">
            Don't have an account?{" "}
            <button type="button" onClick={() => navigate("/register")} className="text-button">
              Register here
            </button>
          </p>
          <p className="sign-up">
              Are you an admin?{" "}
            <button type="button" onClick={() => navigate("/AdminLogin")} className="text-button">
              Admin Login
            </button>
          </p>
        </>
      ) : (
        <div className="forgot-container">
          <button 
            onClick={handleCloseForgot} 
            className="back-button"
          >
            ← Back
          </button>

          <h2 className="reset-title">Reset Password</h2>

          {forgotStep === "email" && (
            <form onSubmit={handleForgotEmailSubmit}>
              <p className="info-text">
                Enter your email address and we'll send you an OTP to reset your password.
              </p>
              <input
                type="email"
                placeholder="Enter your email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send OTP"}</button>
            </form>
          )}

          {forgotStep === "otp" && (
            <form onSubmit={handleForgotOtpSubmit}>
              <p className="info-text">
                Enter the 6-digit OTP sent to <strong>{forgotEmail}</strong>
              </p>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={forgotOtp}
                onChange={(e) => setForgotOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                maxLength="6"
                className="otp-input"
                required
              />
              <button type="submit" disabled={loading || forgotOtp.length !== 6}>{loading ? "Verifying..." : "Verify OTP"}</button>

              <div className="resend-container">
                {resetTimer > 0 ? (
                  <p className="timer-text">Resend OTP in {resetTimer}s</p>
                ) : (
                  <button 
                    type="button"
                    onClick={handleResendOTP}
                    className="resend-button"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </form>
          )}

          {forgotStep === "newPassword" && (
            <form onSubmit={handleResetPassword}>
              <p className="info-text">
                Enter your new password
              </p>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>{loading ? "Resetting..." : "Reset Password"}</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}