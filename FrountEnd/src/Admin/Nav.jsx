import { NavLink, useNavigate } from "react-router-dom";
import { useAdminAuth } from "./AdminAuthContex.jsx";
import "./css/nav.css";

export default function AdminNav() {
  const { setIsAdminLoggedIn } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/adminLogin");
  };

  return (
    <div id="adminNav">
      <NavLink 
        to="/admin/customerAccounts"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Customer Accounts
      </NavLink>
      
      <NavLink 
        to="/admin/providerAccounts"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Provider Accounts
      </NavLink>
      
      <NavLink 
        to="/admin/feedbacks"
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Feedbacks
      </NavLink>
      
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}