import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import homeServices from "../javaScript/services.js";
import maharashtraLocations from "../javaScript/maharastryaddress.js";
import { registerCustomer, registerProvider, verifyEmail, resendVerificationOTP } from "../javaScript/api.js"; 
import "../css/register.css";

export default function Register() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null); 
  const [role, setRole] = useState("Customer");
  const [loading, setLoading] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otpEmail, setOtpEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", password: "",
    shortDescription: "", description: "", experience: "",
    education: "", responseTime: "", availability: "Mon - Sat (9AM - 6PM)"
  });

  const [state, setState] = useState("Maharashtra");
  const [district, setDistrict] = useState("");
  const [taluka, setTaluka] = useState("");
  const [selectedServices, setSelectedServices] = useState({});
  const [profilePic, setProfilePic] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");
      if (numericValue.length <= 10) setFormData(prev => ({ ...prev, [name]: numericValue }));
    } else if (name === "shortDescription") {
      if (value.length <= 100) setFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      setPreviewUrl(URL.createObjectURL(file)); 
    }
  };

  const handleServiceToggle = (category, service) => {
    const currentServices = selectedServices[category] || [];
    let updated = currentServices.includes(service) 
        ? currentServices.filter((s) => s !== service)
        : [...currentServices, service];
    setSelectedServices({ ...selectedServices, [category]: updated });
  };

  const handleVerifyEmail = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    setOtpLoading(true);
    try {
      await verifyEmail(otpEmail, otp);
      alert("Email verified successfully! You can now login.");
      setShowOTPModal(false);
      setOtp("");
      navigate("/login");
    } catch (error) {
      alert("OTP verification failed: " + error.message);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResendTimer(60);
    try {
      await resendVerificationOTP(otpEmail);
      alert("New OTP sent to your email");
      
      const interval = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      alert("Failed to resend OTP: " + error.message);
      setResendTimer(0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allSelectedServices = Object.values(selectedServices).flat();
    
    if (role === "Provider") {
      if (allSelectedServices.length === 0) {
        alert("Please select at least one service!");
        return;
      }
      if (!formData.experience || !formData.education || !formData.responseTime || !formData.availability) {
        alert("Please fill in all provider details.");
        return;
      }
    }

    setLoading(true);
    try {
      const submission = new FormData();
      submission.append("name", formData.name);
      submission.append("email", formData.email);
      submission.append("phone", formData.phone);
      submission.append("username", formData.email); 
      submission.append("password", formData.password);
      submission.append("role", role);
      submission.append("state", state);
      submission.append("district", district);
      submission.append("taluka", taluka);
      
      if (profilePic instanceof File) {
        submission.append("image", profilePic);
      }

      if (role === "Provider") {
        submission.append("services", JSON.stringify(allSelectedServices));
        submission.append("shortDescription", formData.shortDescription);
        submission.append("description", formData.description);
        submission.append("experience", formData.experience);
        submission.append("education", formData.education);
        submission.append("responseTime", formData.responseTime);
        submission.append("availability", formData.availability);
      }

      const result = role === "Customer" ? await registerCustomer(submission) : await registerProvider(submission);
      
      if (role === "Customer") {
        // Customer registration is immediate, no OTP needed
        alert("Registration Successful! You can now login.");
        navigate("/login");
      } else {
        // Provider registration needs OTP verification
        setOtpEmail(formData.email);
        setShowOTPModal(true);
        setOtp("");
        setResendTimer(0);
      }
      
    } catch (error) {
      console.error(error);
      alert("Registration Failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ 
        name: "", email: "", phone: "", password: "", 
        shortDescription: "", description: "", experience: "", 
        education: "", responseTime: "", availability: "Mon - Sat (9AM - 6PM)" 
    });
    setSelectedServices({});
    setProfilePic(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const districts = state ? Object.keys(maharashtraLocations[state] || {}) : [];
  const talukas = state && district ? maharashtraLocations[state][district] || [] : [];
  const hasSelectedServices = Object.values(selectedServices).some(arr => arr.length > 0);

  return (
    <>
      {!showOTPModal ? (
      <div id="register">
        <h2>Register As:</h2>
        <div id="role-select">
          <label><input type="radio" name="role" value="Customer" checked={role === "Customer"} onChange={() => setRole("Customer")} /> Customer</label>
          <label style={{ marginLeft: "20px" }}><input type="radio" name="role" value="Provider" checked={role === "Provider"} onChange={() => setRole("Provider")} /> Provider</label>
        </div>

        <form onSubmit={handleSubmit}>
          <h1>{role} Registration Form</h1>
          <div id="profile-upload-section">
            <div>{previewUrl ? <img src={previewUrl} alt="Preview" /> : <span id="profile-icon">👤</span>}</div>
            <label htmlFor="file-upload">Upload Profile Photo (Optional)</label>
            <input 
              ref={fileInputRef}
              id="file-upload" 
              type="file" 
              accept="image/*" 
              onChange={handlePhotoChange} 
              className="hidden-file-input"
            />
          </div>

          <input type="text" name="name" placeholder="Enter Full Name" value={formData.name} onChange={handleInputChange} required />
          <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleInputChange} required />
          <input type="tel" name="phone" placeholder="Enter Contact Number" value={formData.phone} onChange={handleInputChange} required pattern="[0-9]{10}" maxLength={10} />
          <input type="password" name="password" placeholder="Enter Password" value={formData.password} onChange={handleInputChange} required />

          {role === "Provider" && (
            <>
              <h3>Provider Details</h3>
              <input type="text" name="experience" placeholder="Experience (e.g., 5 Years)" value={formData.experience} onChange={handleInputChange} required />
              <input type="text" name="education" placeholder="Education / Certification" value={formData.education} onChange={handleInputChange} required />
              <input type="text" name="responseTime" placeholder="Response Time (e.g., 1 Hour)" value={formData.responseTime} onChange={handleInputChange} required />
              <input type="text" name="availability" placeholder="Availability (e.g., Mon-Sat 9am-6pm)" value={formData.availability} onChange={handleInputChange} required />
              <input type="text" name="shortDescription" placeholder="Short Description (Max 100 chars)" value={formData.shortDescription} onChange={handleInputChange} required />
              <textarea name="description" placeholder="Detailed Description / About Me..." value={formData.description} onChange={handleInputChange} rows={4} required />
              
              <div id="services-section">
                <h3>Select Specific Services:</h3>
                {Object.keys(homeServices).map((category) => (
                  <div id="category-group" key={category}>
                    <strong>{category}</strong>
                    <div id="service-checkboxes">
                      {homeServices[category].map((service) => (
                        <label id="service-label" key={service}>
                          <input type="checkbox" value={service} checked={selectedServices[category]?.includes(service) || false} onChange={() => handleServiceToggle(category, service)} /> {service}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
          
          {role === "Provider" && hasSelectedServices && (
              <div id="selected-services-summary">
                  <h3>Selected Services Summary:</h3>
                  {Object.entries(selectedServices).map(([category, services]) => {
                      if (services.length === 0) return null;
                      return (
                          <div id="summary-category" key={category}>
                              <strong>{category}:</strong>
                              <div id="summary-tags">
                                  {services.map((s) => <span id="service-tag" key={s}>{s}</span>)}
                              </div>
                          </div>
                      );
                  })}
              </div>
          )}

          <div id="location-select">
            <label>State:</label>
            <select value={state} onChange={(e) => setState(e.target.value)}><option value="Maharashtra">Maharashtra</option></select>
            <label>District:</label>
            <select value={district} onChange={(e) => { setDistrict(e.target.value); setTaluka(""); }} required><option value="">Select District</option>{districts.map((d) => <option key={d} value={d}>{d}</option>)}</select>
            <label>Taluka:</label>
            <select value={taluka} onChange={(e) => setTaluka(e.target.value)} required><option value="">Select Taluka</option>{talukas.map((t) => <option key={t} value={t}>{t}</option>)}</select>
          </div>

          <div id="actions">
            <button type="button" onClick={() => navigate("/")}>Home</button>
            <button type="button" onClick={handleReset}>Reset</button>
            <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
          </div>
        </form>
        
        <div id="login-redirect">
          <p>Already have an account?</p>
          <button type="button" onClick={() => navigate("/login")}>Login</button>
        </div>
        <div id="empty"></div>
      </div>
      ) : (
      <div id="otp-modal" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px" }}>
          <h2 style={{ textAlign: "center", color: "#333" }}>Email Verification</h2>
          <p style={{ textAlign: "center", color: "#666", marginBottom: "20px" }}>
            We've sent a 6-digit OTP to <strong>{otpEmail}</strong>
          </p>

          <form onSubmit={handleVerifyEmail} id="emailverify">
            <input 
              type="text" 
              className="verify"
              placeholder="Enter 6-digit OTP" 
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength="6"
              required
            />

            <button 
              type="submit" 
              disabled={otpLoading || otp.length !== 6}
              className="verify || otp"
            >
              {otpLoading ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <div id="resend" >
            {resendTimer > 0 ? (
              <p>Resend OTP in {resendTimer}s</p>
            ) : (
              <button 
                onClick={handleResendOTP}
                className="verify"
              >
                Resend OTP
              </button>
            )}
          </div>
        </div>
      </div>
      )}
    </>
  );
}
