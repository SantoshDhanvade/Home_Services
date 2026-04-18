import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "./AdminAuthContex.jsx";
import { adminLogin } from "./featch_post/featch"; 
import "./css/AdminLogin.css";

export default function AdminLogin() {
  const [adminId, setAdminId] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [errorMsg, setErrorMsg] = useState(""); 
  const { setIsAdminLoggedIn } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const result = await adminLogin(adminId, adminPass);
      setIsAdminLoggedIn(true);
      localStorage.setItem("isAdminLoggedIn", "true");
      setErrorMsg(""); 
      navigate("/admin");
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div id="admin-Login">
      <div id="ad-login">
        <input
          type="text"
          placeholder="Admin id"
          value={adminId}
          onChange={(e) => setAdminId(e.target.value)}
        />
        <input
          type="password"
          placeholder="Admin password"
          value={adminPass}
          onChange={(e) => setAdminPass(e.target.value)}
        />
      </div>
      <button onClick={handleLogin}>Login</button>
      <button onClick={() => navigate("/Login")}>Back</button>
      {errorMsg && (
        <p style={{ color: "red", marginTop: "10px" }}>{errorMsg}</p>
      )}
    </div>
  );
}